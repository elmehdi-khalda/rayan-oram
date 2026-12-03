// Tweakpane parameter & debug UI modules
export const tweakpaneModules = {
  4204: function(t2, e2) {
    !(function(t3) {
      "use strict";
      class e3 {
        constructor(t4) {
          this.controller_ = t4;
        }
        get element() {
          return this.controller_.view.element;
        }
        get disabled() {
          return this.controller_.viewProps.get("disabled");
        }
        set disabled(t4) {
          this.controller_.viewProps.set("disabled", t4);
        }
        get hidden() {
          return this.controller_.viewProps.get("hidden");
        }
        set hidden(t4) {
          this.controller_.viewProps.set("hidden", t4);
        }
        dispose() {
          this.controller_.viewProps.set("disposed", true);
        }
      }
      class n2 {
        constructor(t4) {
          this.target = t4;
        }
      }
      class r2 extends n2 {
        constructor(t4, e4, n3, r3) {
          super(t4), this.value = e4, this.presetKey = n3, this.last = null == r3 || r3;
        }
      }
      function i2(t4) {
        return t4;
      }
      function o(t4) {
        return null == t4;
      }
      const a2 = { alreadydisposed: () => "View has been already disposed", invalidparams: (t4) => `Invalid parameters for '${t4.name}'`, nomatchingcontroller: (t4) => `No matching controller for '${t4.key}'`, nomatchingview: (t4) => `No matching view for '${JSON.stringify(t4.params)}'`, notbindable: () => "Value is not bindable", propertynotfound: (t4) => `Property '${t4.name}' not found`, shouldneverhappen: () => "This error should never happen" };
      class s2 {
        constructor(t4) {
          var e4;
          this.message = null !== (e4 = a2[t4.type](i2(t4.context))) && void 0 !== e4 ? e4 : "Unexpected error", this.name = this.constructor.name, this.stack = new Error(this.message).stack, this.type = t4.type;
        }
        static alreadyDisposed() {
          return new s2({ type: "alreadydisposed" });
        }
        static notBindable() {
          return new s2({ type: "notbindable" });
        }
        static propertyNotFound(t4) {
          return new s2({ type: "propertynotfound", context: { name: t4 } });
        }
        static shouldNeverHappen() {
          return new s2({ type: "shouldneverhappen" });
        }
      }
      class l {
        constructor() {
          this.observers_ = {};
        }
        on(t4, e4) {
          let n3 = this.observers_[t4];
          return n3 || (n3 = this.observers_[t4] = []), n3.push({ handler: e4 }), this;
        }
        off(t4, e4) {
          const n3 = this.observers_[t4];
          return n3 && (this.observers_[t4] = n3.filter(((t5) => t5.handler !== e4))), this;
        }
        emit(t4, e4) {
          const n3 = this.observers_[t4];
          n3 && n3.forEach(((t5) => {
            t5.handler(e4);
          }));
        }
      }
      const u = "tp";
      function c(t4) {
        return (e4, n3) => [u, "-", t4, "v", e4 ? `_${e4}` : "", n3 ? `-${n3}` : ""].join("");
      }
      function d(t4, e4) {
        return (n3) => e4(t4(n3));
      }
      function f(t4) {
        return t4.rawValue;
      }
      function h(t4, e4) {
        t4.emitter.on("change", d(f, e4)), e4(t4.rawValue);
      }
      function p(t4, e4, n3) {
        h(t4.value(e4), n3);
      }
      function m(t4, e4, n3) {
        n3 ? t4.classList.add(e4) : t4.classList.remove(e4);
      }
      function g(t4, e4) {
        return (n3) => {
          m(t4, e4, n3);
        };
      }
      function v(t4, e4) {
        h(t4, ((t5) => {
          e4.textContent = null != t5 ? t5 : "";
        }));
      }
      const y = c("btn");
      class b {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(y()), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("button");
          n3.classList.add(y("b")), e4.viewProps.bindDisabled(n3), this.element.appendChild(n3), this.buttonElement = n3;
          const r3 = t4.createElement("div");
          r3.classList.add(y("t")), v(e4.props.value("title"), r3), this.buttonElement.appendChild(r3);
        }
      }
      class _ {
        constructor(t4, e4) {
          this.emitter = new l(), this.onClick_ = this.onClick_.bind(this), this.props = e4.props, this.viewProps = e4.viewProps, this.view = new b(t4, { props: this.props, viewProps: this.viewProps }), this.view.buttonElement.addEventListener("click", this.onClick_);
        }
        onClick_() {
          this.emitter.emit("click", { sender: this });
        }
      }
      class w {
        constructor(t4, e4) {
          var n3;
          this.constraint_ = null == e4 ? void 0 : e4.constraint, this.equals_ = null !== (n3 = null == e4 ? void 0 : e4.equals) && void 0 !== n3 ? n3 : (t5, e5) => t5 === e5, this.emitter = new l(), this.rawValue_ = t4;
        }
        get constraint() {
          return this.constraint_;
        }
        get rawValue() {
          return this.rawValue_;
        }
        set rawValue(t4) {
          this.setRawValue(t4, { forceEmit: false, last: true });
        }
        setRawValue(t4, e4) {
          const n3 = null != e4 ? e4 : { forceEmit: false, last: true }, r3 = this.constraint_ ? this.constraint_.constrain(t4) : t4, i3 = this.rawValue_;
          (!this.equals_(i3, r3) || n3.forceEmit) && (this.emitter.emit("beforechange", { sender: this }), this.rawValue_ = r3, this.emitter.emit("change", { options: n3, previousRawValue: i3, rawValue: r3, sender: this }));
        }
      }
      class A {
        constructor(t4) {
          this.emitter = new l(), this.value_ = t4;
        }
        get rawValue() {
          return this.value_;
        }
        set rawValue(t4) {
          this.setRawValue(t4, { forceEmit: false, last: true });
        }
        setRawValue(t4, e4) {
          const n3 = null != e4 ? e4 : { forceEmit: false, last: true }, r3 = this.value_;
          (r3 !== t4 || n3.forceEmit) && (this.emitter.emit("beforechange", { sender: this }), this.value_ = t4, this.emitter.emit("change", { options: n3, previousRawValue: r3, rawValue: this.value_, sender: this }));
        }
      }
      function E(t4, e4) {
        const n3 = null == e4 ? void 0 : e4.constraint, r3 = null == e4 ? void 0 : e4.equals;
        return n3 || r3 ? new w(t4, e4) : new A(t4);
      }
      class x {
        constructor(t4) {
          this.emitter = new l(), this.valMap_ = t4;
          for (const t5 in this.valMap_) this.valMap_[t5].emitter.on("change", (() => {
            this.emitter.emit("change", { key: t5, sender: this });
          }));
        }
        static createCore(t4) {
          return Object.keys(t4).reduce(((e4, n3) => Object.assign(e4, { [n3]: E(t4[n3]) })), {});
        }
        static fromObject(t4) {
          const e4 = this.createCore(t4);
          return new x(e4);
        }
        get(t4) {
          return this.valMap_[t4].rawValue;
        }
        set(t4, e4) {
          this.valMap_[t4].rawValue = e4;
        }
        value(t4) {
          return this.valMap_[t4];
        }
      }
      function S(t4, e4) {
        return i2(Object.keys(e4).reduce(((n3, r3) => {
          if (void 0 === n3) return;
          const i3 = (0, e4[r3])(t4[r3]);
          return i3.succeeded ? Object.assign(Object.assign({}, n3), { [r3]: i3.value }) : void 0;
        }), {}));
      }
      function T(t4, e4) {
        return t4.reduce(((t5, n3) => {
          if (void 0 === t5) return;
          const r3 = e4(n3);
          return r3.succeeded && void 0 !== r3.value ? [...t5, r3.value] : void 0;
        }), []);
      }
      function C(t4) {
        return null !== t4 && "object" == typeof t4;
      }
      function I(t4) {
        return (e4) => (n3) => {
          if (!e4 && void 0 === n3) return { succeeded: false, value: void 0 };
          if (e4 && void 0 === n3) return { succeeded: true, value: void 0 };
          const r3 = t4(n3);
          return void 0 !== r3 ? { succeeded: true, value: r3 } : { succeeded: false, value: void 0 };
        };
      }
      function k(t4) {
        return { custom: (e4) => I(e4)(t4), boolean: I(((t5) => "boolean" == typeof t5 ? t5 : void 0))(t4), number: I(((t5) => "number" == typeof t5 ? t5 : void 0))(t4), string: I(((t5) => "string" == typeof t5 ? t5 : void 0))(t4), function: I(((t5) => "function" == typeof t5 ? t5 : void 0))(t4), constant: (e4) => I(((t5) => t5 === e4 ? e4 : void 0))(t4), raw: I(((t5) => t5))(t4), object: (e4) => I(((t5) => {
          if (C(t5)) return S(t5, e4);
        }))(t4), array: (e4) => I(((t5) => {
          if (Array.isArray(t5)) return T(t5, e4);
        }))(t4) };
      }
      const P = { optional: k(true), required: k(false) };
      function R(t4, e4) {
        const n3 = P.required.object(e4)(t4);
        return n3.succeeded ? n3.value : void 0;
      }
      function O(t4) {
        console.warn([`Missing '${t4.key}' of ${t4.target} in ${t4.place}.`, "Please rebuild plugins with the latest core package."].join(" "));
      }
      function M(t4) {
        return t4 && t4.parentElement && t4.parentElement.removeChild(t4), null;
      }
      class L {
        constructor(t4) {
          this.value_ = t4;
        }
        static create(t4) {
          return [new L(t4), (e4, n3) => {
            t4.setRawValue(e4, n3);
          }];
        }
        get emitter() {
          return this.value_.emitter;
        }
        get rawValue() {
          return this.value_.rawValue;
        }
      }
      const D = c("");
      function N(t4, e4) {
        return g(t4, D(void 0, e4));
      }
      class B extends x {
        constructor(t4) {
          var e4;
          super(t4), this.onDisabledChange_ = this.onDisabledChange_.bind(this), this.onParentChange_ = this.onParentChange_.bind(this), this.onParentGlobalDisabledChange_ = this.onParentGlobalDisabledChange_.bind(this), [this.globalDisabled_, this.setGlobalDisabled_] = L.create(E(this.getGlobalDisabled_())), this.value("disabled").emitter.on("change", this.onDisabledChange_), this.value("parent").emitter.on("change", this.onParentChange_), null === (e4 = this.get("parent")) || void 0 === e4 || e4.globalDisabled.emitter.on("change", this.onParentGlobalDisabledChange_);
        }
        static create(t4) {
          var e4, n3, r3;
          const i3 = null != t4 ? t4 : {};
          return new B(x.createCore({ disabled: null !== (e4 = i3.disabled) && void 0 !== e4 && e4, disposed: false, hidden: null !== (n3 = i3.hidden) && void 0 !== n3 && n3, parent: null !== (r3 = i3.parent) && void 0 !== r3 ? r3 : null }));
        }
        get globalDisabled() {
          return this.globalDisabled_;
        }
        bindClassModifiers(t4) {
          h(this.globalDisabled_, N(t4, "disabled")), p(this, "hidden", N(t4, "hidden"));
        }
        bindDisabled(t4) {
          h(this.globalDisabled_, ((e4) => {
            t4.disabled = e4;
          }));
        }
        bindTabIndex(t4) {
          h(this.globalDisabled_, ((e4) => {
            t4.tabIndex = e4 ? -1 : 0;
          }));
        }
        handleDispose(t4) {
          this.value("disposed").emitter.on("change", ((e4) => {
            e4 && t4();
          }));
        }
        getGlobalDisabled_() {
          const t4 = this.get("parent");
          return !!t4 && t4.globalDisabled.rawValue || this.get("disabled");
        }
        updateGlobalDisabled_() {
          this.setGlobalDisabled_(this.getGlobalDisabled_());
        }
        onDisabledChange_() {
          this.updateGlobalDisabled_();
        }
        onParentGlobalDisabledChange_() {
          this.updateGlobalDisabled_();
        }
        onParentChange_(t4) {
          var e4;
          const n3 = t4.previousRawValue;
          null == n3 || n3.globalDisabled.emitter.off("change", this.onParentGlobalDisabledChange_), null === (e4 = this.get("parent")) || void 0 === e4 || e4.globalDisabled.emitter.on("change", this.onParentGlobalDisabledChange_), this.updateGlobalDisabled_();
        }
      }
      function j() {
        return ["veryfirst", "first", "last", "verylast"];
      }
      const z = c(""), F = { veryfirst: "vfst", first: "fst", last: "lst", verylast: "vlst" };
      class U {
        constructor(t4) {
          this.parent_ = null, this.blade = t4.blade, this.view = t4.view, this.viewProps = t4.viewProps;
          const e4 = this.view.element;
          this.blade.value("positions").emitter.on("change", (() => {
            j().forEach(((t5) => {
              e4.classList.remove(z(void 0, F[t5]));
            })), this.blade.get("positions").forEach(((t5) => {
              e4.classList.add(z(void 0, F[t5]));
            }));
          })), this.viewProps.handleDispose((() => {
            M(e4);
          }));
        }
        get parent() {
          return this.parent_;
        }
        set parent(t4) {
          this.parent_ = t4, "parent" in this.viewProps.valMap_ ? this.viewProps.set("parent", this.parent_ ? this.parent_.viewProps : null) : O({ key: "parent", target: B.name, place: "BladeController.parent" });
        }
      }
      const q = "http://www.w3.org/2000/svg";
      function G(t4) {
        t4.offsetHeight;
      }
      function H(t4, e4) {
        const n3 = t4.style.transition;
        t4.style.transition = "none", e4(), t4.style.transition = n3;
      }
      function V(t4) {
        return void 0 !== t4.ontouchstart;
      }
      function Q(t4) {
        for (; t4.childNodes.length > 0; ) t4.removeChild(t4.childNodes[0]);
      }
      function W(t4) {
        return t4.relatedTarget ? i2(t4.relatedTarget) : "explicitOriginalTarget" in t4 ? t4.explicitOriginalTarget : null;
      }
      const Y = c("lbl");
      function K(t4, e4) {
        const n3 = t4.createDocumentFragment();
        return e4.split("\n").map(((e5) => t4.createTextNode(e5))).forEach(((e5, r3) => {
          r3 > 0 && n3.appendChild(t4.createElement("br")), n3.appendChild(e5);
        })), n3;
      }
      class X {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(Y()), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("div");
          n3.classList.add(Y("l")), p(e4.props, "label", ((e5) => {
            o(e5) ? this.element.classList.add(Y(void 0, "nol")) : (this.element.classList.remove(Y(void 0, "nol")), Q(n3), n3.appendChild(K(t4, e5)));
          })), this.element.appendChild(n3), this.labelElement = n3;
          const r3 = t4.createElement("div");
          r3.classList.add(Y("v")), this.element.appendChild(r3), this.valueElement = r3;
        }
      }
      class $ extends U {
        constructor(t4, e4) {
          const n3 = e4.valueController.viewProps;
          super(Object.assign(Object.assign({}, e4), { view: new X(t4, { props: e4.props, viewProps: n3 }), viewProps: n3 })), this.props = e4.props, this.valueController = e4.valueController, this.view.valueElement.appendChild(this.valueController.view.element);
        }
      }
      class Z extends U {
        constructor(t4) {
          super(t4), this.value = t4.value;
        }
      }
      class J extends x {
        constructor(t4) {
          super(t4);
        }
        static create(t4) {
          const e4 = { completed: true, expanded: t4, expandedHeight: null, shouldFixHeight: false, temporaryExpanded: null }, n3 = x.createCore(e4);
          return new J(n3);
        }
        get styleExpanded() {
          var t4;
          return null !== (t4 = this.get("temporaryExpanded")) && void 0 !== t4 ? t4 : this.get("expanded");
        }
        get styleHeight() {
          if (!this.styleExpanded) return "0";
          const t4 = this.get("expandedHeight");
          return this.get("shouldFixHeight") && !o(t4) ? `${t4}px` : "auto";
        }
        bindExpandedClass(t4, e4) {
          const n3 = () => {
            this.styleExpanded ? t4.classList.add(e4) : t4.classList.remove(e4);
          };
          p(this, "expanded", n3), p(this, "temporaryExpanded", n3);
        }
        cleanUpTransition() {
          this.set("shouldFixHeight", false), this.set("expandedHeight", null), this.set("completed", true);
        }
      }
      function tt(t4) {
        return J.create(t4);
      }
      function et(t4, e4) {
        let n3 = 0;
        return H(e4, (() => {
          t4.set("expandedHeight", null), t4.set("temporaryExpanded", true), G(e4), n3 = e4.clientHeight, t4.set("temporaryExpanded", null), G(e4);
        })), n3;
      }
      function nt(t4, e4) {
        e4.style.height = t4.styleHeight;
      }
      function rt(t4, e4) {
        t4.value("expanded").emitter.on("beforechange", (() => {
          t4.set("completed", false), o(t4.get("expandedHeight")) && t4.set("expandedHeight", et(t4, e4)), t4.set("shouldFixHeight", true), G(e4);
        })), t4.emitter.on("change", (() => {
          nt(t4, e4);
        })), nt(t4, e4), e4.addEventListener("transitionend", ((e5) => {
          "height" === e5.propertyName && t4.cleanUpTransition();
        }));
      }
      class it {
        constructor(t4, e4) {
          const n3 = c(e4.viewName);
          this.element = t4.createElement("div"), this.element.classList.add(n3()), e4.viewProps.bindClassModifiers(this.element);
        }
      }
      class ot extends Z {
        constructor(t4, e4) {
          const n3 = e4.valueController.viewProps;
          super(Object.assign(Object.assign({}, e4), { value: e4.valueController.value, view: new X(t4, { props: e4.props, viewProps: n3 }), viewProps: n3 })), this.props = e4.props, this.valueController = e4.valueController, this.view.valueElement.appendChild(this.valueController.view.element);
        }
      }
      class at {
        constructor() {
          this.disabled = false, this.emitter = new l();
        }
        dispose() {
        }
        tick() {
          this.disabled || this.emitter.emit("tick", { sender: this });
        }
      }
      class st {
        constructor(t4, e4) {
          this.disabled_ = false, this.timerId_ = null, this.onTick_ = this.onTick_.bind(this), this.doc_ = t4, this.emitter = new l(), this.interval_ = e4, this.setTimer_();
        }
        get disabled() {
          return this.disabled_;
        }
        set disabled(t4) {
          this.disabled_ = t4, this.disabled_ ? this.clearTimer_() : this.setTimer_();
        }
        dispose() {
          this.clearTimer_();
        }
        clearTimer_() {
          if (null === this.timerId_) return;
          const t4 = this.doc_.defaultView;
          t4 && t4.clearInterval(this.timerId_), this.timerId_ = null;
        }
        setTimer_() {
          if (this.clearTimer_(), this.interval_ <= 0) return;
          const t4 = this.doc_.defaultView;
          t4 && (this.timerId_ = t4.setInterval(this.onTick_, this.interval_));
        }
        onTick_() {
          this.disabled_ || this.emitter.emit("tick", { sender: this });
        }
      }
      class lt {
        constructor(t4) {
          this.constraints = t4;
        }
        constrain(t4) {
          return this.constraints.reduce(((t5, e4) => e4.constrain(t5)), t4);
        }
      }
      function ut(t4, e4) {
        if (t4 instanceof e4) return t4;
        if (t4 instanceof lt) {
          const n3 = t4.constraints.reduce(((t5, n4) => t5 || (n4 instanceof e4 ? n4 : null)), null);
          if (n3) return n3;
        }
        return null;
      }
      class ct {
        constructor(t4) {
          this.values = x.fromObject({ max: t4.max, min: t4.min });
        }
        constrain(t4) {
          const e4 = this.values.get("max"), n3 = this.values.get("min");
          return Math.min(Math.max(t4, n3), e4);
        }
      }
      class dt {
        constructor(t4) {
          this.values = x.fromObject({ max: t4.max, min: t4.min });
        }
        get maxValue() {
          return this.values.get("max");
        }
        get minValue() {
          return this.values.get("min");
        }
        constrain(t4) {
          const e4 = this.values.get("max"), n3 = this.values.get("min");
          let r3 = t4;
          return o(n3) || (r3 = Math.max(r3, n3)), o(e4) || (r3 = Math.min(r3, e4)), r3;
        }
      }
      class ft {
        constructor(t4, e4 = 0) {
          this.step = t4, this.origin = e4;
        }
        constrain(t4) {
          const e4 = this.origin % this.step;
          return e4 + Math.round((t4 - e4) / this.step) * this.step;
        }
      }
      const ht = c("pop");
      class pt {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(ht()), e4.viewProps.bindClassModifiers(this.element), h(e4.shows, g(this.element, ht(void 0, "v")));
        }
      }
      class mt {
        constructor(t4, e4) {
          this.shows = E(false), this.viewProps = e4.viewProps, this.view = new pt(t4, { shows: this.shows, viewProps: this.viewProps });
        }
      }
      const gt = c("txt");
      class vt {
        constructor(t4, e4) {
          this.onChange_ = this.onChange_.bind(this), this.element = t4.createElement("div"), this.element.classList.add(gt()), e4.viewProps.bindClassModifiers(this.element), this.props_ = e4.props, this.props_.emitter.on("change", this.onChange_);
          const n3 = t4.createElement("input");
          n3.classList.add(gt("i")), n3.type = "text", e4.viewProps.bindDisabled(n3), this.element.appendChild(n3), this.inputElement = n3, e4.value.emitter.on("change", this.onChange_), this.value_ = e4.value, this.refresh();
        }
        refresh() {
          const t4 = this.props_.get("formatter");
          this.inputElement.value = t4(this.value_.rawValue);
        }
        onChange_() {
          this.refresh();
        }
      }
      class yt {
        constructor(t4, e4) {
          this.onInputChange_ = this.onInputChange_.bind(this), this.parser_ = e4.parser, this.props = e4.props, this.value = e4.value, this.viewProps = e4.viewProps, this.view = new vt(t4, { props: e4.props, value: this.value, viewProps: this.viewProps }), this.view.inputElement.addEventListener("change", this.onInputChange_);
        }
        onInputChange_(t4) {
          const e4 = i2(t4.currentTarget).value, n3 = this.parser_(e4);
          o(n3) || (this.value.rawValue = n3), this.view.refresh();
        }
      }
      function bt(t4) {
        return "false" !== t4 && !!t4;
      }
      class _t {
        constructor(t4) {
          this.text = t4;
        }
        evaluate() {
          return Number(this.text);
        }
        toString() {
          return this.text;
        }
      }
      const wt = { "**": (t4, e4) => Math.pow(t4, e4), "*": (t4, e4) => t4 * e4, "/": (t4, e4) => t4 / e4, "%": (t4, e4) => t4 % e4, "+": (t4, e4) => t4 + e4, "-": (t4, e4) => t4 - e4, "<<": (t4, e4) => t4 << e4, ">>": (t4, e4) => t4 >> e4, ">>>": (t4, e4) => t4 >>> e4, "&": (t4, e4) => t4 & e4, "^": (t4, e4) => t4 ^ e4, "|": (t4, e4) => t4 | e4 };
      class At {
        constructor(t4, e4, n3) {
          this.left = e4, this.operator = t4, this.right = n3;
        }
        evaluate() {
          const t4 = wt[this.operator];
          if (!t4) throw new Error(`unexpected binary operator: '${this.operator}`);
          return t4(this.left.evaluate(), this.right.evaluate());
        }
        toString() {
          return ["b(", this.left.toString(), this.operator, this.right.toString(), ")"].join(" ");
        }
      }
      const Et = { "+": (t4) => t4, "-": (t4) => -t4, "~": (t4) => ~t4 };
      class xt {
        constructor(t4, e4) {
          this.operator = t4, this.expression = e4;
        }
        evaluate() {
          const t4 = Et[this.operator];
          if (!t4) throw new Error(`unexpected unary operator: '${this.operator}`);
          return t4(this.expression.evaluate());
        }
        toString() {
          return ["u(", this.operator, this.expression.toString(), ")"].join(" ");
        }
      }
      function St(t4) {
        return (e4, n3) => {
          for (let r3 = 0; r3 < t4.length; r3++) {
            const i3 = t4[r3](e4, n3);
            if ("" !== i3) return i3;
          }
          return "";
        };
      }
      function Tt(t4, e4) {
        var n3;
        const r3 = t4.substr(e4).match(/^\s+/);
        return null !== (n3 = r3 && r3[0]) && void 0 !== n3 ? n3 : "";
      }
      function Ct(t4, e4) {
        const n3 = t4.substr(e4, 1);
        return n3.match(/^[1-9]$/) ? n3 : "";
      }
      function It(t4, e4) {
        var n3;
        const r3 = t4.substr(e4).match(/^[0-9]+/);
        return null !== (n3 = r3 && r3[0]) && void 0 !== n3 ? n3 : "";
      }
      function kt(t4, e4) {
        const n3 = It(t4, e4);
        if ("" !== n3) return n3;
        const r3 = t4.substr(e4, 1);
        if ("-" !== r3 && "+" !== r3) return "";
        const i3 = It(t4, e4 += 1);
        return "" === i3 ? "" : r3 + i3;
      }
      function Pt(t4, e4) {
        const n3 = t4.substr(e4, 1);
        if (e4 += 1, "e" !== n3.toLowerCase()) return "";
        const r3 = kt(t4, e4);
        return "" === r3 ? "" : n3 + r3;
      }
      function Rt(t4, e4) {
        const n3 = t4.substr(e4, 1);
        if ("0" === n3) return n3;
        const r3 = Ct(t4, e4);
        return e4 += r3.length, "" === r3 ? "" : r3 + It(t4, e4);
      }
      function Ot(t4, e4) {
        const n3 = Rt(t4, e4);
        if (e4 += n3.length, "" === n3) return "";
        const r3 = t4.substr(e4, 1);
        if (e4 += r3.length, "." !== r3) return "";
        const i3 = It(t4, e4);
        return n3 + r3 + i3 + Pt(t4, e4 += i3.length);
      }
      function Mt(t4, e4) {
        const n3 = t4.substr(e4, 1);
        if (e4 += n3.length, "." !== n3) return "";
        const r3 = It(t4, e4);
        return e4 += r3.length, "" === r3 ? "" : n3 + r3 + Pt(t4, e4);
      }
      function Lt(t4, e4) {
        const n3 = Rt(t4, e4);
        return e4 += n3.length, "" === n3 ? "" : n3 + Pt(t4, e4);
      }
      const Dt = St([Ot, Mt, Lt]);
      function Nt(t4, e4) {
        var n3;
        const r3 = t4.substr(e4).match(/^[01]+/);
        return null !== (n3 = r3 && r3[0]) && void 0 !== n3 ? n3 : "";
      }
      function Bt(t4, e4) {
        const n3 = t4.substr(e4, 2);
        if (e4 += n3.length, "0b" !== n3.toLowerCase()) return "";
        const r3 = Nt(t4, e4);
        return "" === r3 ? "" : n3 + r3;
      }
      function jt(t4, e4) {
        var n3;
        const r3 = t4.substr(e4).match(/^[0-7]+/);
        return null !== (n3 = r3 && r3[0]) && void 0 !== n3 ? n3 : "";
      }
      function zt(t4, e4) {
        const n3 = t4.substr(e4, 2);
        if (e4 += n3.length, "0o" !== n3.toLowerCase()) return "";
        const r3 = jt(t4, e4);
        return "" === r3 ? "" : n3 + r3;
      }
      function Ft(t4, e4) {
        var n3;
        const r3 = t4.substr(e4).match(/^[0-9a-f]+/i);
        return null !== (n3 = r3 && r3[0]) && void 0 !== n3 ? n3 : "";
      }
      function Ut(t4, e4) {
        const n3 = t4.substr(e4, 2);
        if (e4 += n3.length, "0x" !== n3.toLowerCase()) return "";
        const r3 = Ft(t4, e4);
        return "" === r3 ? "" : n3 + r3;
      }
      const qt = St([Bt, zt, Ut]), Gt = St([qt, Dt]);
      function Ht(t4, e4) {
        const n3 = Gt(t4, e4);
        return e4 += n3.length, "" === n3 ? null : { evaluable: new _t(n3), cursor: e4 };
      }
      function Vt(t4, e4) {
        const n3 = t4.substr(e4, 1);
        if (e4 += n3.length, "(" !== n3) return null;
        const r3 = $t(t4, e4);
        if (!r3) return null;
        e4 = r3.cursor, e4 += Tt(t4, e4).length;
        const i3 = t4.substr(e4, 1);
        return e4 += i3.length, ")" !== i3 ? null : { evaluable: r3.evaluable, cursor: e4 };
      }
      function Qt(t4, e4) {
        var n3;
        return null !== (n3 = Ht(t4, e4)) && void 0 !== n3 ? n3 : Vt(t4, e4);
      }
      function Wt(t4, e4) {
        const n3 = Qt(t4, e4);
        if (n3) return n3;
        const r3 = t4.substr(e4, 1);
        if (e4 += r3.length, "+" !== r3 && "-" !== r3 && "~" !== r3) return null;
        const i3 = Wt(t4, e4);
        return i3 ? { cursor: e4 = i3.cursor, evaluable: new xt(r3, i3.evaluable) } : null;
      }
      function Yt(t4, e4, n3) {
        n3 += Tt(e4, n3).length;
        const r3 = t4.filter(((t5) => e4.startsWith(t5, n3)))[0];
        return r3 ? (n3 += r3.length, { cursor: n3 += Tt(e4, n3).length, operator: r3 }) : null;
      }
      function Kt(t4, e4) {
        return (n3, r3) => {
          const i3 = t4(n3, r3);
          if (!i3) return null;
          r3 = i3.cursor;
          let o2 = i3.evaluable;
          for (; ; ) {
            const i4 = Yt(e4, n3, r3);
            if (!i4) break;
            r3 = i4.cursor;
            const a3 = t4(n3, r3);
            if (!a3) return null;
            r3 = a3.cursor, o2 = new At(i4.operator, o2, a3.evaluable);
          }
          return o2 ? { cursor: r3, evaluable: o2 } : null;
        };
      }
      const Xt = [["**"], ["*", "/", "%"], ["+", "-"], ["<<", ">>>", ">>"], ["&"], ["^"], ["|"]].reduce(((t4, e4) => Kt(t4, e4)), Wt);
      function $t(t4, e4) {
        return e4 += Tt(t4, e4).length, Xt(t4, e4);
      }
      function Zt(t4) {
        const e4 = $t(t4, 0);
        return e4 ? e4.cursor + Tt(t4, e4.cursor).length !== t4.length ? null : e4.evaluable : null;
      }
      function Jt(t4) {
        var e4;
        const n3 = Zt(t4);
        return null !== (e4 = null == n3 ? void 0 : n3.evaluate()) && void 0 !== e4 ? e4 : null;
      }
      function te(t4) {
        if ("number" == typeof t4) return t4;
        if ("string" == typeof t4) {
          const e4 = Jt(t4);
          if (!o(e4)) return e4;
        }
        return 0;
      }
      function ee(t4) {
        return (e4) => e4.toFixed(Math.max(Math.min(t4, 20), 0));
      }
      function ne(t4) {
        return String(t4);
      }
      function re(t4, e4) {
        for (; t4.length < e4; ) t4.push(void 0);
      }
      function ie(t4) {
        const e4 = [];
        return re(e4, t4), E(e4);
      }
      function oe(t4) {
        const e4 = t4.indexOf(void 0);
        return i2(e4 < 0 ? t4 : t4.slice(0, e4));
      }
      function ae(t4, e4) {
        const n3 = [...oe(t4), e4];
        return n3.length > t4.length ? n3.splice(0, n3.length - t4.length) : re(n3, t4.length), n3;
      }
      function se({ primary: t4, secondary: e4, forward: n3, backward: r3 }) {
        let i3 = false;
        function o2(t5) {
          i3 || (i3 = true, t5(), i3 = false);
        }
        t4.emitter.on("change", ((r4) => {
          o2((() => {
            e4.setRawValue(n3(t4, e4), r4.options);
          }));
        })), e4.emitter.on("change", ((i4) => {
          o2((() => {
            t4.setRawValue(r3(t4, e4), i4.options);
          })), o2((() => {
            e4.setRawValue(n3(t4, e4), i4.options);
          }));
        })), o2((() => {
          e4.setRawValue(n3(t4, e4), { forceEmit: false, last: true });
        }));
      }
      function le(t4, e4) {
        const n3 = t4 * (e4.altKey ? 0.1 : 1) * (e4.shiftKey ? 10 : 1);
        return e4.upKey ? +n3 : e4.downKey ? -n3 : 0;
      }
      function ue(t4) {
        return { altKey: t4.altKey, downKey: "ArrowDown" === t4.key, shiftKey: t4.shiftKey, upKey: "ArrowUp" === t4.key };
      }
      function ce(t4) {
        return { altKey: t4.altKey, downKey: "ArrowLeft" === t4.key, shiftKey: t4.shiftKey, upKey: "ArrowRight" === t4.key };
      }
      function de(t4) {
        return "ArrowUp" === t4 || "ArrowDown" === t4;
      }
      function fe(t4) {
        return de(t4) || "ArrowLeft" === t4 || "ArrowRight" === t4;
      }
      function he(t4, e4) {
        var n3, r3;
        const i3 = e4.ownerDocument.defaultView, o2 = e4.getBoundingClientRect();
        return { x: t4.pageX - ((null !== (n3 = i3 && i3.scrollX) && void 0 !== n3 ? n3 : 0) + o2.left), y: t4.pageY - ((null !== (r3 = i3 && i3.scrollY) && void 0 !== r3 ? r3 : 0) + o2.top) };
      }
      ee(0);
      class pe {
        constructor(t4) {
          this.lastTouch_ = null, this.onDocumentMouseMove_ = this.onDocumentMouseMove_.bind(this), this.onDocumentMouseUp_ = this.onDocumentMouseUp_.bind(this), this.onMouseDown_ = this.onMouseDown_.bind(this), this.onTouchEnd_ = this.onTouchEnd_.bind(this), this.onTouchMove_ = this.onTouchMove_.bind(this), this.onTouchStart_ = this.onTouchStart_.bind(this), this.elem_ = t4, this.emitter = new l(), t4.addEventListener("touchstart", this.onTouchStart_, { passive: false }), t4.addEventListener("touchmove", this.onTouchMove_, { passive: true }), t4.addEventListener("touchend", this.onTouchEnd_), t4.addEventListener("mousedown", this.onMouseDown_);
        }
        computePosition_(t4) {
          const e4 = this.elem_.getBoundingClientRect();
          return { bounds: { width: e4.width, height: e4.height }, point: t4 ? { x: t4.x, y: t4.y } : null };
        }
        onMouseDown_(t4) {
          var e4;
          t4.preventDefault(), null === (e4 = t4.currentTarget) || void 0 === e4 || e4.focus();
          const n3 = this.elem_.ownerDocument;
          n3.addEventListener("mousemove", this.onDocumentMouseMove_), n3.addEventListener("mouseup", this.onDocumentMouseUp_), this.emitter.emit("down", { altKey: t4.altKey, data: this.computePosition_(he(t4, this.elem_)), sender: this, shiftKey: t4.shiftKey });
        }
        onDocumentMouseMove_(t4) {
          this.emitter.emit("move", { altKey: t4.altKey, data: this.computePosition_(he(t4, this.elem_)), sender: this, shiftKey: t4.shiftKey });
        }
        onDocumentMouseUp_(t4) {
          const e4 = this.elem_.ownerDocument;
          e4.removeEventListener("mousemove", this.onDocumentMouseMove_), e4.removeEventListener("mouseup", this.onDocumentMouseUp_), this.emitter.emit("up", { altKey: t4.altKey, data: this.computePosition_(he(t4, this.elem_)), sender: this, shiftKey: t4.shiftKey });
        }
        onTouchStart_(t4) {
          t4.preventDefault();
          const e4 = t4.targetTouches.item(0), n3 = this.elem_.getBoundingClientRect();
          this.emitter.emit("down", { altKey: t4.altKey, data: this.computePosition_(e4 ? { x: e4.clientX - n3.left, y: e4.clientY - n3.top } : void 0), sender: this, shiftKey: t4.shiftKey }), this.lastTouch_ = e4;
        }
        onTouchMove_(t4) {
          const e4 = t4.targetTouches.item(0), n3 = this.elem_.getBoundingClientRect();
          this.emitter.emit("move", { altKey: t4.altKey, data: this.computePosition_(e4 ? { x: e4.clientX - n3.left, y: e4.clientY - n3.top } : void 0), sender: this, shiftKey: t4.shiftKey }), this.lastTouch_ = e4;
        }
        onTouchEnd_(t4) {
          var e4;
          const n3 = null !== (e4 = t4.targetTouches.item(0)) && void 0 !== e4 ? e4 : this.lastTouch_, r3 = this.elem_.getBoundingClientRect();
          this.emitter.emit("up", { altKey: t4.altKey, data: this.computePosition_(n3 ? { x: n3.clientX - r3.left, y: n3.clientY - r3.top } : void 0), sender: this, shiftKey: t4.shiftKey });
        }
      }
      function me(t4, e4, n3, r3, i3) {
        return r3 + (t4 - e4) / (n3 - e4) * (i3 - r3);
      }
      function ge(t4) {
        return String(t4.toFixed(10)).split(".")[1].replace(/0+$/, "").length;
      }
      function ve(t4, e4, n3) {
        return Math.min(Math.max(t4, e4), n3);
      }
      const ye = c("txt");
      class be {
        constructor(t4, e4) {
          this.onChange_ = this.onChange_.bind(this), this.props_ = e4.props, this.props_.emitter.on("change", this.onChange_), this.element = t4.createElement("div"), this.element.classList.add(ye(), ye(void 0, "num")), e4.arrayPosition && this.element.classList.add(ye(void 0, e4.arrayPosition)), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("input");
          n3.classList.add(ye("i")), n3.type = "text", e4.viewProps.bindDisabled(n3), this.element.appendChild(n3), this.inputElement = n3, this.onDraggingChange_ = this.onDraggingChange_.bind(this), this.dragging_ = e4.dragging, this.dragging_.emitter.on("change", this.onDraggingChange_), this.element.classList.add(ye()), this.inputElement.classList.add(ye("i"));
          const r3 = t4.createElement("div");
          r3.classList.add(ye("k")), this.element.appendChild(r3), this.knobElement = r3;
          const i3 = t4.createElementNS(q, "svg");
          i3.classList.add(ye("g")), this.knobElement.appendChild(i3);
          const o2 = t4.createElementNS(q, "path");
          o2.classList.add(ye("gb")), i3.appendChild(o2), this.guideBodyElem_ = o2;
          const a3 = t4.createElementNS(q, "path");
          a3.classList.add(ye("gh")), i3.appendChild(a3), this.guideHeadElem_ = a3;
          const s3 = t4.createElement("div");
          s3.classList.add(c("tt")()), this.knobElement.appendChild(s3), this.tooltipElem_ = s3, e4.value.emitter.on("change", this.onChange_), this.value = e4.value, this.refresh();
        }
        onDraggingChange_(t4) {
          if (null === t4.rawValue) return void this.element.classList.remove(ye(void 0, "drg"));
          this.element.classList.add(ye(void 0, "drg"));
          const e4 = t4.rawValue / this.props_.get("draggingScale"), n3 = e4 + (e4 > 0 ? -1 : e4 < 0 ? 1 : 0), r3 = ve(-n3, -4, 4);
          this.guideHeadElem_.setAttributeNS(null, "d", [`M ${n3 + r3},0 L${n3},4 L${n3 + r3},8`, `M ${e4},-1 L${e4},9`].join(" ")), this.guideBodyElem_.setAttributeNS(null, "d", `M 0,4 L${e4},4`);
          const i3 = this.props_.get("formatter");
          this.tooltipElem_.textContent = i3(this.value.rawValue), this.tooltipElem_.style.left = `${e4}px`;
        }
        refresh() {
          const t4 = this.props_.get("formatter");
          this.inputElement.value = t4(this.value.rawValue);
        }
        onChange_() {
          this.refresh();
        }
      }
      class _e {
        constructor(t4, e4) {
          var n3;
          this.originRawValue_ = 0, this.onInputChange_ = this.onInputChange_.bind(this), this.onInputKeyDown_ = this.onInputKeyDown_.bind(this), this.onInputKeyUp_ = this.onInputKeyUp_.bind(this), this.onPointerDown_ = this.onPointerDown_.bind(this), this.onPointerMove_ = this.onPointerMove_.bind(this), this.onPointerUp_ = this.onPointerUp_.bind(this), this.baseStep_ = e4.baseStep, this.parser_ = e4.parser, this.props = e4.props, this.sliderProps_ = null !== (n3 = e4.sliderProps) && void 0 !== n3 ? n3 : null, this.value = e4.value, this.viewProps = e4.viewProps, this.dragging_ = E(null), this.view = new be(t4, { arrayPosition: e4.arrayPosition, dragging: this.dragging_, props: this.props, value: this.value, viewProps: this.viewProps }), this.view.inputElement.addEventListener("change", this.onInputChange_), this.view.inputElement.addEventListener("keydown", this.onInputKeyDown_), this.view.inputElement.addEventListener("keyup", this.onInputKeyUp_);
          const r3 = new pe(this.view.knobElement);
          r3.emitter.on("down", this.onPointerDown_), r3.emitter.on("move", this.onPointerMove_), r3.emitter.on("up", this.onPointerUp_);
        }
        constrainValue_(t4) {
          var e4, n3;
          const r3 = null === (e4 = this.sliderProps_) || void 0 === e4 ? void 0 : e4.get("minValue"), i3 = null === (n3 = this.sliderProps_) || void 0 === n3 ? void 0 : n3.get("maxValue");
          let o2 = t4;
          return void 0 !== r3 && (o2 = Math.max(o2, r3)), void 0 !== i3 && (o2 = Math.min(o2, i3)), o2;
        }
        onInputChange_(t4) {
          const e4 = i2(t4.currentTarget).value, n3 = this.parser_(e4);
          o(n3) || (this.value.rawValue = this.constrainValue_(n3)), this.view.refresh();
        }
        onInputKeyDown_(t4) {
          const e4 = le(this.baseStep_, ue(t4));
          0 !== e4 && this.value.setRawValue(this.constrainValue_(this.value.rawValue + e4), { forceEmit: false, last: false });
        }
        onInputKeyUp_(t4) {
          0 !== le(this.baseStep_, ue(t4)) && this.value.setRawValue(this.value.rawValue, { forceEmit: true, last: true });
        }
        onPointerDown_() {
          this.originRawValue_ = this.value.rawValue, this.dragging_.rawValue = 0;
        }
        computeDraggingValue_(t4) {
          if (!t4.point) return null;
          const e4 = t4.point.x - t4.bounds.width / 2;
          return this.constrainValue_(this.originRawValue_ + e4 * this.props.get("draggingScale"));
        }
        onPointerMove_(t4) {
          const e4 = this.computeDraggingValue_(t4.data);
          null !== e4 && (this.value.setRawValue(e4, { forceEmit: false, last: false }), this.dragging_.rawValue = this.value.rawValue - this.originRawValue_);
        }
        onPointerUp_(t4) {
          const e4 = this.computeDraggingValue_(t4.data);
          null !== e4 && (this.value.setRawValue(e4, { forceEmit: true, last: true }), this.dragging_.rawValue = null);
        }
      }
      function we(t4, e4) {
        t4.write(e4);
      }
      function Ae(t4) {
        const e4 = t4 ? ut(t4, ft) : null;
        return e4 ? e4.step : null;
      }
      function Ee(t4, e4) {
        const n3 = t4 && ut(t4, ft);
        return n3 ? ge(n3.step) : Math.max(ge(e4), 2);
      }
      function xe(t4) {
        const e4 = Ae(t4);
        return null != e4 ? e4 : 1;
      }
      function Se(t4, e4) {
        var n3;
        const r3 = t4 && ut(t4, ft), i3 = Math.abs(null !== (n3 = null == r3 ? void 0 : r3.step) && void 0 !== n3 ? n3 : e4);
        return 0 === i3 ? 0.1 : Math.pow(10, Math.floor(Math.log10(i3)) - 1);
      }
      function Te(t4) {
        return [t4[0], t4[1], t4[2]];
      }
      function Ce(t4, e4) {
        const n3 = ee("float" === e4 ? 2 : 0);
        return `rgb(${Te(t4.getComponents("rgb", e4)).map(((t5) => n3(t5))).join(", ")})`;
      }
      function Ie(t4) {
        return (e4) => Ce(e4, t4);
      }
      function ke(t4, e4) {
        const n3 = ee(2), r3 = ee("float" === e4 ? 2 : 0);
        return `rgba(${t4.getComponents("rgb", e4).map(((t5, e5) => (3 === e5 ? n3 : r3)(t5))).join(", ")})`;
      }
      function Pe(t4) {
        return (e4) => ke(e4, t4);
      }
      function Re(t4, e4) {
        const n3 = ee("float" === e4 ? 2 : 0), r3 = ["r", "g", "b"];
        return `{${Te(t4.getComponents("rgb", e4)).map(((t5, e5) => `${r3[e5]}: ${n3(t5)}`)).join(", ")}}`;
      }
      function Oe(t4) {
        return (e4) => Re(e4, t4);
      }
      function Me(t4, e4) {
        const n3 = ee(2), r3 = ee("float" === e4 ? 2 : 0), i3 = ["r", "g", "b", "a"];
        return `{${t4.getComponents("rgb", e4).map(((t5, e5) => {
          const o2 = 3 === e5 ? n3 : r3;
          return `${i3[e5]}: ${o2(t5)}`;
        })).join(", ")}}`;
      }
      function Le(t4) {
        return (e4) => Me(e4, t4);
      }
      ["int", "float"].reduce(((t4, e4) => [...t4, { format: { alpha: false, mode: "rgb", notation: "func", type: e4 }, stringifier: Ie(e4) }, { format: { alpha: true, mode: "rgb", notation: "func", type: e4 }, stringifier: Pe(e4) }, { format: { alpha: false, mode: "rgb", notation: "object", type: e4 }, stringifier: Oe(e4) }, { format: { alpha: true, mode: "rgb", notation: "object", type: e4 }, stringifier: Le(e4) }]), []);
      class De {
        constructor(t4) {
          this.components = t4.components, this.asm_ = t4.assembly;
        }
        constrain(t4) {
          const e4 = this.asm_.toComponents(t4).map(((t5, e5) => {
            var n3, r3;
            return null !== (r3 = null === (n3 = this.components[e5]) || void 0 === n3 ? void 0 : n3.constrain(t5)) && void 0 !== r3 ? r3 : t5;
          }));
          return this.asm_.fromComponents(e4);
        }
      }
      const Ne = c("pndtxt");
      class Be {
        constructor(t4, e4) {
          this.textViews = e4.textViews, this.element = t4.createElement("div"), this.element.classList.add(Ne()), this.textViews.forEach(((e5) => {
            const n3 = t4.createElement("div");
            n3.classList.add(Ne("a")), n3.appendChild(e5.element), this.element.appendChild(n3);
          }));
        }
      }
      function je(t4, e4, n3) {
        return new _e(t4, { arrayPosition: 0 === n3 ? "fst" : n3 === e4.axes.length - 1 ? "lst" : "mid", baseStep: e4.axes[n3].baseStep, parser: e4.parser, props: e4.axes[n3].textProps, value: E(0, { constraint: e4.axes[n3].constraint }), viewProps: e4.viewProps });
      }
      class ze {
        constructor(t4, e4) {
          this.value = e4.value, this.viewProps = e4.viewProps, this.acs_ = e4.axes.map(((n3, r3) => je(t4, e4, r3))), this.acs_.forEach(((t5, n3) => {
            se({ primary: this.value, secondary: t5.value, forward: (t6) => e4.assembly.toComponents(t6.rawValue)[n3], backward: (t6, r3) => {
              const i3 = e4.assembly.toComponents(t6.rawValue);
              return i3[n3] = r3.rawValue, e4.assembly.fromComponents(i3);
            } });
          })), this.view = new Be(t4, { textViews: this.acs_.map(((t5) => t5.view)) });
        }
      }
      function Fe(t4, e4) {
        return "step" in t4 && !o(t4.step) ? new ft(t4.step, e4) : null;
      }
      function Ue(t4) {
        return o(t4.max) || o(t4.min) ? o(t4.max) && o(t4.min) ? null : new dt({ max: t4.max, min: t4.min }) : new ct({ max: t4.max, min: t4.min });
      }
      const qe = { monitor: { defaultInterval: 200, defaultLineCount: 3 } }, Ge = c("grl");
      class He {
        constructor(t4, e4) {
          this.onCursorChange_ = this.onCursorChange_.bind(this), this.onValueUpdate_ = this.onValueUpdate_.bind(this), this.element = t4.createElement("div"), this.element.classList.add(Ge()), e4.viewProps.bindClassModifiers(this.element), this.formatter_ = e4.formatter, this.props_ = e4.props, this.cursor_ = e4.cursor, this.cursor_.emitter.on("change", this.onCursorChange_);
          const n3 = t4.createElementNS(q, "svg");
          n3.classList.add(Ge("g")), n3.style.height = `calc(var(--bld-us) * ${e4.lineCount})`, this.element.appendChild(n3), this.svgElem_ = n3;
          const r3 = t4.createElementNS(q, "polyline");
          this.svgElem_.appendChild(r3), this.lineElem_ = r3;
          const i3 = t4.createElement("div");
          i3.classList.add(Ge("t"), c("tt")()), this.element.appendChild(i3), this.tooltipElem_ = i3, e4.value.emitter.on("change", this.onValueUpdate_), this.value = e4.value, this.update_();
        }
        get graphElement() {
          return this.svgElem_;
        }
        update_() {
          const t4 = this.svgElem_.getBoundingClientRect(), e4 = this.value.rawValue.length - 1, n3 = this.props_.get("minValue"), r3 = this.props_.get("maxValue"), i3 = [];
          this.value.rawValue.forEach(((o3, a4) => {
            if (void 0 === o3) return;
            const s4 = me(a4, 0, e4, 0, t4.width), l3 = me(o3, n3, r3, t4.height, 0);
            i3.push([s4, l3].join(","));
          })), this.lineElem_.setAttributeNS(null, "points", i3.join(" "));
          const o2 = this.tooltipElem_, a3 = this.value.rawValue[this.cursor_.rawValue];
          if (void 0 === a3) return void o2.classList.remove(Ge("t", "a"));
          const s3 = me(this.cursor_.rawValue, 0, e4, 0, t4.width), l2 = me(a3, n3, r3, t4.height, 0);
          o2.style.left = `${s3}px`, o2.style.top = `${l2}px`, o2.textContent = `${this.formatter_(a3)}`, o2.classList.contains(Ge("t", "a")) || (o2.classList.add(Ge("t", "a"), Ge("t", "in")), G(o2), o2.classList.remove(Ge("t", "in")));
        }
        onValueUpdate_() {
          this.update_();
        }
        onCursorChange_() {
          this.update_();
        }
      }
      class Ve {
        constructor(t4, e4) {
          if (this.onGraphMouseMove_ = this.onGraphMouseMove_.bind(this), this.onGraphMouseLeave_ = this.onGraphMouseLeave_.bind(this), this.onGraphPointerDown_ = this.onGraphPointerDown_.bind(this), this.onGraphPointerMove_ = this.onGraphPointerMove_.bind(this), this.onGraphPointerUp_ = this.onGraphPointerUp_.bind(this), this.props_ = e4.props, this.value = e4.value, this.viewProps = e4.viewProps, this.cursor_ = E(-1), this.view = new He(t4, { cursor: this.cursor_, formatter: e4.formatter, lineCount: e4.lineCount, props: this.props_, value: this.value, viewProps: this.viewProps }), V(t4)) {
            const t5 = new pe(this.view.element);
            t5.emitter.on("down", this.onGraphPointerDown_), t5.emitter.on("move", this.onGraphPointerMove_), t5.emitter.on("up", this.onGraphPointerUp_);
          } else this.view.element.addEventListener("mousemove", this.onGraphMouseMove_), this.view.element.addEventListener("mouseleave", this.onGraphMouseLeave_);
        }
        onGraphMouseLeave_() {
          this.cursor_.rawValue = -1;
        }
        onGraphMouseMove_(t4) {
          const e4 = this.view.element.getBoundingClientRect();
          this.cursor_.rawValue = Math.floor(me(t4.offsetX, 0, e4.width, 0, this.value.rawValue.length));
        }
        onGraphPointerDown_(t4) {
          this.onGraphPointerMove_(t4);
        }
        onGraphPointerMove_(t4) {
          t4.data.point ? this.cursor_.rawValue = Math.floor(me(t4.data.point.x, 0, t4.data.bounds.width, 0, this.value.rawValue.length)) : this.cursor_.rawValue = -1;
        }
        onGraphPointerUp_() {
          this.cursor_.rawValue = -1;
        }
      }
      class Qe {
        constructor(t4) {
          this.controller_ = t4;
        }
        get disabled() {
          return this.controller_.viewProps.get("disabled");
        }
        set disabled(t4) {
          this.controller_.viewProps.set("disabled", t4);
        }
        get title() {
          var t4;
          return null !== (t4 = this.controller_.props.get("title")) && void 0 !== t4 ? t4 : "";
        }
        set title(t4) {
          this.controller_.props.set("title", t4);
        }
        on(t4, e4) {
          const r3 = e4.bind(this);
          return this.controller_.emitter.on(t4, (() => {
            r3(new n2(this));
          })), this;
        }
      }
      class We extends n2 {
        constructor(t4, e4, n3) {
          super(t4), this.cell = e4, this.index = n3;
        }
      }
      class Ye extends e3 {
        constructor(t4) {
          super(t4), this.cellToApiMap_ = /* @__PURE__ */ new Map(), this.emitter_ = new l();
          const e4 = this.controller_.valueController;
          e4.cellControllers.forEach(((t5, n3) => {
            const r3 = new Qe(t5);
            this.cellToApiMap_.set(t5, r3), t5.emitter.on("click", (() => {
              const t6 = n3 % e4.size[0], i3 = Math.floor(n3 / e4.size[0]);
              this.emitter_.emit("click", { event: new We(this, r3, [t6, i3]) });
            }));
          }));
        }
        cell(t4, e4) {
          const n3 = this.controller_.valueController, r3 = n3.cellControllers[e4 * n3.size[0] + t4];
          return this.cellToApiMap_.get(r3);
        }
        on(t4, e4) {
          const n3 = e4.bind(this);
          return this.emitter_.on(t4, ((t5) => {
            n3(t5.event);
          })), this;
        }
      }
      class Ke {
        constructor(t4, e4) {
          this.size = e4.size;
          const [n3, r3] = this.size, i3 = [];
          for (let o2 = 0; o2 < r3; o2++) for (let r4 = 0; r4 < n3; r4++) {
            const n4 = new _(t4, { props: x.fromObject(Object.assign({}, e4.cellConfig(r4, o2))), viewProps: B.create() });
            i3.push(n4);
          }
          this.cellCs_ = i3, this.viewProps = B.create(), this.viewProps.handleDispose((() => {
            this.cellCs_.forEach(((t5) => {
              t5.viewProps.set("disposed", true);
            }));
          })), this.view = new it(t4, { viewProps: this.viewProps, viewName: "btngrid" }), this.view.element.style.gridTemplateColumns = `repeat(${n3}, 1fr)`, this.cellCs_.forEach(((t5) => {
            this.view.element.appendChild(t5.view.element);
          }));
        }
        get cellControllers() {
          return this.cellCs_;
        }
      }
      const Xe = { id: "buttongrid", type: "blade", css: '.tp-cbzgv,.tp-radv_b,.tp-rslv_k,.tp-cbzv_b{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-radv_b,.tp-rslv_k,.tp-cbzv_b{background-color:var(--btn-bg);border-radius:var(--elm-br);color:var(--btn-fg);cursor:pointer;display:block;font-weight:bold;height:var(--bld-us);line-height:var(--bld-us);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-radv_b:hover,.tp-rslv_k:hover,.tp-cbzv_b:hover{background-color:var(--btn-bg-h)}.tp-radv_b:focus,.tp-rslv_k:focus,.tp-cbzv_b:focus{background-color:var(--btn-bg-f)}.tp-radv_b:active,.tp-rslv_k:active,.tp-cbzv_b:active{background-color:var(--btn-bg-a)}.tp-radv_b:disabled,.tp-rslv_k:disabled,.tp-cbzv_b:disabled{opacity:.5}.tp-cbzgv{background-color:var(--in-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--bld-us);line-height:var(--bld-us);min-width:0;width:100%}.tp-cbzgv:hover{background-color:var(--in-bg-h)}.tp-cbzgv:focus{background-color:var(--in-bg-f)}.tp-cbzgv:active{background-color:var(--in-bg-a)}.tp-cbzgv:disabled{opacity:.5}.tp-btngridv{border-radius:var(--elm-br);display:grid;overflow:hidden;gap:2px}.tp-btngridv.tp-v-disabled{opacity:.5}.tp-btngridv .tp-btnv_b:disabled{opacity:1}.tp-btngridv .tp-btnv_b:disabled .tp-btnv_t{opacity:.5}.tp-btngridv .tp-btnv_b{border-radius:0}.tp-cbzv{position:relative}.tp-cbzv_h{display:flex}.tp-cbzv_b{margin-right:4px;position:relative;width:var(--bld-us)}.tp-cbzv_b svg{display:block;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}.tp-cbzv_b svg path{stroke:var(--bs-bg);stroke-width:2}.tp-cbzv_t{flex:1}.tp-cbzv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-cbzv.tp-cbzv-expanded .tp-cbzv_p{margin-top:var(--bld-s);opacity:1}.tp-cbzv.tp-cbzv-cpl .tp-cbzv_p{overflow:visible}.tp-cbzv .tp-popv{left:calc(-1*var(--cnt-h-p));position:absolute;right:calc(-1*var(--cnt-h-p));top:var(--bld-us)}.tp-cbzpv_t{margin-top:var(--bld-s)}.tp-cbzgv{height:auto;overflow:hidden;position:relative}.tp-cbzgv.tp-v-disabled{opacity:.5}.tp-cbzgv_p{left:16px;position:absolute;right:16px;top:0}.tp-cbzgv_g{cursor:pointer;display:block;height:calc(var(--bld-us)*5);width:100%}.tp-cbzgv_u{opacity:.1;stroke:var(--in-fg);stroke-dasharray:1}.tp-cbzgv_l{fill:rgba(0,0,0,0);stroke:var(--in-fg)}.tp-cbzgv_v{opacity:.5;stroke:var(--in-fg);stroke-dasharray:1}.tp-cbzgv_h{border:var(--in-fg) solid 1px;border-radius:50%;box-sizing:border-box;height:4px;margin-left:-2px;margin-top:-2px;pointer-events:none;position:absolute;width:4px}.tp-cbzgv:focus .tp-cbzgv_h-sel{background-color:var(--in-fg);border-width:0}.tp-cbzprvv{cursor:pointer;height:4px;padding:4px 0;position:relative}.tp-cbzprvv_g{display:block;height:100%;overflow:visible;width:100%}.tp-cbzprvv_t{opacity:.5;stroke:var(--mo-fg)}.tp-cbzprvv_m{background-color:var(--mo-fg);border-radius:50%;height:4px;margin-left:-2px;margin-top:-2px;opacity:0;position:absolute;top:50%;transition:opacity .2s ease-out;width:4px}.tp-cbzprvv_m.tp-cbzprvv_m-a{opacity:1}.tp-fpsv{position:relative}.tp-fpsv_l{bottom:4px;color:var(--mo-fg);line-height:1;right:4px;pointer-events:none;position:absolute}.tp-fpsv_u{margin-left:.2em;opacity:.7}.tp-rslv{cursor:pointer;padding-left:8px;padding-right:8px}.tp-rslv.tp-v-disabled{opacity:.5}.tp-rslv_t{height:calc(var(--bld-us));position:relative}.tp-rslv_t::before{background-color:var(--in-bg);border-radius:1px;content:"";height:2px;margin-top:-1px;position:absolute;top:50%;left:-4px;right:-4px}.tp-rslv_b{bottom:0;top:0;position:absolute}.tp-rslv_b::before{background-color:var(--in-fg);content:"";height:2px;margin-top:-1px;position:absolute;top:50%;left:0;right:0}.tp-rslv_k{height:calc(var(--bld-us) - 8px);margin-top:calc((var(--bld-us) - 8px)/-2);position:absolute;top:50%;width:8px}.tp-rslv_k.tp-rslv_k-min{margin-left:-8px}.tp-rslv_k.tp-rslv_k-max{margin-left:0}.tp-rslv.tp-rslv-zero .tp-rslv_k.tp-rslv_k-min{border-bottom-right-radius:0;border-top-right-radius:0}.tp-rslv.tp-rslv-zero .tp-rslv_k.tp-rslv_k-max{border-bottom-left-radius:0;border-top-left-radius:0}.tp-rsltxtv{display:flex}.tp-rsltxtv_s{flex:1}.tp-rsltxtv_t{flex:1;margin-left:4px}.tp-radv_l{display:block;position:relative}.tp-radv_i{left:0;opacity:0;position:absolute;top:0}.tp-radv_b{opacity:.5}.tp-radv_i:hover+.tp-radv_b{background-color:var(--btn-bg-h)}.tp-radv_i:focus+.tp-radv_b{background-color:var(--btn-bg-f)}.tp-radv_i:active+.tp-radv_b{background-color:var(--btn-bg-a)}.tp-radv_i:checked+.tp-radv_b{opacity:1}.tp-radv_t{bottom:0;color:inherit;left:0;overflow:hidden;position:absolute;right:0;text-align:center;text-overflow:ellipsis;top:0}.tp-radv_i:disabled+.tp-radv_b>.tp-radv_t{opacity:.5}.tp-radgridv{border-radius:var(--elm-br);display:grid;overflow:hidden;gap:2px}.tp-radgridv.tp-v-disabled{opacity:.5}.tp-radgridv .tp-radv_b{border-radius:0}', accept(t4) {
        const e4 = P, n3 = R(t4, { cells: e4.required.function, size: e4.required.array(e4.required.number), view: e4.required.constant("buttongrid"), label: e4.optional.string });
        return n3 ? { params: n3 } : null;
      }, controller: (t4) => new $(t4.document, { blade: t4.blade, props: x.fromObject({ label: t4.params.label }), valueController: new Ke(t4.document, { cellConfig: t4.params.cells, size: t4.params.size }) }), api: (t4) => t4.controller instanceof $ && t4.controller.valueController instanceof Ke ? new Ye(t4.controller) : null };
      class $e extends e3 {
        get label() {
          return this.controller_.props.get("label");
        }
        set label(t4) {
          this.controller_.props.set("label", t4);
        }
        get value() {
          return this.controller_.valueController.value.rawValue;
        }
        set value(t4) {
          this.controller_.valueController.value.rawValue = t4;
        }
        on(t4, e4) {
          const n3 = e4.bind(this);
          return this.controller_.valueController.value.emitter.on(t4, ((t5) => {
            n3(new r2(this, t5.rawValue, void 0, t5.options.last));
          })), this;
        }
      }
      function Ze(t4, e4, n3) {
        return t4 * (1 - n3) + e4 * n3;
      }
      const Je = 20, tn = 1e-3, en = 100;
      function nn(t4, e4) {
        let n3 = 0.25, r3 = 0.5, i3 = -1;
        for (let o2 = 0; o2 < Je; o2++) {
          const [o3, a3] = t4.curve(r3);
          if (r3 += n3 * (o3 < e4 ? 1 : -1), i3 = a3, n3 *= 0.5, Math.abs(e4 - o3) < tn) break;
        }
        return i3;
      }
      class rn {
        constructor(t4 = 0, e4 = 0, n3 = 1, r3 = 1) {
          this.cache_ = [], this.comps_ = [t4, e4, n3, r3];
        }
        get x1() {
          return this.comps_[0];
        }
        get y1() {
          return this.comps_[1];
        }
        get x2() {
          return this.comps_[2];
        }
        get y2() {
          return this.comps_[3];
        }
        static isObject(t4) {
          return !o(t4) && !!Array.isArray(t4) && "number" == typeof t4[0] && "number" == typeof t4[1] && "number" == typeof t4[2] && "number" == typeof t4[3];
        }
        static equals(t4, e4) {
          return t4.x1 === e4.x1 && t4.y1 === e4.y1 && t4.x2 === e4.x2 && t4.y2 === e4.y2;
        }
        curve(t4) {
          const e4 = Ze(0, this.x1, t4), n3 = Ze(0, this.y1, t4), r3 = Ze(this.x1, this.x2, t4), i3 = Ze(this.y1, this.y2, t4), o2 = Ze(this.x2, 1, t4), a3 = Ze(this.y2, 1, t4), s3 = Ze(e4, r3, t4), l2 = Ze(n3, i3, t4), u2 = Ze(r3, o2, t4), c2 = Ze(i3, a3, t4);
          return [Ze(s3, u2, t4), Ze(l2, c2, t4)];
        }
        y(t4) {
          if (0 === this.cache_.length) {
            const t5 = [];
            for (let e4 = 0; e4 < en; e4++) t5.push(nn(this, me(e4, 0, en - 1, 0, 1)));
            this.cache_ = t5;
          }
          return this.cache_[Math.round(me(ve(t4, 0, 1), 0, 1, 0, en - 1))];
        }
        toObject() {
          return [this.comps_[0], this.comps_[1], this.comps_[2], this.comps_[3]];
        }
      }
      const on = { toComponents: (t4) => t4.toObject(), fromComponents: (t4) => new rn(...t4) };
      function an(t4) {
        const e4 = ee(2);
        return `cubic-bezier(${t4.toObject().map(((t5) => e4(t5))).join(", ")})`;
      }
      const sn = [0, 0.5, 0.5, 1];
      function ln(t4) {
        const e4 = t4.match(/^cubic-bezier\s*\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)\s*\)$/);
        if (!e4) return new rn(...sn);
        const n3 = [e4[1], e4[2], e4[3], e4[4]].reduce(((t5, e5) => {
          if (!t5) return null;
          const n4 = Number(e5);
          return isNaN(n4) ? null : [...t5, n4];
        }), []);
        return new rn(...null != n3 ? n3 : sn);
      }
      const un = c("cbz");
      class cn {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(un()), e4.viewProps.bindClassModifiers(this.element), e4.foldable.bindExpandedClass(this.element, un(void 0, "expanded")), p(e4.foldable, "completed", g(this.element, un(void 0, "cpl")));
          const n3 = t4.createElement("div");
          n3.classList.add(un("h")), this.element.appendChild(n3);
          const r3 = t4.createElement("button");
          r3.classList.add(un("b")), e4.viewProps.bindDisabled(r3);
          const i3 = t4.createElementNS(q, "svg");
          i3.innerHTML = '<path d="M2 13C8 13 8 3 14 3"/>', r3.appendChild(i3), n3.appendChild(r3), this.buttonElement = r3;
          const o2 = t4.createElement("div");
          if (o2.classList.add(un("t")), n3.appendChild(o2), this.textElement = o2, "inline" === e4.pickerLayout) {
            const e5 = t4.createElement("div");
            e5.classList.add(un("p")), this.element.appendChild(e5), this.pickerElement = e5;
          } else this.pickerElement = null;
        }
      }
      const dn = c("cbzp");
      class fn {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(dn()), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("div");
          n3.classList.add(dn("g")), this.element.appendChild(n3), this.graphElement = n3;
          const r3 = t4.createElement("div");
          r3.classList.add(dn("t")), this.element.appendChild(r3), this.textElement = r3;
        }
      }
      function hn(t4, e4) {
        const n3 = new MutationObserver(((t5) => {
          for (const r4 of t5) "childList" === r4.type && r4.addedNodes.forEach(((t6) => {
            t6.contains(t6) && (e4(), n3.disconnect());
          }));
        })), r3 = t4.ownerDocument;
        n3.observe(r3.body, { attributes: true, childList: true, subtree: true });
      }
      const pn = c("cbzg");
      function mn(t4, e4) {
        return (n3) => e4(t4(n3));
      }
      class gn {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(pn()), e4.viewProps.bindClassModifiers(this.element), e4.viewProps.bindTabIndex(this.element);
          const n3 = t4.createElement("div");
          n3.classList.add(pn("p")), this.element.appendChild(n3), this.previewElement = n3;
          const r3 = t4.createElementNS(q, "svg");
          r3.classList.add(pn("g")), this.element.appendChild(r3), this.svgElem_ = r3;
          const i3 = t4.createElementNS(q, "path");
          i3.classList.add(pn("u")), this.svgElem_.appendChild(i3), this.guideElem_ = i3;
          const o2 = t4.createElementNS(q, "polyline");
          o2.classList.add(pn("l")), this.svgElem_.appendChild(o2), this.lineElem_ = o2, this.handleElems_ = [t4.createElement("div"), t4.createElement("div")], this.handleElems_.forEach(((t5) => {
            t5.classList.add(pn("h")), this.element.appendChild(t5);
          })), this.vectorElems_ = [t4.createElementNS(q, "line"), t4.createElementNS(q, "line")], this.vectorElems_.forEach(((t5) => {
            t5.classList.add(pn("v")), this.svgElem_.appendChild(t5);
          })), this.value_ = e4.value, this.value_.emitter.on("change", this.onValueChange_.bind(this)), this.sel_ = e4.selection, this.handleElems_.forEach(((t5, e5) => {
            h(this.sel_, mn(((t6) => t6 === e5), g(t5, pn("h", "sel"))));
          })), hn(this.element, (() => {
            this.refresh();
          }));
        }
        getVertMargin_(t4) {
          return 0.25 * t4;
        }
        valueToPosition(t4, e4) {
          const n3 = this.element.getBoundingClientRect(), r3 = n3.width, i3 = n3.height, o2 = this.getVertMargin_(i3);
          return { x: me(t4, 0, 1, 0, r3), y: me(e4, 0, 1, i3 - o2, o2) };
        }
        positionToValue(t4, e4) {
          const n3 = this.element.getBoundingClientRect(), r3 = n3.width, i3 = n3.height, o2 = this.getVertMargin_(i3);
          return { x: ve(me(t4, 0, r3, 0, 1), 0, 1), y: me(e4, i3 - o2, o2, 0, 1) };
        }
        refresh() {
          this.guideElem_.setAttributeNS(null, "d", [0, 1].map(((t5) => {
            const e5 = this.valueToPosition(0, t5), n4 = this.valueToPosition(1, t5);
            return [`M ${e5.x},${e5.y}`, `L ${n4.x},${n4.y}`].join(" ");
          })).join(" "));
          const t4 = this.value_.rawValue, e4 = [];
          let n3 = 0;
          for (; ; ) {
            const r4 = this.valueToPosition(...t4.curve(n3));
            if (e4.push([r4.x, r4.y].join(",")), n3 >= 1) break;
            n3 = Math.min(n3 + 0.05, 1);
          }
          this.lineElem_.setAttributeNS(null, "points", e4.join(" "));
          const r3 = t4.toObject();
          [0, 1].forEach(((t5) => {
            const e5 = this.valueToPosition(t5, t5), n4 = this.valueToPosition(r3[2 * t5], r3[2 * t5 + 1]), i3 = this.vectorElems_[t5];
            i3.setAttributeNS(null, "x1", String(e5.x)), i3.setAttributeNS(null, "y1", String(e5.y)), i3.setAttributeNS(null, "x2", String(n4.x)), i3.setAttributeNS(null, "y2", String(n4.y));
            const o2 = this.handleElems_[t5];
            o2.style.left = `${n4.x}px`, o2.style.top = `${n4.y}px`;
          }));
        }
        onValueChange_() {
          this.refresh();
        }
      }
      const vn = 24, yn = 400, bn = 1e3, _n = c("cbzprv");
      class wn {
        constructor(t4, e4) {
          this.stopped_ = true, this.startTime_ = -1, this.onDispose_ = this.onDispose_.bind(this), this.onTimer_ = this.onTimer_.bind(this), this.onValueChange_ = this.onValueChange_.bind(this), this.element = t4.createElement("div"), this.element.classList.add(_n()), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElementNS(q, "svg");
          n3.classList.add(_n("g")), this.element.appendChild(n3), this.svgElem_ = n3;
          const r3 = t4.createElementNS(q, "path");
          r3.classList.add(_n("t")), this.svgElem_.appendChild(r3), this.ticksElem_ = r3;
          const i3 = t4.createElement("div");
          i3.classList.add(_n("m")), this.element.appendChild(i3), this.markerElem_ = i3, this.value_ = e4.value, this.value_.emitter.on("change", this.onValueChange_), e4.viewProps.handleDispose(this.onDispose_), hn(this.element, (() => {
            this.refresh();
          }));
        }
        play() {
          this.stop(), this.updateMarker_(0), this.markerElem_.classList.add(_n("m", "a")), this.startTime_ = (/* @__PURE__ */ new Date()).getTime() + yn, this.stopped_ = false, requestAnimationFrame(this.onTimer_);
        }
        stop() {
          this.stopped_ = true, this.markerElem_.classList.remove(_n("m", "a"));
        }
        onDispose_() {
          this.stop();
        }
        updateMarker_(t4) {
          const e4 = this.value_.rawValue.y(ve(t4, 0, 1));
          this.markerElem_.style.left = 100 * e4 + "%";
        }
        refresh() {
          const t4 = this.svgElem_.getBoundingClientRect(), e4 = t4.width, n3 = t4.height, r3 = [], i3 = this.value_.rawValue;
          for (let t5 = 0; t5 < vn; t5++) {
            const o2 = me(t5, 0, vn - 1, 0, 1), a3 = me(i3.y(o2), 0, 1, 0, e4);
            r3.push(`M ${a3},0 v${n3}`);
          }
          this.ticksElem_.setAttributeNS(null, "d", r3.join(" "));
        }
        onTimer_() {
          if (null === this.startTime_) return;
          const t4 = (/* @__PURE__ */ new Date()).getTime() - this.startTime_, e4 = t4 / bn;
          this.updateMarker_(e4), t4 > bn + yn && this.stop(), this.stopped_ || requestAnimationFrame(this.onTimer_);
        }
        onValueChange_() {
          this.refresh(), this.play();
        }
      }
      function An(t4, e4, n3, r3) {
        const i3 = n3 - t4, o2 = r3 - e4;
        return Math.sqrt(i3 * i3 + o2 * o2);
      }
      function En(t4, e4, n3, r3) {
        const i3 = An(t4, e4, n3, r3), o2 = Math.atan2(r3 - e4, n3 - t4), a3 = Math.round(o2 / (Math.PI / 4)) * Math.PI / 4;
        return { x: t4 + Math.cos(a3) * i3, y: e4 + Math.sin(a3) * i3 };
      }
      class xn {
        constructor(t4, e4) {
          this.onKeyDown_ = this.onKeyDown_.bind(this), this.onKeyUp_ = this.onKeyUp_.bind(this), this.onPointerDown_ = this.onPointerDown_.bind(this), this.onPointerMove_ = this.onPointerMove_.bind(this), this.onPointerUp_ = this.onPointerUp_.bind(this), this.baseStep_ = e4.baseStep, this.value = e4.value, this.sel_ = E(0), this.viewProps = e4.viewProps, this.view = new gn(t4, { selection: this.sel_, value: this.value, viewProps: this.viewProps }), this.view.element.addEventListener("keydown", this.onKeyDown_), this.view.element.addEventListener("keyup", this.onKeyUp_), this.prevView_ = new wn(t4, { value: this.value, viewProps: this.viewProps }), this.prevView_.element.addEventListener("mousedown", ((t5) => {
            t5.stopImmediatePropagation(), t5.preventDefault(), this.prevView_.play();
          })), this.view.previewElement.appendChild(this.prevView_.element);
          const n3 = new pe(this.view.element);
          n3.emitter.on("down", this.onPointerDown_), n3.emitter.on("move", this.onPointerMove_), n3.emitter.on("up", this.onPointerUp_);
        }
        refresh() {
          this.view.refresh(), this.prevView_.refresh(), this.prevView_.play();
        }
        updateValue_(t4, e4, n3) {
          const r3 = this.sel_.rawValue, i3 = this.value.rawValue.toObject(), o2 = this.view.positionToValue(t4.x, t4.y), a3 = e4 ? En(r3, r3, o2.x, o2.y) : o2;
          i3[2 * r3] = a3.x, i3[2 * r3 + 1] = a3.y, this.value.setRawValue(new rn(...i3), n3);
        }
        onPointerDown_(t4) {
          const e4 = t4.data;
          if (!e4.point) return;
          const n3 = this.value.rawValue, r3 = this.view.valueToPosition(n3.x1, n3.y1), i3 = An(e4.point.x, e4.point.y, r3.x, r3.y), o2 = this.view.valueToPosition(n3.x2, n3.y2), a3 = An(e4.point.x, e4.point.y, o2.x, o2.y);
          this.sel_.rawValue = i3 <= a3 ? 0 : 1, this.updateValue_(e4.point, t4.shiftKey, { forceEmit: false, last: false });
        }
        onPointerMove_(t4) {
          const e4 = t4.data;
          e4.point && this.updateValue_(e4.point, t4.shiftKey, { forceEmit: false, last: false });
        }
        onPointerUp_(t4) {
          const e4 = t4.data;
          e4.point && this.updateValue_(e4.point, t4.shiftKey, { forceEmit: true, last: true });
        }
        onKeyDown_(t4) {
          fe(t4.key) && t4.preventDefault();
          const e4 = this.sel_.rawValue, n3 = this.value.rawValue.toObject();
          n3[2 * e4] += le(this.baseStep_, ce(t4)), n3[2 * e4 + 1] += le(this.baseStep_, ue(t4)), this.value.setRawValue(new rn(...n3), { forceEmit: false, last: false });
        }
        onKeyUp_(t4) {
          fe(t4.key) && t4.preventDefault();
          const e4 = le(this.baseStep_, ce(t4)), n3 = le(this.baseStep_, ue(t4));
          0 === e4 && 0 === n3 || this.value.setRawValue(this.value.rawValue, { forceEmit: true, last: true });
        }
      }
      class Sn {
        constructor(t4, e4) {
          this.value = e4.value, this.viewProps = e4.viewProps, this.view = new fn(t4, { viewProps: this.viewProps }), this.gc_ = new xn(t4, { baseStep: e4.axis.baseStep, value: this.value, viewProps: this.viewProps }), this.view.graphElement.appendChild(this.gc_.view.element);
          const n3 = Object.assign(Object.assign({}, e4.axis), { constraint: new dt({ max: 1, min: 0 }) }), r3 = Object.assign(Object.assign({}, e4.axis), { constraint: void 0 });
          this.tc_ = new ze(t4, { assembly: on, axes: [n3, r3, n3, r3], parser: Jt, value: this.value, viewProps: this.viewProps }), this.view.textElement.appendChild(this.tc_.view.element);
        }
        get allFocusableElements() {
          return [this.gc_.view.element, ...this.tc_.view.textViews.map(((t4) => t4.inputElement))];
        }
        refresh() {
          this.gc_.refresh();
        }
      }
      class Tn {
        constructor(t4, e4) {
          this.onButtonBlur_ = this.onButtonBlur_.bind(this), this.onButtonClick_ = this.onButtonClick_.bind(this), this.onPopupChildBlur_ = this.onPopupChildBlur_.bind(this), this.onPopupChildKeydown_ = this.onPopupChildKeydown_.bind(this), this.value = e4.value, this.viewProps = e4.viewProps, this.foldable_ = tt(e4.expanded), this.view = new cn(t4, { foldable: this.foldable_, pickerLayout: e4.pickerLayout, viewProps: this.viewProps }), this.view.buttonElement.addEventListener("blur", this.onButtonBlur_), this.view.buttonElement.addEventListener("click", this.onButtonClick_), this.tc_ = new yt(t4, { parser: ln, props: x.fromObject({ formatter: an }), value: this.value, viewProps: this.viewProps }), this.view.textElement.appendChild(this.tc_.view.element), this.popC_ = "popup" === e4.pickerLayout ? new mt(t4, { viewProps: this.viewProps }) : null;
          const n3 = new Sn(t4, { axis: e4.axis, value: this.value, viewProps: this.viewProps });
          n3.allFocusableElements.forEach(((t5) => {
            t5.addEventListener("blur", this.onPopupChildBlur_), t5.addEventListener("keydown", this.onPopupChildKeydown_);
          })), this.pickerC_ = n3, this.popC_ ? (this.view.element.appendChild(this.popC_.view.element), this.popC_.view.element.appendChild(this.pickerC_.view.element), h(this.popC_.shows, ((t5) => {
            t5 && n3.refresh();
          })), se({ primary: this.foldable_.value("expanded"), secondary: this.popC_.shows, forward: (t5) => t5.rawValue, backward: (t5, e5) => e5.rawValue })) : this.view.pickerElement && (this.view.pickerElement.appendChild(this.pickerC_.view.element), rt(this.foldable_, this.view.pickerElement));
        }
        onButtonBlur_(t4) {
          if (!this.popC_) return;
          const e4 = i2(t4.relatedTarget);
          e4 && this.popC_.view.element.contains(e4) || (this.popC_.shows.rawValue = false);
        }
        onButtonClick_() {
          this.foldable_.set("expanded", !this.foldable_.get("expanded")), this.foldable_.get("expanded") && this.pickerC_.allFocusableElements[0].focus();
        }
        onPopupChildBlur_(t4) {
          if (!this.popC_) return;
          const e4 = this.popC_.view.element, n3 = W(t4);
          n3 && e4.contains(n3) || n3 && n3 === this.view.buttonElement && !V(e4.ownerDocument) || (this.popC_.shows.rawValue = false);
        }
        onPopupChildKeydown_(t4) {
          this.popC_ && "Escape" === t4.key && (this.popC_.shows.rawValue = false);
        }
      }
      function Cn() {
        return new De({ assembly: on, components: [0, 1, 2, 3].map(((t4) => t4 % 2 == 0 ? new dt({ min: 0, max: 1 }) : void 0)) });
      }
      const In = { id: "cubic-bezier", type: "blade", css: '.tp-cbzgv,.tp-radv_b,.tp-rslv_k,.tp-cbzv_b{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-radv_b,.tp-rslv_k,.tp-cbzv_b{background-color:var(--btn-bg);border-radius:var(--elm-br);color:var(--btn-fg);cursor:pointer;display:block;font-weight:bold;height:var(--bld-us);line-height:var(--bld-us);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-radv_b:hover,.tp-rslv_k:hover,.tp-cbzv_b:hover{background-color:var(--btn-bg-h)}.tp-radv_b:focus,.tp-rslv_k:focus,.tp-cbzv_b:focus{background-color:var(--btn-bg-f)}.tp-radv_b:active,.tp-rslv_k:active,.tp-cbzv_b:active{background-color:var(--btn-bg-a)}.tp-radv_b:disabled,.tp-rslv_k:disabled,.tp-cbzv_b:disabled{opacity:.5}.tp-cbzgv{background-color:var(--in-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--bld-us);line-height:var(--bld-us);min-width:0;width:100%}.tp-cbzgv:hover{background-color:var(--in-bg-h)}.tp-cbzgv:focus{background-color:var(--in-bg-f)}.tp-cbzgv:active{background-color:var(--in-bg-a)}.tp-cbzgv:disabled{opacity:.5}.tp-btngridv{border-radius:var(--elm-br);display:grid;overflow:hidden;gap:2px}.tp-btngridv.tp-v-disabled{opacity:.5}.tp-btngridv .tp-btnv_b:disabled{opacity:1}.tp-btngridv .tp-btnv_b:disabled .tp-btnv_t{opacity:.5}.tp-btngridv .tp-btnv_b{border-radius:0}.tp-cbzv{position:relative}.tp-cbzv_h{display:flex}.tp-cbzv_b{margin-right:4px;position:relative;width:var(--bld-us)}.tp-cbzv_b svg{display:block;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}.tp-cbzv_b svg path{stroke:var(--bs-bg);stroke-width:2}.tp-cbzv_t{flex:1}.tp-cbzv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-cbzv.tp-cbzv-expanded .tp-cbzv_p{margin-top:var(--bld-s);opacity:1}.tp-cbzv.tp-cbzv-cpl .tp-cbzv_p{overflow:visible}.tp-cbzv .tp-popv{left:calc(-1*var(--cnt-h-p));position:absolute;right:calc(-1*var(--cnt-h-p));top:var(--bld-us)}.tp-cbzpv_t{margin-top:var(--bld-s)}.tp-cbzgv{height:auto;overflow:hidden;position:relative}.tp-cbzgv.tp-v-disabled{opacity:.5}.tp-cbzgv_p{left:16px;position:absolute;right:16px;top:0}.tp-cbzgv_g{cursor:pointer;display:block;height:calc(var(--bld-us)*5);width:100%}.tp-cbzgv_u{opacity:.1;stroke:var(--in-fg);stroke-dasharray:1}.tp-cbzgv_l{fill:rgba(0,0,0,0);stroke:var(--in-fg)}.tp-cbzgv_v{opacity:.5;stroke:var(--in-fg);stroke-dasharray:1}.tp-cbzgv_h{border:var(--in-fg) solid 1px;border-radius:50%;box-sizing:border-box;height:4px;margin-left:-2px;margin-top:-2px;pointer-events:none;position:absolute;width:4px}.tp-cbzgv:focus .tp-cbzgv_h-sel{background-color:var(--in-fg);border-width:0}.tp-cbzprvv{cursor:pointer;height:4px;padding:4px 0;position:relative}.tp-cbzprvv_g{display:block;height:100%;overflow:visible;width:100%}.tp-cbzprvv_t{opacity:.5;stroke:var(--mo-fg)}.tp-cbzprvv_m{background-color:var(--mo-fg);border-radius:50%;height:4px;margin-left:-2px;margin-top:-2px;opacity:0;position:absolute;top:50%;transition:opacity .2s ease-out;width:4px}.tp-cbzprvv_m.tp-cbzprvv_m-a{opacity:1}.tp-fpsv{position:relative}.tp-fpsv_l{bottom:4px;color:var(--mo-fg);line-height:1;right:4px;pointer-events:none;position:absolute}.tp-fpsv_u{margin-left:.2em;opacity:.7}.tp-rslv{cursor:pointer;padding-left:8px;padding-right:8px}.tp-rslv.tp-v-disabled{opacity:.5}.tp-rslv_t{height:calc(var(--bld-us));position:relative}.tp-rslv_t::before{background-color:var(--in-bg);border-radius:1px;content:"";height:2px;margin-top:-1px;position:absolute;top:50%;left:-4px;right:-4px}.tp-rslv_b{bottom:0;top:0;position:absolute}.tp-rslv_b::before{background-color:var(--in-fg);content:"";height:2px;margin-top:-1px;position:absolute;top:50%;left:0;right:0}.tp-rslv_k{height:calc(var(--bld-us) - 8px);margin-top:calc((var(--bld-us) - 8px)/-2);position:absolute;top:50%;width:8px}.tp-rslv_k.tp-rslv_k-min{margin-left:-8px}.tp-rslv_k.tp-rslv_k-max{margin-left:0}.tp-rslv.tp-rslv-zero .tp-rslv_k.tp-rslv_k-min{border-bottom-right-radius:0;border-top-right-radius:0}.tp-rslv.tp-rslv-zero .tp-rslv_k.tp-rslv_k-max{border-bottom-left-radius:0;border-top-left-radius:0}.tp-rsltxtv{display:flex}.tp-rsltxtv_s{flex:1}.tp-rsltxtv_t{flex:1;margin-left:4px}.tp-radv_l{display:block;position:relative}.tp-radv_i{left:0;opacity:0;position:absolute;top:0}.tp-radv_b{opacity:.5}.tp-radv_i:hover+.tp-radv_b{background-color:var(--btn-bg-h)}.tp-radv_i:focus+.tp-radv_b{background-color:var(--btn-bg-f)}.tp-radv_i:active+.tp-radv_b{background-color:var(--btn-bg-a)}.tp-radv_i:checked+.tp-radv_b{opacity:1}.tp-radv_t{bottom:0;color:inherit;left:0;overflow:hidden;position:absolute;right:0;text-align:center;text-overflow:ellipsis;top:0}.tp-radv_i:disabled+.tp-radv_b>.tp-radv_t{opacity:.5}.tp-radgridv{border-radius:var(--elm-br);display:grid;overflow:hidden;gap:2px}.tp-radgridv.tp-v-disabled{opacity:.5}.tp-radgridv .tp-radv_b{border-radius:0}', accept(t4) {
        const e4 = P, n3 = R(t4, { value: e4.required.array(e4.required.number), view: e4.required.constant("cubicbezier"), expanded: e4.optional.boolean, label: e4.optional.string, picker: e4.optional.custom(((t5) => "inline" === t5 || "popup" === t5 ? t5 : void 0)) });
        return n3 ? { params: n3 } : null;
      }, controller(t4) {
        var e4, n3;
        const r3 = E(new rn(...t4.params.value), { constraint: Cn(), equals: rn.equals }), i3 = new Tn(t4.document, { axis: { baseStep: 0.1, textProps: x.fromObject({ draggingScale: 0.01, formatter: ee(2) }) }, expanded: null !== (e4 = t4.params.expanded) && void 0 !== e4 && e4, pickerLayout: null !== (n3 = t4.params.picker) && void 0 !== n3 ? n3 : "popup", value: r3, viewProps: t4.viewProps });
        return new ot(t4.document, { blade: t4.blade, props: x.fromObject({ label: t4.params.label }), valueController: i3 });
      }, api: (t4) => t4.controller instanceof ot && t4.controller.valueController instanceof Tn ? new $e(t4.controller) : null };
      class kn extends e3 {
        begin() {
          this.controller_.valueController.begin();
        }
        end() {
          this.controller_.valueController.end();
        }
      }
      const Pn = 20;
      class Rn {
        constructor() {
          this.start_ = null, this.duration_ = 0, this.fps_ = null, this.frameCount_ = 0, this.timestamps_ = [];
        }
        get duration() {
          return this.duration_;
        }
        get fps() {
          return this.fps_;
        }
        begin(t4) {
          this.start_ = t4.getTime();
        }
        calculateFps_(t4) {
          if (0 === this.timestamps_.length) return null;
          const e4 = this.timestamps_[0];
          return 1e3 * (this.frameCount_ - e4.frameCount) / (t4 - e4.time);
        }
        compactTimestamps_() {
          if (this.timestamps_.length <= Pn) return;
          const t4 = this.timestamps_.length - Pn;
          this.timestamps_.splice(0, t4);
          const e4 = this.timestamps_[0].frameCount;
          this.timestamps_.forEach(((t5) => {
            t5.frameCount -= e4;
          })), this.frameCount_ -= e4;
        }
        end(t4) {
          if (null === this.start_) return;
          const e4 = t4.getTime();
          this.duration_ = e4 - this.start_, this.start_ = null, this.fps_ = this.calculateFps_(e4), this.timestamps_.push({ frameCount: this.frameCount_, time: e4 }), ++this.frameCount_, this.compactTimestamps_();
        }
      }
      const On = c("fps");
      class Mn {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(On()), e4.viewProps.bindClassModifiers(this.element), this.graphElement = t4.createElement("div"), this.graphElement.classList.add(On("g")), this.element.appendChild(this.graphElement);
          const n3 = t4.createElement("div");
          n3.classList.add(On("l")), this.element.appendChild(n3);
          const r3 = t4.createElement("span");
          r3.classList.add(On("v")), r3.textContent = "--", n3.appendChild(r3), this.valueElement = r3;
          const i3 = t4.createElement("span");
          i3.classList.add(On("u")), i3.textContent = "FPS", n3.appendChild(i3);
        }
      }
      class Ln {
        constructor(t4, e4) {
          this.stopwatch_ = new Rn(), this.onTick_ = this.onTick_.bind(this), this.ticker_ = e4.ticker, this.ticker_.emitter.on("tick", this.onTick_), this.value_ = e4.value, this.viewProps = e4.viewProps, this.view = new Mn(t4, { viewProps: this.viewProps }), this.graphC_ = new Ve(t4, { formatter: ee(0), lineCount: e4.lineCount, props: x.fromObject({ maxValue: e4.maxValue, minValue: e4.minValue }), value: this.value_, viewProps: this.viewProps }), this.view.graphElement.appendChild(this.graphC_.view.element), this.viewProps.handleDispose((() => {
            this.graphC_.viewProps.set("disposed", true), this.ticker_.dispose();
          }));
        }
        begin() {
          this.stopwatch_.begin(/* @__PURE__ */ new Date());
        }
        end() {
          this.stopwatch_.end(/* @__PURE__ */ new Date());
        }
        onTick_() {
          const t4 = this.stopwatch_.fps;
          if (null !== t4) {
            const e4 = this.value_.rawValue;
            this.value_.rawValue = ae(e4, t4), this.view.valueElement.textContent = t4.toFixed(0);
          }
        }
      }
      function Dn(t4, e4) {
        return 0 === e4 ? new at() : new st(t4, null != e4 ? e4 : qe.monitor.defaultInterval);
      }
      const Nn = { id: "fpsgraph", type: "blade", accept(t4) {
        const e4 = P, n3 = R(t4, { view: e4.required.constant("fpsgraph"), interval: e4.optional.number, label: e4.optional.string, lineCount: e4.optional.number, max: e4.optional.number, min: e4.optional.number });
        return n3 ? { params: n3 } : null;
      }, controller(t4) {
        var e4, n3, r3, i3;
        const o2 = null !== (e4 = t4.params.interval) && void 0 !== e4 ? e4 : 500;
        return new $(t4.document, { blade: t4.blade, props: x.fromObject({ label: t4.params.label }), valueController: new Ln(t4.document, { lineCount: null !== (n3 = t4.params.lineCount) && void 0 !== n3 ? n3 : 2, maxValue: null !== (r3 = t4.params.max) && void 0 !== r3 ? r3 : 90, minValue: null !== (i3 = t4.params.min) && void 0 !== i3 ? i3 : 0, ticker: Dn(t4.document, o2), value: ie(80), viewProps: t4.viewProps }) });
      }, api: (t4) => t4.controller instanceof $ && t4.controller.valueController instanceof Ln ? new kn(t4.controller) : null };
      class Bn {
        constructor(t4, e4) {
          this.min = t4, this.max = e4;
        }
        static isObject(t4) {
          if ("object" != typeof t4 || null === t4) return false;
          const e4 = t4.min, n3 = t4.max;
          return "number" == typeof e4 && "number" == typeof n3;
        }
        static equals(t4, e4) {
          return t4.min === e4.min && t4.max === e4.max;
        }
        get length() {
          return this.max - this.min;
        }
        toObject() {
          return { min: this.min, max: this.max };
        }
      }
      const jn = { fromComponents: (t4) => new Bn(t4[0], t4[1]), toComponents: (t4) => [t4.min, t4.max] };
      class zn {
        constructor(t4) {
          this.edge = t4;
        }
        constrain(t4) {
          var e4, n3, r3, i3, o2, a3, s3, l2;
          if (t4.min <= t4.max) return new Bn(null !== (n3 = null === (e4 = this.edge) || void 0 === e4 ? void 0 : e4.constrain(t4.min)) && void 0 !== n3 ? n3 : t4.min, null !== (i3 = null === (r3 = this.edge) || void 0 === r3 ? void 0 : r3.constrain(t4.max)) && void 0 !== i3 ? i3 : t4.max);
          const u2 = (t4.min + t4.max) / 2;
          return new Bn(null !== (a3 = null === (o2 = this.edge) || void 0 === o2 ? void 0 : o2.constrain(u2)) && void 0 !== a3 ? a3 : u2, null !== (l2 = null === (s3 = this.edge) || void 0 === s3 ? void 0 : s3.constrain(u2)) && void 0 !== l2 ? l2 : u2);
        }
      }
      const Fn = c("rsltxt");
      class Un {
        constructor(t4, e4) {
          this.sliderView_ = e4.sliderView, this.textView_ = e4.textView, this.element = t4.createElement("div"), this.element.classList.add(Fn());
          const n3 = t4.createElement("div");
          n3.classList.add(Fn("s")), n3.appendChild(this.sliderView_.element), this.element.appendChild(n3);
          const r3 = t4.createElement("div");
          r3.classList.add(Fn("t")), r3.appendChild(this.textView_.element), this.element.appendChild(r3);
        }
      }
      const qn = c("rsl");
      class Gn {
        constructor(t4, e4) {
          this.onSliderPropsChange_ = this.onSliderPropsChange_.bind(this), this.onValueChange_ = this.onValueChange_.bind(this), this.sliderProps_ = e4.sliderProps, this.sliderProps_.emitter.on("change", this.onSliderPropsChange_), this.element = t4.createElement("div"), this.element.classList.add(qn()), e4.viewProps.bindClassModifiers(this.element), this.value_ = e4.value, this.value_.emitter.on("change", this.onValueChange_);
          const n3 = t4.createElement("div");
          n3.classList.add(qn("t")), this.element.appendChild(n3), this.trackElement = n3;
          const r3 = t4.createElement("div");
          r3.classList.add(qn("b")), n3.appendChild(r3), this.barElement = r3;
          const i3 = ["min", "max"].map(((e5) => {
            const r4 = t4.createElement("div");
            return r4.classList.add(qn("k"), qn("k", e5)), n3.appendChild(r4), r4;
          }));
          this.knobElements = [i3[0], i3[1]], this.update_();
        }
        valueToX_(t4) {
          return 100 * ve(me(t4, this.sliderProps_.get("minValue"), this.sliderProps_.get("maxValue"), 0, 1), 0, 1);
        }
        update_() {
          const t4 = this.value_.rawValue;
          0 === t4.length ? this.element.classList.add(qn(void 0, "zero")) : this.element.classList.remove(qn(void 0, "zero"));
          const e4 = [this.valueToX_(t4.min), this.valueToX_(t4.max)];
          this.barElement.style.left = `${e4[0]}%`, this.barElement.style.right = 100 - e4[1] + "%", this.knobElements.forEach(((t5, n3) => {
            t5.style.left = `${e4[n3]}%`;
          }));
        }
        onSliderPropsChange_() {
          this.update_();
        }
        onValueChange_() {
          this.update_();
        }
      }
      class Hn {
        constructor(t4, e4) {
          this.grabbing_ = null, this.grabOffset_ = 0, this.onPointerDown_ = this.onPointerDown_.bind(this), this.onPointerMove_ = this.onPointerMove_.bind(this), this.onPointerUp_ = this.onPointerUp_.bind(this), this.sliderProps = e4.sliderProps, this.viewProps = e4.viewProps, this.value = e4.value, this.view = new Gn(t4, { sliderProps: this.sliderProps, value: this.value, viewProps: e4.viewProps });
          const n3 = new pe(this.view.trackElement);
          n3.emitter.on("down", this.onPointerDown_), n3.emitter.on("move", this.onPointerMove_), n3.emitter.on("up", this.onPointerUp_);
        }
        ofs_() {
          return "min" === this.grabbing_ ? this.view.knobElements[0].getBoundingClientRect().width / 2 : "max" === this.grabbing_ ? -this.view.knobElements[1].getBoundingClientRect().width / 2 : 0;
        }
        valueFromData_(t4) {
          return t4.point ? me((t4.point.x + this.ofs_()) / t4.bounds.width, 0, 1, this.sliderProps.get("minValue"), this.sliderProps.get("maxValue")) : null;
        }
        onPointerDown_(t4) {
          if (!t4.data.point) return;
          const e4 = t4.data.point.x / t4.data.bounds.width, n3 = this.value.rawValue, r3 = this.sliderProps.get("minValue"), i3 = this.sliderProps.get("maxValue"), o2 = me(n3.min, r3, i3, 0, 1), a3 = me(n3.max, r3, i3, 0, 1);
          Math.abs(a3 - e4) <= 0.025 ? this.grabbing_ = "max" : Math.abs(o2 - e4) <= 0.025 ? this.grabbing_ = "min" : e4 >= o2 && e4 <= a3 ? (this.grabbing_ = "length", this.grabOffset_ = me(e4 - o2, 0, 1, 0, i3 - r3)) : e4 < o2 ? (this.grabbing_ = "min", this.onPointerMove_(t4)) : e4 > a3 && (this.grabbing_ = "max", this.onPointerMove_(t4));
        }
        applyPointToValue_(t4, e4) {
          const n3 = this.valueFromData_(t4);
          if (null === n3) return;
          const r3 = this.sliderProps.get("minValue"), i3 = this.sliderProps.get("maxValue");
          if ("min" === this.grabbing_) this.value.setRawValue(new Bn(n3, this.value.rawValue.max), e4);
          else if ("max" === this.grabbing_) this.value.setRawValue(new Bn(this.value.rawValue.min, n3), e4);
          else if ("length" === this.grabbing_) {
            const t5 = this.value.rawValue.length;
            let o2 = n3 - this.grabOffset_, a3 = o2 + t5;
            o2 < r3 ? (o2 = r3, a3 = r3 + t5) : a3 > i3 && (o2 = i3 - t5, a3 = i3), this.value.setRawValue(new Bn(o2, a3), e4);
          }
        }
        onPointerMove_(t4) {
          this.applyPointToValue_(t4.data, { forceEmit: false, last: false });
        }
        onPointerUp_(t4) {
          this.applyPointToValue_(t4.data, { forceEmit: true, last: true }), this.grabbing_ = null;
        }
      }
      class Vn {
        constructor(t4, e4) {
          this.value = e4.value, this.viewProps = e4.viewProps, this.sc_ = new Hn(t4, e4);
          const n3 = { baseStep: e4.baseStep, constraint: e4.constraint, textProps: x.fromObject({ draggingScale: e4.draggingScale, formatter: e4.formatter }) };
          this.tc_ = new ze(t4, { assembly: jn, axes: [n3, n3], parser: e4.parser, value: this.value, viewProps: e4.viewProps }), this.view = new Un(t4, { sliderView: this.sc_.view, textView: this.tc_.view });
        }
        get textController() {
          return this.tc_;
        }
      }
      function Qn(t4) {
        return Bn.isObject(t4) ? new Bn(t4.min, t4.max) : new Bn(0, 0);
      }
      function Wn(t4, e4) {
        t4.writeProperty("max", e4.max), t4.writeProperty("min", e4.min);
      }
      function Yn(t4) {
        const e4 = [], n3 = Ue(t4);
        n3 && e4.push(n3);
        const r3 = Fe(t4);
        return r3 && e4.push(r3), new zn(new lt(e4));
      }
      const Kn = { id: "input-interval", type: "input", css: '.tp-cbzgv,.tp-radv_b,.tp-rslv_k,.tp-cbzv_b{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-radv_b,.tp-rslv_k,.tp-cbzv_b{background-color:var(--btn-bg);border-radius:var(--elm-br);color:var(--btn-fg);cursor:pointer;display:block;font-weight:bold;height:var(--bld-us);line-height:var(--bld-us);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-radv_b:hover,.tp-rslv_k:hover,.tp-cbzv_b:hover{background-color:var(--btn-bg-h)}.tp-radv_b:focus,.tp-rslv_k:focus,.tp-cbzv_b:focus{background-color:var(--btn-bg-f)}.tp-radv_b:active,.tp-rslv_k:active,.tp-cbzv_b:active{background-color:var(--btn-bg-a)}.tp-radv_b:disabled,.tp-rslv_k:disabled,.tp-cbzv_b:disabled{opacity:.5}.tp-cbzgv{background-color:var(--in-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--bld-us);line-height:var(--bld-us);min-width:0;width:100%}.tp-cbzgv:hover{background-color:var(--in-bg-h)}.tp-cbzgv:focus{background-color:var(--in-bg-f)}.tp-cbzgv:active{background-color:var(--in-bg-a)}.tp-cbzgv:disabled{opacity:.5}.tp-btngridv{border-radius:var(--elm-br);display:grid;overflow:hidden;gap:2px}.tp-btngridv.tp-v-disabled{opacity:.5}.tp-btngridv .tp-btnv_b:disabled{opacity:1}.tp-btngridv .tp-btnv_b:disabled .tp-btnv_t{opacity:.5}.tp-btngridv .tp-btnv_b{border-radius:0}.tp-cbzv{position:relative}.tp-cbzv_h{display:flex}.tp-cbzv_b{margin-right:4px;position:relative;width:var(--bld-us)}.tp-cbzv_b svg{display:block;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}.tp-cbzv_b svg path{stroke:var(--bs-bg);stroke-width:2}.tp-cbzv_t{flex:1}.tp-cbzv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-cbzv.tp-cbzv-expanded .tp-cbzv_p{margin-top:var(--bld-s);opacity:1}.tp-cbzv.tp-cbzv-cpl .tp-cbzv_p{overflow:visible}.tp-cbzv .tp-popv{left:calc(-1*var(--cnt-h-p));position:absolute;right:calc(-1*var(--cnt-h-p));top:var(--bld-us)}.tp-cbzpv_t{margin-top:var(--bld-s)}.tp-cbzgv{height:auto;overflow:hidden;position:relative}.tp-cbzgv.tp-v-disabled{opacity:.5}.tp-cbzgv_p{left:16px;position:absolute;right:16px;top:0}.tp-cbzgv_g{cursor:pointer;display:block;height:calc(var(--bld-us)*5);width:100%}.tp-cbzgv_u{opacity:.1;stroke:var(--in-fg);stroke-dasharray:1}.tp-cbzgv_l{fill:rgba(0,0,0,0);stroke:var(--in-fg)}.tp-cbzgv_v{opacity:.5;stroke:var(--in-fg);stroke-dasharray:1}.tp-cbzgv_h{border:var(--in-fg) solid 1px;border-radius:50%;box-sizing:border-box;height:4px;margin-left:-2px;margin-top:-2px;pointer-events:none;position:absolute;width:4px}.tp-cbzgv:focus .tp-cbzgv_h-sel{background-color:var(--in-fg);border-width:0}.tp-cbzprvv{cursor:pointer;height:4px;padding:4px 0;position:relative}.tp-cbzprvv_g{display:block;height:100%;overflow:visible;width:100%}.tp-cbzprvv_t{opacity:.5;stroke:var(--mo-fg)}.tp-cbzprvv_m{background-color:var(--mo-fg);border-radius:50%;height:4px;margin-left:-2px;margin-top:-2px;opacity:0;position:absolute;top:50%;transition:opacity .2s ease-out;width:4px}.tp-cbzprvv_m.tp-cbzprvv_m-a{opacity:1}.tp-fpsv{position:relative}.tp-fpsv_l{bottom:4px;color:var(--mo-fg);line-height:1;right:4px;pointer-events:none;position:absolute}.tp-fpsv_u{margin-left:.2em;opacity:.7}.tp-rslv{cursor:pointer;padding-left:8px;padding-right:8px}.tp-rslv.tp-v-disabled{opacity:.5}.tp-rslv_t{height:calc(var(--bld-us));position:relative}.tp-rslv_t::before{background-color:var(--in-bg);border-radius:1px;content:"";height:2px;margin-top:-1px;position:absolute;top:50%;left:-4px;right:-4px}.tp-rslv_b{bottom:0;top:0;position:absolute}.tp-rslv_b::before{background-color:var(--in-fg);content:"";height:2px;margin-top:-1px;position:absolute;top:50%;left:0;right:0}.tp-rslv_k{height:calc(var(--bld-us) - 8px);margin-top:calc((var(--bld-us) - 8px)/-2);position:absolute;top:50%;width:8px}.tp-rslv_k.tp-rslv_k-min{margin-left:-8px}.tp-rslv_k.tp-rslv_k-max{margin-left:0}.tp-rslv.tp-rslv-zero .tp-rslv_k.tp-rslv_k-min{border-bottom-right-radius:0;border-top-right-radius:0}.tp-rslv.tp-rslv-zero .tp-rslv_k.tp-rslv_k-max{border-bottom-left-radius:0;border-top-left-radius:0}.tp-rsltxtv{display:flex}.tp-rsltxtv_s{flex:1}.tp-rsltxtv_t{flex:1;margin-left:4px}.tp-radv_l{display:block;position:relative}.tp-radv_i{left:0;opacity:0;position:absolute;top:0}.tp-radv_b{opacity:.5}.tp-radv_i:hover+.tp-radv_b{background-color:var(--btn-bg-h)}.tp-radv_i:focus+.tp-radv_b{background-color:var(--btn-bg-f)}.tp-radv_i:active+.tp-radv_b{background-color:var(--btn-bg-a)}.tp-radv_i:checked+.tp-radv_b{opacity:1}.tp-radv_t{bottom:0;color:inherit;left:0;overflow:hidden;position:absolute;right:0;text-align:center;text-overflow:ellipsis;top:0}.tp-radv_i:disabled+.tp-radv_b>.tp-radv_t{opacity:.5}.tp-radgridv{border-radius:var(--elm-br);display:grid;overflow:hidden;gap:2px}.tp-radgridv.tp-v-disabled{opacity:.5}.tp-radgridv .tp-radv_b{border-radius:0}', accept: (t4, e4) => {
        if (!Bn.isObject(t4)) return null;
        const n3 = P, r3 = R(e4, { format: n3.optional.function, max: n3.optional.number, min: n3.optional.number, step: n3.optional.number });
        return r3 ? { initialValue: new Bn(t4.min, t4.max), params: r3 } : null;
      }, binding: { reader: (t4) => Qn, constraint: (t4) => Yn(t4.params), equals: Bn.equals, writer: (t4) => Wn }, controller(t4) {
        var e4;
        const n3 = t4.value, r3 = t4.constraint;
        if (!(r3 instanceof zn)) throw s2.shouldNeverHappen();
        const i3 = (n3.rawValue.min + n3.rawValue.max) / 2, o2 = null !== (e4 = t4.params.format) && void 0 !== e4 ? e4 : ee(Ee(r3.edge, i3)), a3 = r3.edge && ut(r3.edge, ct);
        if (a3) return new Vn(t4.document, { baseStep: xe(r3.edge), constraint: r3.edge, draggingScale: Se(r3.edge, i3), formatter: o2, parser: Jt, sliderProps: new x({ maxValue: a3.values.value("max"), minValue: a3.values.value("min") }), value: n3, viewProps: t4.viewProps });
        const l2 = { baseStep: xe(r3.edge), constraint: r3.edge, textProps: x.fromObject({ draggingScale: i3, formatter: o2 }) };
        return new ze(t4.document, { assembly: jn, axes: [l2, l2], parser: Jt, value: n3, viewProps: t4.viewProps });
      } };
      class Xn {
        constructor(t4) {
          this.controller_ = t4;
        }
        get disabled() {
          return this.controller_.viewProps.get("disabled");
        }
        set disabled(t4) {
          this.controller_.viewProps.set("disabled", t4);
        }
        get title() {
          var t4;
          return null !== (t4 = this.controller_.props.get("title")) && void 0 !== t4 ? t4 : "";
        }
        set title(t4) {
          this.controller_.props.set("title", t4);
        }
      }
      class $n extends r2 {
        constructor(t4, e4, n3, r3, i3) {
          super(t4, r3, i3), this.cell = e4, this.index = n3;
        }
      }
      class Zn extends e3 {
        constructor(t4) {
          super(t4), this.cellToApiMap_ = /* @__PURE__ */ new Map(), this.controller_.valueController.cellControllers.forEach(((t5) => {
            const e4 = new Xn(t5);
            this.cellToApiMap_.set(t5, e4);
          }));
        }
        get value() {
          return this.controller_.value;
        }
        cell(t4, e4) {
          const n3 = this.controller_.valueController, r3 = n3.cellControllers[e4 * n3.size[0] + t4];
          return this.cellToApiMap_.get(r3);
        }
        on(t4, e4) {
          const n3 = e4.bind(this);
          this.controller_.value.emitter.on(t4, ((t5) => {
            const e5 = this.controller_.valueController, r3 = e5.findCellByValue(t5.rawValue);
            if (!r3) return;
            const i3 = this.cellToApiMap_.get(r3);
            if (!i3) return;
            const o2 = e5.cellControllers.indexOf(r3);
            n3(new $n(this, i3, [o2 % e5.size[0], Math.floor(o2 / e5.size[0])], t5.rawValue, void 0));
          }));
        }
      }
      const Jn = c("rad");
      class tr {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(Jn()), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("label");
          n3.classList.add(Jn("l")), this.element.appendChild(n3);
          const r3 = t4.createElement("input");
          r3.classList.add(Jn("i")), r3.name = e4.name, r3.type = "radio", e4.viewProps.bindDisabled(r3), n3.appendChild(r3), this.inputElement = r3;
          const i3 = t4.createElement("div");
          i3.classList.add(Jn("b")), n3.appendChild(i3);
          const o2 = t4.createElement("div");
          o2.classList.add(Jn("t")), i3.appendChild(o2), p(e4.props, "title", ((t5) => {
            o2.textContent = t5;
          }));
        }
      }
      class er {
        constructor(t4, e4) {
          this.props = e4.props, this.viewProps = e4.viewProps, this.view = new tr(t4, { name: e4.name, props: this.props, viewProps: this.viewProps });
        }
      }
      class nr {
        constructor(t4, e4) {
          this.cellCs_ = [], this.cellValues_ = [], this.onCellInputChange_ = this.onCellInputChange_.bind(this), this.size = e4.size;
          const [n3, r3] = this.size;
          for (let i3 = 0; i3 < r3; i3++) for (let r4 = 0; r4 < n3; r4++) {
            const n4 = new er(t4, { name: e4.groupName, props: x.fromObject(Object.assign({}, e4.cellConfig(r4, i3))), viewProps: B.create() });
            this.cellCs_.push(n4), this.cellValues_.push(e4.cellConfig(r4, i3).value);
          }
          this.value = e4.value, h(this.value, ((t5) => {
            const e5 = this.findCellByValue(t5);
            e5 && (e5.view.inputElement.checked = true);
          })), this.viewProps = B.create(), this.view = new it(t4, { viewProps: this.viewProps, viewName: "radgrid" }), this.view.element.style.gridTemplateColumns = `repeat(${n3}, 1fr)`, this.cellCs_.forEach(((t5) => {
            t5.view.inputElement.addEventListener("change", this.onCellInputChange_), this.view.element.appendChild(t5.view.element);
          }));
        }
        get cellControllers() {
          return this.cellCs_;
        }
        findCellByValue(t4) {
          const e4 = this.cellValues_.findIndex(((e5) => e5 === t4));
          return e4 < 0 ? null : this.cellCs_[e4];
        }
        onCellInputChange_(t4) {
          const e4 = t4.currentTarget, n3 = this.cellCs_.findIndex(((t5) => t5.view.inputElement === e4));
          n3 < 0 || (this.value.rawValue = this.cellValues_[n3]);
        }
      }
      const rr = { id: "radiogrid", type: "blade", accept(t4) {
        const e4 = P, n3 = R(t4, { cells: e4.required.function, groupName: e4.required.string, size: e4.required.array(e4.required.number), value: e4.required.raw, view: e4.required.constant("radiogrid"), label: e4.optional.string });
        return n3 ? { params: n3 } : null;
      }, controller: (t4) => new ot(t4.document, { blade: t4.blade, props: x.fromObject({ label: t4.params.label }), valueController: new nr(t4.document, { groupName: t4.params.groupName, cellConfig: t4.params.cells, size: t4.params.size, value: E(t4.params.value) }) }), api: (t4) => t4.controller instanceof ot && t4.controller.valueController instanceof nr ? new Zn(t4.controller) : null };
      function ir(t4) {
        return { id: "input-radiogrid", type: "input", accept(e4, n3) {
          if (!t4.isType(e4)) return null;
          const r3 = P, i3 = R(n3, { cells: r3.required.function, groupName: r3.required.string, size: r3.required.array(r3.required.number), view: r3.required.constant("radiogrid") });
          return i3 ? { initialValue: e4, params: i3 } : null;
        }, binding: t4.binding, controller: (t5) => new nr(t5.document, { cellConfig: t5.params.cells, groupName: t5.params.groupName, size: t5.params.size, value: t5.value }) };
      }
      const or = ir({ isType: (t4) => "number" == typeof t4, binding: { reader: (t4) => te, writer: (t4) => we } }), ar = ir({ isType: (t4) => "string" == typeof t4, binding: { reader: (t4) => ne, writer: (t4) => we } }), sr = ir({ isType: (t4) => "boolean" == typeof t4, binding: { reader: (t4) => bt, writer: (t4) => we } }), lr = [Xe, In, Nn, Kn, rr, sr, or, ar];
      t3.ButtonCellApi = Qe, t3.ButtonGridApi = Ye, t3.ButtonGridController = Ke, t3.CubicBezier = rn, t3.CubicBezierApi = $e, t3.CubicBezierAssembly = on, t3.CubicBezierController = Tn, t3.CubicBezierGraphController = xn, t3.CubicBezierGraphView = gn, t3.CubicBezierPickerController = Sn, t3.CubicBezierPickerView = fn, t3.CubicBezierPreviewView = wn, t3.CubicBezierView = cn, t3.FpsGraphBladeApi = kn, t3.FpsGraphController = Ln, t3.FpsView = Mn, t3.Fpswatch = Rn, t3.Interval = Bn, t3.IntervalAssembly = jn, t3.IntervalConstraint = zn, t3.RadioCellApi = Xn, t3.RadioController = er, t3.RadioGridApi = Zn, t3.RadioGridController = nr, t3.RadioView = tr, t3.RangeSliderController = Hn, t3.RangeSliderTextController = Vn, t3.RangeSliderTextView = Un, t3.RangeSliderView = Gn, t3.TpRadioGridChangeEvent = $n, t3.plugins = lr, Object.defineProperty(t3, "__esModule", { value: true });
    })(e2);
  },
  8712: function(t2, e2) {
    !(function(t3) {
      "use strict";
      function e3(t4) {
        return t4;
      }
      class n2 {
        constructor() {
          this.observers_ = {};
        }
        on(t4, e4) {
          let n3 = this.observers_[t4];
          return n3 || (n3 = this.observers_[t4] = []), n3.push({ handler: e4 }), this;
        }
        off(t4, e4) {
          const n3 = this.observers_[t4];
          return n3 && (this.observers_[t4] = n3.filter(((t5) => t5.handler !== e4))), this;
        }
        emit(t4, e4) {
          const n3 = this.observers_[t4];
          n3 && n3.forEach(((t5) => {
            t5.handler(e4);
          }));
        }
      }
      const r2 = "tp";
      function i2(t4) {
        return (e4, n3) => [r2, "-", t4, "v", e4 ? `_${e4}` : "", n3 ? `-${n3}` : ""].join("");
      }
      function o(t4, n3) {
        return e3(Object.keys(n3).reduce(((e4, r3) => {
          if (void 0 === e4) return;
          const i3 = (0, n3[r3])(t4[r3]);
          return i3.succeeded ? Object.assign(Object.assign({}, e4), { [r3]: i3.value }) : void 0;
        }), {}));
      }
      function a2(t4, e4) {
        return t4.reduce(((t5, n3) => {
          if (void 0 === t5) return;
          const r3 = e4(n3);
          return r3.succeeded && void 0 !== r3.value ? [...t5, r3.value] : void 0;
        }), []);
      }
      function s2(t4) {
        return null !== t4 && "object" == typeof t4;
      }
      function l(t4) {
        return (e4) => (n3) => {
          if (!e4 && void 0 === n3) return { succeeded: false, value: void 0 };
          if (e4 && void 0 === n3) return { succeeded: true, value: void 0 };
          const r3 = t4(n3);
          return void 0 !== r3 ? { succeeded: true, value: r3 } : { succeeded: false, value: void 0 };
        };
      }
      function u(t4) {
        return { custom: (e4) => l(e4)(t4), boolean: l(((t5) => "boolean" == typeof t5 ? t5 : void 0))(t4), number: l(((t5) => "number" == typeof t5 ? t5 : void 0))(t4), string: l(((t5) => "string" == typeof t5 ? t5 : void 0))(t4), function: l(((t5) => "function" == typeof t5 ? t5 : void 0))(t4), constant: (e4) => l(((t5) => t5 === e4 ? e4 : void 0))(t4), raw: l(((t5) => t5))(t4), object: (e4) => l(((t5) => {
          if (s2(t5)) return o(t5, e4);
        }))(t4), array: (e4) => l(((t5) => {
          if (Array.isArray(t5)) return a2(t5, e4);
        }))(t4) };
      }
      const c = { optional: u(true), required: u(false) };
      function d(t4, e4) {
        const n3 = c.required.object(e4)(t4);
        return n3.succeeded ? n3.value : void 0;
      }
      class f {
        constructor(t4) {
          this.constraints = t4;
        }
        constrain(t4) {
          return this.constraints.reduce(((t5, e4) => e4.constrain(t5)), t4);
        }
      }
      function h(t4) {
        return (e4) => e4.toFixed(Math.max(Math.min(t4, 20), 0));
      }
      function p(t4, e4) {
        var n3, r3;
        const i3 = e4.ownerDocument.defaultView, o2 = e4.getBoundingClientRect();
        return { x: t4.pageX - ((null !== (n3 = i3 && i3.scrollX) && void 0 !== n3 ? n3 : 0) + o2.left), y: t4.pageY - ((null !== (r3 = i3 && i3.scrollY) && void 0 !== r3 ? r3 : 0) + o2.top) };
      }
      h(0);
      class m {
        constructor(t4) {
          this.lastTouch_ = null, this.onDocumentMouseMove_ = this.onDocumentMouseMove_.bind(this), this.onDocumentMouseUp_ = this.onDocumentMouseUp_.bind(this), this.onMouseDown_ = this.onMouseDown_.bind(this), this.onTouchEnd_ = this.onTouchEnd_.bind(this), this.onTouchMove_ = this.onTouchMove_.bind(this), this.onTouchStart_ = this.onTouchStart_.bind(this), this.elem_ = t4, this.emitter = new n2(), t4.addEventListener("touchstart", this.onTouchStart_, { passive: false }), t4.addEventListener("touchmove", this.onTouchMove_, { passive: true }), t4.addEventListener("touchend", this.onTouchEnd_), t4.addEventListener("mousedown", this.onMouseDown_);
        }
        computePosition_(t4) {
          const e4 = this.elem_.getBoundingClientRect();
          return { bounds: { width: e4.width, height: e4.height }, point: t4 ? { x: t4.x, y: t4.y } : null };
        }
        onMouseDown_(t4) {
          var e4;
          t4.preventDefault(), null === (e4 = t4.currentTarget) || void 0 === e4 || e4.focus();
          const n3 = this.elem_.ownerDocument;
          n3.addEventListener("mousemove", this.onDocumentMouseMove_), n3.addEventListener("mouseup", this.onDocumentMouseUp_), this.emitter.emit("down", { altKey: t4.altKey, data: this.computePosition_(p(t4, this.elem_)), sender: this, shiftKey: t4.shiftKey });
        }
        onDocumentMouseMove_(t4) {
          this.emitter.emit("move", { altKey: t4.altKey, data: this.computePosition_(p(t4, this.elem_)), sender: this, shiftKey: t4.shiftKey });
        }
        onDocumentMouseUp_(t4) {
          const e4 = this.elem_.ownerDocument;
          e4.removeEventListener("mousemove", this.onDocumentMouseMove_), e4.removeEventListener("mouseup", this.onDocumentMouseUp_), this.emitter.emit("up", { altKey: t4.altKey, data: this.computePosition_(p(t4, this.elem_)), sender: this, shiftKey: t4.shiftKey });
        }
        onTouchStart_(t4) {
          t4.preventDefault();
          const e4 = t4.targetTouches.item(0), n3 = this.elem_.getBoundingClientRect();
          this.emitter.emit("down", { altKey: t4.altKey, data: this.computePosition_(e4 ? { x: e4.clientX - n3.left, y: e4.clientY - n3.top } : void 0), sender: this, shiftKey: t4.shiftKey }), this.lastTouch_ = e4;
        }
        onTouchMove_(t4) {
          const e4 = t4.targetTouches.item(0), n3 = this.elem_.getBoundingClientRect();
          this.emitter.emit("move", { altKey: t4.altKey, data: this.computePosition_(e4 ? { x: e4.clientX - n3.left, y: e4.clientY - n3.top } : void 0), sender: this, shiftKey: t4.shiftKey }), this.lastTouch_ = e4;
        }
        onTouchEnd_(t4) {
          var e4;
          const n3 = null !== (e4 = t4.targetTouches.item(0)) && void 0 !== e4 ? e4 : this.lastTouch_, r3 = this.elem_.getBoundingClientRect();
          this.emitter.emit("up", { altKey: t4.altKey, data: this.computePosition_(n3 ? { x: n3.clientX - r3.left, y: n3.clientY - r3.top } : void 0), sender: this, shiftKey: t4.shiftKey });
        }
      }
      function g(t4) {
        return [t4[0], t4[1], t4[2]];
      }
      function v(t4, e4) {
        const n3 = h("float" === e4 ? 2 : 0);
        return `rgb(${g(t4.getComponents("rgb", e4)).map(((t5) => n3(t5))).join(", ")})`;
      }
      function y(t4) {
        return (e4) => v(e4, t4);
      }
      function b(t4, e4) {
        const n3 = h(2), r3 = h("float" === e4 ? 2 : 0);
        return `rgba(${t4.getComponents("rgb", e4).map(((t5, e5) => (3 === e5 ? n3 : r3)(t5))).join(", ")})`;
      }
      function _(t4) {
        return (e4) => b(e4, t4);
      }
      function w(t4, e4) {
        const n3 = h("float" === e4 ? 2 : 0), r3 = ["r", "g", "b"];
        return `{${g(t4.getComponents("rgb", e4)).map(((t5, e5) => `${r3[e5]}: ${n3(t5)}`)).join(", ")}}`;
      }
      function A(t4) {
        return (e4) => w(e4, t4);
      }
      function E(t4, e4) {
        const n3 = h(2), r3 = h("float" === e4 ? 2 : 0), i3 = ["r", "g", "b", "a"];
        return `{${t4.getComponents("rgb", e4).map(((t5, e5) => {
          const o2 = 3 === e5 ? n3 : r3;
          return `${i3[e5]}: ${o2(t5)}`;
        })).join(", ")}}`;
      }
      function x(t4) {
        return (e4) => E(e4, t4);
      }
      ["int", "float"].reduce(((t4, e4) => [...t4, { format: { alpha: false, mode: "rgb", notation: "func", type: e4 }, stringifier: y(e4) }, { format: { alpha: true, mode: "rgb", notation: "func", type: e4 }, stringifier: _(e4) }, { format: { alpha: false, mode: "rgb", notation: "object", type: e4 }, stringifier: A(e4) }, { format: { alpha: true, mode: "rgb", notation: "object", type: e4 }, stringifier: x(e4) }]), []);
      const S = i2("ctn"), T = i2("btn");
      class C {
        constructor(t4, e4) {
          this.onDrop_ = this.onDrop_.bind(this), this.element = t4.createElement("div"), this.container = t4.createElement("div"), this.container.style.height = `calc(var(--bld-us) * ${e4.lineCount})`, this.container.classList.add(S()), this.element.appendChild(this.container), this.fileIconEl_ = t4.createElement("div"), this.fileIconEl_.classList.add(S("icon")), this.container.appendChild(this.fileIconEl_), this.textEl_ = t4.createElement("span"), this.textEl_.classList.add(S("text")), this.button = t4.createElement("button"), this.button.classList.add(T("b")), this.button.innerHTML = "Delete", this.button.style.display = "none", this.element.appendChild(this.button), this.element.addEventListener("drop", this.onDrop_), this.element.addEventListener("dragover", this.onDragOver_), this.value_ = e4.value, this.value_.emitter.on("change", this.onValueChange_.bind(this)), e4.viewProps.bindClassModifiers(this.element), e4.viewProps.handleDispose((() => {
            console.log("TODO: dispose view");
          }));
        }
        onDragOver_(t4) {
          t4.preventDefault();
        }
        onDrop_(t4) {
          if (t4 instanceof DragEvent && (t4.preventDefault(), t4.dataTransfer && t4.dataTransfer.files)) {
            const e4 = t4.dataTransfer.files;
            if (1 == e4.length) {
              const t5 = e4.item(0);
              this.value_.setRawValue(t5);
            }
          }
        }
        onValueChange_() {
          const t4 = this.value_.rawValue;
          t4 ? (this.textEl_.textContent = t4.name, this.container.appendChild(this.textEl_), this.container.contains(this.fileIconEl_) && this.container.removeChild(this.fileIconEl_), this.button.style.display = "block", this.container.style.border = "unset") : (this.textEl_.textContent = "", this.container.appendChild(this.fileIconEl_), this.container.removeChild(this.textEl_), this.button.style.display = "none", this.container.style.border = "1px dashed #717070");
        }
      }
      class I {
        constructor(t4, e4) {
          this.onContainerClick_ = this.onContainerClick_.bind(this), this.onButtonClick_ = this.onButtonClick_.bind(this), this.value = e4.value, this.filetypes = e4.filetypes, this.viewProps = e4.viewProps, this.viewProps.handleDispose((() => {
          })), this.view = new C(t4, { value: this.value, viewProps: this.viewProps, lineCount: e4.lineCount }), new m(this.view.container).emitter.on("down", this.onContainerClick_), new m(this.view.button).emitter.on("down", this.onButtonClick_);
        }
        onContainerClick_(t4) {
          const e4 = this.filetypes, n3 = document.createElement("input");
          n3.setAttribute("type", "file"), n3.style.opacity = "0", n3.style.position = "fixed", n3.style.pointerEvents = "none", document.body.appendChild(n3), n3.addEventListener("input", ((t5) => {
            var r3;
            if (n3.files && n3.files.length > 0) {
              const t6 = n3.files[0], i3 = "." + (null === (r3 = t6.name.split(".").pop()) || void 0 === r3 ? void 0 : r3.toLowerCase());
              if (e4 && e4.length > 0 && !e4.includes(i3) && i3) return;
              this.value.setRawValue(t6);
            }
          }), { once: true }), n3.click(), document.body.removeChild(n3);
        }
        onButtonClick_(t4) {
          this.value.rawValue && this.value.setRawValue(null);
        }
      }
      const k = [{ id: "file-input", type: "input", css: '.tp-ctnv{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-ctnv{background-color:var(--in-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--bld-us);line-height:var(--bld-us);min-width:0;width:100%}.tp-ctnv:hover{background-color:var(--in-bg-h)}.tp-ctnv:focus{background-color:var(--in-bg-f)}.tp-ctnv:active{background-color:var(--in-bg-a)}.tp-ctnv:disabled{opacity:.5}.tp-ctnv{cursor:pointer;display:flex;justify-content:center;align-items:center;overflow:hidden;position:relative;border:1px dashed #717070;border-radius:5px}.tp-ctnv.tp-v-disabled{opacity:.5}.tp-ctnv_text{color:var(--in-fg);bottom:2px;display:inline-block;font-size:.9em;height:-moz-max-content;height:max-content;line-height:.9;margin:.2rem;max-height:100%;max-width:100%;opacity:.5;position:absolute;right:2px;text-align:right;white-space:normal;width:-moz-max-content;width:max-content;word-wrap:break-word}.tp-ctnv_frac{background-color:var(--in-fg);border-radius:1px;height:2px;left:50%;margin-top:-1px;position:absolute;top:50%}.tp-ctnv_icon{box-sizing:border-box;position:relative;display:block;transform:scale(var(--ggs, 1));width:16px;height:6px;border:2px solid;border-top:0;border-bottom-left-radius:2px;border-bottom-right-radius:2px;margin-top:8px;opacity:.5}.tp-ctnv_icon::after{content:"";display:block;box-sizing:border-box;position:absolute;width:8px;height:8px;border-left:2px solid;border-top:2px solid;transform:rotate(45deg);left:2px;bottom:4px}.tp-ctnv_icon::before{content:"";display:block;box-sizing:border-box;position:absolute;border-radius:3px;width:2px;height:10px;background:currentColor;left:5px;bottom:3px}.tp-btnv_b{margin-top:10px}', accept(t4, e4) {
        if ("string" != typeof t4) return null;
        const n3 = c, r3 = d(e4, { view: n3.required.constant("file-input"), lineCount: n3.optional.number, filetypes: n3.optional.array(n3.required.string) });
        return r3 ? { initialValue: t4, params: r3 } : null;
      }, binding: { reader: (t4) => (t5) => t5 instanceof File ? t5 : null, constraint: (t4) => new f([]), writer: (t4) => (t5, e4) => {
        t5.write(e4);
      } }, controller(t4) {
        var e4;
        const n3 = 3;
        return new I(t4.document, { value: t4.value, viewProps: t4.viewProps, lineCount: null !== (e4 = t4.params.lineCount) && void 0 !== e4 ? e4 : n3, filetypes: t4.params.filetypes });
      } }];
      t3.plugins = k, Object.defineProperty(t3, "__esModule", { value: true });
    })(e2);
  },
  4100: function(t2, e2) {
    !(function(t3) {
      "use strict";
      class e3 {
        constructor(t4) {
          const [e4, n3] = t4.split("-"), r3 = e4.split(".");
          this.major = parseInt(r3[0], 10), this.minor = parseInt(r3[1], 10), this.patch = parseInt(r3[2], 10), this.prerelease = null != n3 ? n3 : null;
        }
        toString() {
          const t4 = [this.major, this.minor, this.patch].join(".");
          return null !== this.prerelease ? [t4, this.prerelease].join("-") : t4;
        }
      }
      class n2 {
        constructor(t4) {
          this.controller_ = t4;
        }
        get element() {
          return this.controller_.view.element;
        }
        get disabled() {
          return this.controller_.viewProps.get("disabled");
        }
        set disabled(t4) {
          this.controller_.viewProps.set("disabled", t4);
        }
        get hidden() {
          return this.controller_.viewProps.get("hidden");
        }
        set hidden(t4) {
          this.controller_.viewProps.set("hidden", t4);
        }
        dispose() {
          this.controller_.viewProps.set("disposed", true);
        }
      }
      class r2 {
        constructor(t4) {
          this.target = t4;
        }
      }
      class i2 extends r2 {
        constructor(t4, e4, n3, r3) {
          super(t4), this.value = e4, this.presetKey = n3, this.last = null == r3 || r3;
        }
      }
      class o extends r2 {
        constructor(t4, e4, n3) {
          super(t4), this.value = e4, this.presetKey = n3;
        }
      }
      class a2 extends r2 {
        constructor(t4, e4) {
          super(t4), this.expanded = e4;
        }
      }
      class s2 extends r2 {
        constructor(t4, e4) {
          super(t4), this.index = e4;
        }
      }
      function l(t4) {
        return t4;
      }
      function u(t4) {
        return null == t4;
      }
      function c(t4, e4) {
        if (t4.length !== e4.length) return false;
        for (let n3 = 0; n3 < t4.length; n3++) if (t4[n3] !== e4[n3]) return false;
        return true;
      }
      function d(t4, e4) {
        let n3 = t4;
        do {
          const t5 = Object.getOwnPropertyDescriptor(n3, e4);
          if (t5 && (void 0 !== t5.set || true === t5.writable)) return true;
          n3 = Object.getPrototypeOf(n3);
        } while (null !== n3);
        return false;
      }
      const f = { alreadydisposed: () => "View has been already disposed", invalidparams: (t4) => `Invalid parameters for '${t4.name}'`, nomatchingcontroller: (t4) => `No matching controller for '${t4.key}'`, nomatchingview: (t4) => `No matching view for '${JSON.stringify(t4.params)}'`, notbindable: () => "Value is not bindable", propertynotfound: (t4) => `Property '${t4.name}' not found`, shouldneverhappen: () => "This error should never happen" };
      class h {
        static alreadyDisposed() {
          return new h({ type: "alreadydisposed" });
        }
        static notBindable() {
          return new h({ type: "notbindable" });
        }
        static propertyNotFound(t4) {
          return new h({ type: "propertynotfound", context: { name: t4 } });
        }
        static shouldNeverHappen() {
          return new h({ type: "shouldneverhappen" });
        }
        constructor(t4) {
          var e4;
          this.message = null !== (e4 = f[t4.type](l(t4.context))) && void 0 !== e4 ? e4 : "Unexpected error", this.name = this.constructor.name, this.stack = new Error(this.message).stack, this.type = t4.type;
        }
      }
      class p {
        constructor(t4, e4, n3) {
          this.obj_ = t4, this.key_ = e4, this.presetKey_ = null != n3 ? n3 : e4;
        }
        static isBindable(t4) {
          return null !== t4 && ("object" == typeof t4 || "function" == typeof t4);
        }
        get key() {
          return this.key_;
        }
        get presetKey() {
          return this.presetKey_;
        }
        read() {
          return this.obj_[this.key_];
        }
        write(t4) {
          this.obj_[this.key_] = t4;
        }
        writeProperty(t4, e4) {
          const n3 = this.read();
          if (!p.isBindable(n3)) throw h.notBindable();
          if (!(t4 in n3)) throw h.propertyNotFound(t4);
          n3[t4] = e4;
        }
      }
      class m extends n2 {
        get label() {
          return this.controller_.props.get("label");
        }
        set label(t4) {
          this.controller_.props.set("label", t4);
        }
        get title() {
          var t4;
          return null !== (t4 = this.controller_.valueController.props.get("title")) && void 0 !== t4 ? t4 : "";
        }
        set title(t4) {
          this.controller_.valueController.props.set("title", t4);
        }
        on(t4, e4) {
          const n3 = e4.bind(this);
          return this.controller_.valueController.emitter.on(t4, (() => {
            n3(new r2(this));
          })), this;
        }
      }
      class g {
        constructor() {
          this.observers_ = {};
        }
        on(t4, e4) {
          let n3 = this.observers_[t4];
          return n3 || (n3 = this.observers_[t4] = []), n3.push({ handler: e4 }), this;
        }
        off(t4, e4) {
          const n3 = this.observers_[t4];
          return n3 && (this.observers_[t4] = n3.filter(((t5) => t5.handler !== e4))), this;
        }
        emit(t4, e4) {
          const n3 = this.observers_[t4];
          n3 && n3.forEach(((t5) => {
            t5.handler(e4);
          }));
        }
      }
      const v = "tp";
      function y(t4) {
        return (e4, n3) => [v, "-", t4, "v", e4 ? `_${e4}` : "", n3 ? `-${n3}` : ""].join("");
      }
      function b(t4, e4) {
        return (n3) => e4(t4(n3));
      }
      function _(t4) {
        return t4.rawValue;
      }
      function w(t4, e4) {
        t4.emitter.on("change", b(_, e4)), e4(t4.rawValue);
      }
      function A(t4, e4, n3) {
        w(t4.value(e4), n3);
      }
      function E(t4, e4, n3) {
        n3 ? t4.classList.add(e4) : t4.classList.remove(e4);
      }
      function x(t4, e4) {
        return (n3) => {
          E(t4, e4, n3);
        };
      }
      function S(t4, e4) {
        w(t4, ((t5) => {
          e4.textContent = null != t5 ? t5 : "";
        }));
      }
      const T = y("btn");
      class C {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(T()), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("button");
          n3.classList.add(T("b")), e4.viewProps.bindDisabled(n3), this.element.appendChild(n3), this.buttonElement = n3;
          const r3 = t4.createElement("div");
          r3.classList.add(T("t")), S(e4.props.value("title"), r3), this.buttonElement.appendChild(r3);
        }
      }
      class I {
        constructor(t4, e4) {
          this.emitter = new g(), this.onClick_ = this.onClick_.bind(this), this.props = e4.props, this.viewProps = e4.viewProps, this.view = new C(t4, { props: this.props, viewProps: this.viewProps }), this.view.buttonElement.addEventListener("click", this.onClick_);
        }
        onClick_() {
          this.emitter.emit("click", { sender: this });
        }
      }
      class k {
        constructor(t4, e4) {
          var n3;
          this.constraint_ = null == e4 ? void 0 : e4.constraint, this.equals_ = null !== (n3 = null == e4 ? void 0 : e4.equals) && void 0 !== n3 ? n3 : (t5, e5) => t5 === e5, this.emitter = new g(), this.rawValue_ = t4;
        }
        get constraint() {
          return this.constraint_;
        }
        get rawValue() {
          return this.rawValue_;
        }
        set rawValue(t4) {
          this.setRawValue(t4, { forceEmit: false, last: true });
        }
        setRawValue(t4, e4) {
          const n3 = null != e4 ? e4 : { forceEmit: false, last: true }, r3 = this.constraint_ ? this.constraint_.constrain(t4) : t4, i3 = this.rawValue_;
          (!this.equals_(i3, r3) || n3.forceEmit) && (this.emitter.emit("beforechange", { sender: this }), this.rawValue_ = r3, this.emitter.emit("change", { options: n3, previousRawValue: i3, rawValue: r3, sender: this }));
        }
      }
      class P {
        constructor(t4) {
          this.emitter = new g(), this.value_ = t4;
        }
        get rawValue() {
          return this.value_;
        }
        set rawValue(t4) {
          this.setRawValue(t4, { forceEmit: false, last: true });
        }
        setRawValue(t4, e4) {
          const n3 = null != e4 ? e4 : { forceEmit: false, last: true }, r3 = this.value_;
          (r3 !== t4 || n3.forceEmit) && (this.emitter.emit("beforechange", { sender: this }), this.value_ = t4, this.emitter.emit("change", { options: n3, previousRawValue: r3, rawValue: this.value_, sender: this }));
        }
      }
      function R(t4, e4) {
        const n3 = null == e4 ? void 0 : e4.constraint, r3 = null == e4 ? void 0 : e4.equals;
        return n3 || r3 ? new k(t4, e4) : new P(t4);
      }
      class O {
        constructor(t4) {
          this.emitter = new g(), this.valMap_ = t4;
          for (const t5 in this.valMap_) this.valMap_[t5].emitter.on("change", (() => {
            this.emitter.emit("change", { key: t5, sender: this });
          }));
        }
        static createCore(t4) {
          return Object.keys(t4).reduce(((e4, n3) => Object.assign(e4, { [n3]: R(t4[n3]) })), {});
        }
        static fromObject(t4) {
          const e4 = this.createCore(t4);
          return new O(e4);
        }
        get(t4) {
          return this.valMap_[t4].rawValue;
        }
        set(t4, e4) {
          this.valMap_[t4].rawValue = e4;
        }
        value(t4) {
          return this.valMap_[t4];
        }
      }
      function M(t4, e4) {
        return l(Object.keys(e4).reduce(((n3, r3) => {
          if (void 0 === n3) return;
          const i3 = (0, e4[r3])(t4[r3]);
          return i3.succeeded ? Object.assign(Object.assign({}, n3), { [r3]: i3.value }) : void 0;
        }), {}));
      }
      function L(t4, e4) {
        return t4.reduce(((t5, n3) => {
          if (void 0 === t5) return;
          const r3 = e4(n3);
          return r3.succeeded && void 0 !== r3.value ? [...t5, r3.value] : void 0;
        }), []);
      }
      function D(t4) {
        return null !== t4 && "object" == typeof t4;
      }
      function N(t4) {
        return (e4) => (n3) => {
          if (!e4 && void 0 === n3) return { succeeded: false, value: void 0 };
          if (e4 && void 0 === n3) return { succeeded: true, value: void 0 };
          const r3 = t4(n3);
          return void 0 !== r3 ? { succeeded: true, value: r3 } : { succeeded: false, value: void 0 };
        };
      }
      function B(t4) {
        return { custom: (e4) => N(e4)(t4), boolean: N(((t5) => "boolean" == typeof t5 ? t5 : void 0))(t4), number: N(((t5) => "number" == typeof t5 ? t5 : void 0))(t4), string: N(((t5) => "string" == typeof t5 ? t5 : void 0))(t4), function: N(((t5) => "function" == typeof t5 ? t5 : void 0))(t4), constant: (e4) => N(((t5) => t5 === e4 ? e4 : void 0))(t4), raw: N(((t5) => t5))(t4), object: (e4) => N(((t5) => {
          if (D(t5)) return M(t5, e4);
        }))(t4), array: (e4) => N(((t5) => {
          if (Array.isArray(t5)) return L(t5, e4);
        }))(t4) };
      }
      const j = { optional: B(true), required: B(false) };
      function z(t4, e4) {
        const n3 = j.required.object(e4)(t4);
        return n3.succeeded ? n3.value : void 0;
      }
      function F(t4) {
        console.warn([`Missing '${t4.key}' of ${t4.target} in ${t4.place}.`, "Please rebuild plugins with the latest core package."].join(" "));
      }
      function U(t4) {
        return t4 && t4.parentElement && t4.parentElement.removeChild(t4), null;
      }
      class q {
        constructor(t4) {
          this.value_ = t4;
        }
        static create(t4) {
          return [new q(t4), (e4, n3) => {
            t4.setRawValue(e4, n3);
          }];
        }
        get emitter() {
          return this.value_.emitter;
        }
        get rawValue() {
          return this.value_.rawValue;
        }
      }
      const G = y("");
      function H(t4, e4) {
        return x(t4, G(void 0, e4));
      }
      class V extends O {
        constructor(t4) {
          var e4;
          super(t4), this.onDisabledChange_ = this.onDisabledChange_.bind(this), this.onParentChange_ = this.onParentChange_.bind(this), this.onParentGlobalDisabledChange_ = this.onParentGlobalDisabledChange_.bind(this), [this.globalDisabled_, this.setGlobalDisabled_] = q.create(R(this.getGlobalDisabled_())), this.value("disabled").emitter.on("change", this.onDisabledChange_), this.value("parent").emitter.on("change", this.onParentChange_), null === (e4 = this.get("parent")) || void 0 === e4 || e4.globalDisabled.emitter.on("change", this.onParentGlobalDisabledChange_);
        }
        static create(t4) {
          var e4, n3, r3;
          const i3 = null != t4 ? t4 : {};
          return new V(O.createCore({ disabled: null !== (e4 = i3.disabled) && void 0 !== e4 && e4, disposed: false, hidden: null !== (n3 = i3.hidden) && void 0 !== n3 && n3, parent: null !== (r3 = i3.parent) && void 0 !== r3 ? r3 : null }));
        }
        get globalDisabled() {
          return this.globalDisabled_;
        }
        bindClassModifiers(t4) {
          w(this.globalDisabled_, H(t4, "disabled")), A(this, "hidden", H(t4, "hidden"));
        }
        bindDisabled(t4) {
          w(this.globalDisabled_, ((e4) => {
            t4.disabled = e4;
          }));
        }
        bindTabIndex(t4) {
          w(this.globalDisabled_, ((e4) => {
            t4.tabIndex = e4 ? -1 : 0;
          }));
        }
        handleDispose(t4) {
          this.value("disposed").emitter.on("change", ((e4) => {
            e4 && t4();
          }));
        }
        getGlobalDisabled_() {
          const t4 = this.get("parent");
          return !!t4 && t4.globalDisabled.rawValue || this.get("disabled");
        }
        updateGlobalDisabled_() {
          this.setGlobalDisabled_(this.getGlobalDisabled_());
        }
        onDisabledChange_() {
          this.updateGlobalDisabled_();
        }
        onParentGlobalDisabledChange_() {
          this.updateGlobalDisabled_();
        }
        onParentChange_(t4) {
          var e4;
          const n3 = t4.previousRawValue;
          null == n3 || n3.globalDisabled.emitter.off("change", this.onParentGlobalDisabledChange_), null === (e4 = this.get("parent")) || void 0 === e4 || e4.globalDisabled.emitter.on("change", this.onParentGlobalDisabledChange_), this.updateGlobalDisabled_();
        }
      }
      function Q() {
        return ["veryfirst", "first", "last", "verylast"];
      }
      const W = y(""), Y = { veryfirst: "vfst", first: "fst", last: "lst", verylast: "vlst" };
      class K {
        constructor(t4) {
          this.parent_ = null, this.blade = t4.blade, this.view = t4.view, this.viewProps = t4.viewProps;
          const e4 = this.view.element;
          this.blade.value("positions").emitter.on("change", (() => {
            Q().forEach(((t5) => {
              e4.classList.remove(W(void 0, Y[t5]));
            })), this.blade.get("positions").forEach(((t5) => {
              e4.classList.add(W(void 0, Y[t5]));
            }));
          })), this.viewProps.handleDispose((() => {
            U(e4);
          }));
        }
        get parent() {
          return this.parent_;
        }
        set parent(t4) {
          this.parent_ = t4, "parent" in this.viewProps.valMap_ ? this.viewProps.set("parent", this.parent_ ? this.parent_.viewProps : null) : F({ key: "parent", target: V.name, place: "BladeController.parent" });
        }
      }
      const X = "http://www.w3.org/2000/svg";
      function $(t4) {
        t4.offsetHeight;
      }
      function Z(t4, e4) {
        const n3 = t4.style.transition;
        t4.style.transition = "none", e4(), t4.style.transition = n3;
      }
      function J(t4) {
        return void 0 !== t4.ontouchstart;
      }
      function tt() {
        return globalThis;
      }
      function et() {
        return l(tt()).document;
      }
      function nt(t4) {
        const e4 = t4.ownerDocument.defaultView;
        return e4 && "document" in e4 ? t4.getContext("2d", { willReadFrequently: true }) : null;
      }
      const rt = { check: '<path d="M2 8l4 4l8 -8"/>', dropdown: '<path d="M5 7h6l-3 3 z"/>', p2dpad: '<path d="M8 4v8"/><path d="M4 8h8"/><circle cx="12" cy="12" r="1.2"/>' };
      function it(t4, e4) {
        const n3 = t4.createElementNS(X, "svg");
        return n3.innerHTML = rt[e4], n3;
      }
      function ot(t4, e4, n3) {
        t4.insertBefore(e4, t4.children[n3]);
      }
      function at(t4) {
        t4.parentElement && t4.parentElement.removeChild(t4);
      }
      function st(t4) {
        for (; t4.children.length > 0; ) t4.removeChild(t4.children[0]);
      }
      function lt(t4) {
        for (; t4.childNodes.length > 0; ) t4.removeChild(t4.childNodes[0]);
      }
      function ut(t4) {
        return t4.relatedTarget ? l(t4.relatedTarget) : "explicitOriginalTarget" in t4 ? t4.explicitOriginalTarget : null;
      }
      const ct = y("lbl");
      function dt(t4, e4) {
        const n3 = t4.createDocumentFragment();
        return e4.split("\n").map(((e5) => t4.createTextNode(e5))).forEach(((e5, r3) => {
          r3 > 0 && n3.appendChild(t4.createElement("br")), n3.appendChild(e5);
        })), n3;
      }
      class ft {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(ct()), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("div");
          n3.classList.add(ct("l")), A(e4.props, "label", ((e5) => {
            u(e5) ? this.element.classList.add(ct(void 0, "nol")) : (this.element.classList.remove(ct(void 0, "nol")), lt(n3), n3.appendChild(dt(t4, e5)));
          })), this.element.appendChild(n3), this.labelElement = n3;
          const r3 = t4.createElement("div");
          r3.classList.add(ct("v")), this.element.appendChild(r3), this.valueElement = r3;
        }
      }
      class ht extends K {
        constructor(t4, e4) {
          const n3 = e4.valueController.viewProps;
          super(Object.assign(Object.assign({}, e4), { view: new ft(t4, { props: e4.props, viewProps: n3 }), viewProps: n3 })), this.props = e4.props, this.valueController = e4.valueController, this.view.valueElement.appendChild(this.valueController.view.element);
        }
      }
      const pt = { id: "button", type: "blade", accept(t4) {
        const e4 = j, n3 = z(t4, { title: e4.required.string, view: e4.required.constant("button"), label: e4.optional.string });
        return n3 ? { params: n3 } : null;
      }, controller: (t4) => new ht(t4.document, { blade: t4.blade, props: O.fromObject({ label: t4.params.label }), valueController: new I(t4.document, { props: O.fromObject({ title: t4.params.title }), viewProps: t4.viewProps }) }), api: (t4) => t4.controller instanceof ht && t4.controller.valueController instanceof I ? new m(t4.controller) : null };
      class mt extends K {
        constructor(t4) {
          super(t4), this.value = t4.value;
        }
      }
      function gt() {
        return new O({ positions: R([], { equals: c }) });
      }
      class vt extends O {
        constructor(t4) {
          super(t4);
        }
        static create(t4) {
          const e4 = { completed: true, expanded: t4, expandedHeight: null, shouldFixHeight: false, temporaryExpanded: null }, n3 = O.createCore(e4);
          return new vt(n3);
        }
        get styleExpanded() {
          var t4;
          return null !== (t4 = this.get("temporaryExpanded")) && void 0 !== t4 ? t4 : this.get("expanded");
        }
        get styleHeight() {
          if (!this.styleExpanded) return "0";
          const t4 = this.get("expandedHeight");
          return this.get("shouldFixHeight") && !u(t4) ? `${t4}px` : "auto";
        }
        bindExpandedClass(t4, e4) {
          const n3 = () => {
            this.styleExpanded ? t4.classList.add(e4) : t4.classList.remove(e4);
          };
          A(this, "expanded", n3), A(this, "temporaryExpanded", n3);
        }
        cleanUpTransition() {
          this.set("shouldFixHeight", false), this.set("expandedHeight", null), this.set("completed", true);
        }
      }
      function yt(t4, e4) {
        let n3 = 0;
        return Z(e4, (() => {
          t4.set("expandedHeight", null), t4.set("temporaryExpanded", true), $(e4), n3 = e4.clientHeight, t4.set("temporaryExpanded", null), $(e4);
        })), n3;
      }
      function bt(t4, e4) {
        e4.style.height = t4.styleHeight;
      }
      function _t(t4, e4) {
        t4.value("expanded").emitter.on("beforechange", (() => {
          if (t4.set("completed", false), u(t4.get("expandedHeight"))) {
            const n3 = yt(t4, e4);
            n3 > 0 && t4.set("expandedHeight", n3);
          }
          t4.set("shouldFixHeight", true), $(e4);
        })), t4.emitter.on("change", (() => {
          bt(t4, e4);
        })), bt(t4, e4), e4.addEventListener("transitionend", ((e5) => {
          "height" === e5.propertyName && t4.cleanUpTransition();
        }));
      }
      class wt extends n2 {
        constructor(t4, e4) {
          super(t4), this.rackApi_ = e4;
        }
      }
      function At(t4, e4) {
        return t4.addBlade(Object.assign(Object.assign({}, e4), { view: "button" }));
      }
      function Et(t4, e4) {
        return t4.addBlade(Object.assign(Object.assign({}, e4), { view: "folder" }));
      }
      function xt(t4, e4) {
        const n3 = null != e4 ? e4 : {};
        return t4.addBlade(Object.assign(Object.assign({}, n3), { view: "separator" }));
      }
      function St(t4, e4) {
        return t4.addBlade(Object.assign(Object.assign({}, e4), { view: "tab" }));
      }
      class Tt {
        constructor(t4) {
          this.emitter = new g(), this.items_ = [], this.cache_ = /* @__PURE__ */ new Set(), this.onSubListAdd_ = this.onSubListAdd_.bind(this), this.onSubListRemove_ = this.onSubListRemove_.bind(this), this.extract_ = t4;
        }
        get items() {
          return this.items_;
        }
        allItems() {
          return Array.from(this.cache_);
        }
        find(t4) {
          for (const e4 of this.allItems()) if (t4(e4)) return e4;
          return null;
        }
        includes(t4) {
          return this.cache_.has(t4);
        }
        add(t4, e4) {
          if (this.includes(t4)) throw h.shouldNeverHappen();
          const n3 = void 0 !== e4 ? e4 : this.items_.length;
          this.items_.splice(n3, 0, t4), this.cache_.add(t4);
          const r3 = this.extract_(t4);
          r3 && (r3.emitter.on("add", this.onSubListAdd_), r3.emitter.on("remove", this.onSubListRemove_), r3.allItems().forEach(((t5) => {
            this.cache_.add(t5);
          }))), this.emitter.emit("add", { index: n3, item: t4, root: this, target: this });
        }
        remove(t4) {
          const e4 = this.items_.indexOf(t4);
          if (e4 < 0) return;
          this.items_.splice(e4, 1), this.cache_.delete(t4);
          const n3 = this.extract_(t4);
          n3 && (n3.emitter.off("add", this.onSubListAdd_), n3.emitter.off("remove", this.onSubListRemove_)), this.emitter.emit("remove", { index: e4, item: t4, root: this, target: this });
        }
        onSubListAdd_(t4) {
          this.cache_.add(t4.item), this.emitter.emit("add", { index: t4.index, item: t4.item, root: this, target: t4.target });
        }
        onSubListRemove_(t4) {
          this.cache_.delete(t4.item), this.emitter.emit("remove", { index: t4.index, item: t4.item, root: this, target: t4.target });
        }
      }
      class Ct extends n2 {
        constructor(t4) {
          super(t4), this.onBindingChange_ = this.onBindingChange_.bind(this), this.emitter_ = new g(), this.controller_.binding.emitter.on("change", this.onBindingChange_);
        }
        get label() {
          return this.controller_.props.get("label");
        }
        set label(t4) {
          this.controller_.props.set("label", t4);
        }
        on(t4, e4) {
          const n3 = e4.bind(this);
          return this.emitter_.on(t4, ((t5) => {
            n3(t5.event);
          })), this;
        }
        refresh() {
          this.controller_.binding.read();
        }
        onBindingChange_(t4) {
          const e4 = t4.sender.target.read();
          this.emitter_.emit("change", { event: new i2(this, l(e4), this.controller_.binding.target.presetKey, t4.options.last) });
        }
      }
      class It extends ht {
        constructor(t4, e4) {
          super(t4, e4), this.binding = e4.binding;
        }
      }
      class kt extends n2 {
        constructor(t4) {
          super(t4), this.onBindingUpdate_ = this.onBindingUpdate_.bind(this), this.emitter_ = new g(), this.controller_.binding.emitter.on("update", this.onBindingUpdate_);
        }
        get label() {
          return this.controller_.props.get("label");
        }
        set label(t4) {
          this.controller_.props.set("label", t4);
        }
        on(t4, e4) {
          const n3 = e4.bind(this);
          return this.emitter_.on(t4, ((t5) => {
            n3(t5.event);
          })), this;
        }
        refresh() {
          this.controller_.binding.read();
        }
        onBindingUpdate_(t4) {
          const e4 = t4.sender.target.read();
          this.emitter_.emit("update", { event: new o(this, l(e4), this.controller_.binding.target.presetKey) });
        }
      }
      class Pt extends ht {
        constructor(t4, e4) {
          super(t4, e4), this.binding = e4.binding, this.viewProps.bindDisabled(this.binding.ticker), this.viewProps.handleDispose((() => {
            this.binding.dispose();
          }));
        }
      }
      function Rt(t4) {
        return t4 instanceof Lt ? t4.apiSet_ : t4 instanceof wt ? t4.rackApi_.apiSet_ : null;
      }
      function Ot(t4, e4) {
        const n3 = t4.find(((t5) => t5.controller_ === e4));
        if (!n3) throw h.shouldNeverHappen();
        return n3;
      }
      function Mt(t4, e4, n3) {
        if (!p.isBindable(t4)) throw h.notBindable();
        return new p(t4, e4, n3);
      }
      class Lt extends n2 {
        constructor(t4, e4) {
          super(t4), this.onRackAdd_ = this.onRackAdd_.bind(this), this.onRackRemove_ = this.onRackRemove_.bind(this), this.onRackInputChange_ = this.onRackInputChange_.bind(this), this.onRackMonitorUpdate_ = this.onRackMonitorUpdate_.bind(this), this.emitter_ = new g(), this.apiSet_ = new Tt(Rt), this.pool_ = e4;
          const n3 = this.controller_.rack;
          n3.emitter.on("add", this.onRackAdd_), n3.emitter.on("remove", this.onRackRemove_), n3.emitter.on("inputchange", this.onRackInputChange_), n3.emitter.on("monitorupdate", this.onRackMonitorUpdate_), n3.children.forEach(((t5) => {
            this.setUpApi_(t5);
          }));
        }
        get children() {
          return this.controller_.rack.children.map(((t4) => Ot(this.apiSet_, t4)));
        }
        addInput(t4, e4, n3) {
          const r3 = null != n3 ? n3 : {}, i3 = this.controller_.view.element.ownerDocument, o2 = this.pool_.createInput(i3, Mt(t4, e4, r3.presetKey), r3), a3 = new Ct(o2);
          return this.add(a3, r3.index);
        }
        addMonitor(t4, e4, n3) {
          const r3 = null != n3 ? n3 : {}, i3 = this.controller_.view.element.ownerDocument, o2 = this.pool_.createMonitor(i3, Mt(t4, e4), r3), a3 = new kt(o2);
          return l(this.add(a3, r3.index));
        }
        addFolder(t4) {
          return Et(this, t4);
        }
        addButton(t4) {
          return At(this, t4);
        }
        addSeparator(t4) {
          return xt(this, t4);
        }
        addTab(t4) {
          return St(this, t4);
        }
        add(t4, e4) {
          this.controller_.rack.add(t4.controller_, e4);
          const n3 = this.apiSet_.find(((e5) => e5.controller_ === t4.controller_));
          return n3 && this.apiSet_.remove(n3), this.apiSet_.add(t4), t4;
        }
        remove(t4) {
          this.controller_.rack.remove(t4.controller_);
        }
        addBlade(t4) {
          const e4 = this.controller_.view.element.ownerDocument, n3 = this.pool_.createBlade(e4, t4), r3 = this.pool_.createBladeApi(n3);
          return this.add(r3, t4.index);
        }
        on(t4, e4) {
          const n3 = e4.bind(this);
          return this.emitter_.on(t4, ((t5) => {
            n3(t5.event);
          })), this;
        }
        setUpApi_(t4) {
          this.apiSet_.find(((e4) => e4.controller_ === t4)) || this.apiSet_.add(this.pool_.createBladeApi(t4));
        }
        onRackAdd_(t4) {
          this.setUpApi_(t4.bladeController);
        }
        onRackRemove_(t4) {
          if (t4.isRoot) {
            const e4 = Ot(this.apiSet_, t4.bladeController);
            this.apiSet_.remove(e4);
          }
        }
        onRackInputChange_(t4) {
          const e4 = t4.bladeController;
          if (e4 instanceof It) {
            const n3 = Ot(this.apiSet_, e4), r3 = e4.binding;
            this.emitter_.emit("change", { event: new i2(n3, l(r3.target.read()), r3.target.presetKey, t4.options.last) });
          } else if (e4 instanceof mt) {
            const n3 = Ot(this.apiSet_, e4);
            this.emitter_.emit("change", { event: new i2(n3, e4.value.rawValue, void 0, t4.options.last) });
          }
        }
        onRackMonitorUpdate_(t4) {
          if (!(t4.bladeController instanceof Pt)) throw h.shouldNeverHappen();
          const e4 = Ot(this.apiSet_, t4.bladeController), n3 = t4.bladeController.binding;
          this.emitter_.emit("update", { event: new o(e4, l(n3.target.read()), n3.target.presetKey) });
        }
      }
      class Dt extends wt {
        constructor(t4, e4) {
          super(t4, new Lt(t4.rackController, e4)), this.emitter_ = new g(), this.controller_.foldable.value("expanded").emitter.on("change", ((t5) => {
            this.emitter_.emit("fold", { event: new a2(this, t5.sender.rawValue) });
          })), this.rackApi_.on("change", ((t5) => {
            this.emitter_.emit("change", { event: t5 });
          })), this.rackApi_.on("update", ((t5) => {
            this.emitter_.emit("update", { event: t5 });
          }));
        }
        get expanded() {
          return this.controller_.foldable.get("expanded");
        }
        set expanded(t4) {
          this.controller_.foldable.set("expanded", t4);
        }
        get title() {
          return this.controller_.props.get("title");
        }
        set title(t4) {
          this.controller_.props.set("title", t4);
        }
        get children() {
          return this.rackApi_.children;
        }
        addInput(t4, e4, n3) {
          return this.rackApi_.addInput(t4, e4, n3);
        }
        addMonitor(t4, e4, n3) {
          return this.rackApi_.addMonitor(t4, e4, n3);
        }
        addFolder(t4) {
          return this.rackApi_.addFolder(t4);
        }
        addButton(t4) {
          return this.rackApi_.addButton(t4);
        }
        addSeparator(t4) {
          return this.rackApi_.addSeparator(t4);
        }
        addTab(t4) {
          return this.rackApi_.addTab(t4);
        }
        add(t4, e4) {
          return this.rackApi_.add(t4, e4);
        }
        remove(t4) {
          this.rackApi_.remove(t4);
        }
        addBlade(t4) {
          return this.rackApi_.addBlade(t4);
        }
        on(t4, e4) {
          const n3 = e4.bind(this);
          return this.emitter_.on(t4, ((t5) => {
            n3(t5.event);
          })), this;
        }
      }
      class Nt extends K {
        constructor(t4) {
          super({ blade: t4.blade, view: t4.view, viewProps: t4.rackController.viewProps }), this.rackController = t4.rackController;
        }
      }
      class Bt {
        constructor(t4, e4) {
          const n3 = y(e4.viewName);
          this.element = t4.createElement("div"), this.element.classList.add(n3()), e4.viewProps.bindClassModifiers(this.element);
        }
      }
      function jt(t4, e4) {
        for (let n3 = 0; n3 < t4.length; n3++) {
          const r3 = t4[n3];
          if (r3 instanceof It && r3.binding === e4) return r3;
        }
        return null;
      }
      function zt(t4, e4) {
        for (let n3 = 0; n3 < t4.length; n3++) {
          const r3 = t4[n3];
          if (r3 instanceof Pt && r3.binding === e4) return r3;
        }
        return null;
      }
      function Ft(t4, e4) {
        for (let n3 = 0; n3 < t4.length; n3++) {
          const r3 = t4[n3];
          if (r3 instanceof mt && r3.value === e4) return r3;
        }
        return null;
      }
      function Ut(t4) {
        return t4 instanceof Ht ? t4.rack : t4 instanceof Nt ? t4.rackController.rack : null;
      }
      function qt(t4) {
        const e4 = Ut(t4);
        return e4 ? e4.bcSet_ : null;
      }
      class Gt {
        constructor(t4) {
          var e4, n3;
          this.onBladePositionsChange_ = this.onBladePositionsChange_.bind(this), this.onSetAdd_ = this.onSetAdd_.bind(this), this.onSetRemove_ = this.onSetRemove_.bind(this), this.onChildDispose_ = this.onChildDispose_.bind(this), this.onChildPositionsChange_ = this.onChildPositionsChange_.bind(this), this.onChildInputChange_ = this.onChildInputChange_.bind(this), this.onChildMonitorUpdate_ = this.onChildMonitorUpdate_.bind(this), this.onChildValueChange_ = this.onChildValueChange_.bind(this), this.onChildViewPropsChange_ = this.onChildViewPropsChange_.bind(this), this.onDescendantLayout_ = this.onDescendantLayout_.bind(this), this.onDescendantInputChange_ = this.onDescendantInputChange_.bind(this), this.onDescendantMonitorUpdate_ = this.onDescendantMonitorUpdate_.bind(this), this.emitter = new g(), this.blade_ = null !== (e4 = t4.blade) && void 0 !== e4 ? e4 : null, null === (n3 = this.blade_) || void 0 === n3 || n3.value("positions").emitter.on("change", this.onBladePositionsChange_), this.viewProps = t4.viewProps, this.bcSet_ = new Tt(qt), this.bcSet_.emitter.on("add", this.onSetAdd_), this.bcSet_.emitter.on("remove", this.onSetRemove_);
        }
        get children() {
          return this.bcSet_.items;
        }
        add(t4, e4) {
          var n3;
          null === (n3 = t4.parent) || void 0 === n3 || n3.remove(t4), d(t4, "parent") ? t4.parent = this : (t4.parent_ = this, F({ key: "parent", target: "BladeController", place: "BladeRack.add" })), this.bcSet_.add(t4, e4);
        }
        remove(t4) {
          d(t4, "parent") ? t4.parent = null : (t4.parent_ = null, F({ key: "parent", target: "BladeController", place: "BladeRack.remove" })), this.bcSet_.remove(t4);
        }
        find(t4) {
          return l(this.bcSet_.allItems().filter(((e4) => e4 instanceof t4)));
        }
        onSetAdd_(t4) {
          this.updatePositions_();
          const e4 = t4.target === t4.root;
          if (this.emitter.emit("add", { bladeController: t4.item, index: t4.index, isRoot: e4, sender: this }), !e4) return;
          const n3 = t4.item;
          if (n3.viewProps.emitter.on("change", this.onChildViewPropsChange_), n3.blade.value("positions").emitter.on("change", this.onChildPositionsChange_), n3.viewProps.handleDispose(this.onChildDispose_), n3 instanceof It) n3.binding.emitter.on("change", this.onChildInputChange_);
          else if (n3 instanceof Pt) n3.binding.emitter.on("update", this.onChildMonitorUpdate_);
          else if (n3 instanceof mt) n3.value.emitter.on("change", this.onChildValueChange_);
          else {
            const t5 = Ut(n3);
            if (t5) {
              const e5 = t5.emitter;
              e5.on("layout", this.onDescendantLayout_), e5.on("inputchange", this.onDescendantInputChange_), e5.on("monitorupdate", this.onDescendantMonitorUpdate_);
            }
          }
        }
        onSetRemove_(t4) {
          this.updatePositions_();
          const e4 = t4.target === t4.root;
          if (this.emitter.emit("remove", { bladeController: t4.item, isRoot: e4, sender: this }), !e4) return;
          const n3 = t4.item;
          if (n3 instanceof It) n3.binding.emitter.off("change", this.onChildInputChange_);
          else if (n3 instanceof Pt) n3.binding.emitter.off("update", this.onChildMonitorUpdate_);
          else if (n3 instanceof mt) n3.value.emitter.off("change", this.onChildValueChange_);
          else {
            const t5 = Ut(n3);
            if (t5) {
              const e5 = t5.emitter;
              e5.off("layout", this.onDescendantLayout_), e5.off("inputchange", this.onDescendantInputChange_), e5.off("monitorupdate", this.onDescendantMonitorUpdate_);
            }
          }
        }
        updatePositions_() {
          const t4 = this.bcSet_.items.filter(((t5) => !t5.viewProps.get("hidden"))), e4 = t4[0], n3 = t4[t4.length - 1];
          this.bcSet_.items.forEach(((t5) => {
            const r3 = [];
            t5 === e4 && (r3.push("first"), this.blade_ && !this.blade_.get("positions").includes("veryfirst") || r3.push("veryfirst")), t5 === n3 && (r3.push("last"), this.blade_ && !this.blade_.get("positions").includes("verylast") || r3.push("verylast")), t5.blade.set("positions", r3);
          }));
        }
        onChildPositionsChange_() {
          this.updatePositions_(), this.emitter.emit("layout", { sender: this });
        }
        onChildViewPropsChange_(t4) {
          this.updatePositions_(), this.emitter.emit("layout", { sender: this });
        }
        onChildDispose_() {
          this.bcSet_.items.filter(((t4) => t4.viewProps.get("disposed"))).forEach(((t4) => {
            this.bcSet_.remove(t4);
          }));
        }
        onChildInputChange_(t4) {
          const e4 = jt(this.find(It), t4.sender);
          if (!e4) throw h.alreadyDisposed();
          this.emitter.emit("inputchange", { bladeController: e4, options: t4.options, sender: this });
        }
        onChildMonitorUpdate_(t4) {
          const e4 = zt(this.find(Pt), t4.sender);
          if (!e4) throw h.alreadyDisposed();
          this.emitter.emit("monitorupdate", { bladeController: e4, sender: this });
        }
        onChildValueChange_(t4) {
          const e4 = Ft(this.find(mt), t4.sender);
          if (!e4) throw h.alreadyDisposed();
          this.emitter.emit("inputchange", { bladeController: e4, options: t4.options, sender: this });
        }
        onDescendantLayout_(t4) {
          this.updatePositions_(), this.emitter.emit("layout", { sender: this });
        }
        onDescendantInputChange_(t4) {
          this.emitter.emit("inputchange", { bladeController: t4.bladeController, options: t4.options, sender: this });
        }
        onDescendantMonitorUpdate_(t4) {
          this.emitter.emit("monitorupdate", { bladeController: t4.bladeController, sender: this });
        }
        onBladePositionsChange_() {
          this.updatePositions_();
        }
      }
      class Ht extends K {
        constructor(t4, e4) {
          super(Object.assign(Object.assign({}, e4), { view: new Bt(t4, { viewName: "brk", viewProps: e4.viewProps }) })), this.onRackAdd_ = this.onRackAdd_.bind(this), this.onRackRemove_ = this.onRackRemove_.bind(this);
          const n3 = new Gt({ blade: e4.root ? void 0 : e4.blade, viewProps: e4.viewProps });
          n3.emitter.on("add", this.onRackAdd_), n3.emitter.on("remove", this.onRackRemove_), this.rack = n3, this.viewProps.handleDispose((() => {
            for (let t5 = this.rack.children.length - 1; t5 >= 0; t5--) this.rack.children[t5].viewProps.set("disposed", true);
          }));
        }
        onRackAdd_(t4) {
          t4.isRoot && ot(this.view.element, t4.bladeController.view.element, t4.index);
        }
        onRackRemove_(t4) {
          t4.isRoot && at(t4.bladeController.view.element);
        }
      }
      const Vt = y("cnt");
      class Qt {
        constructor(t4, e4) {
          var n3;
          this.className_ = y(null !== (n3 = e4.viewName) && void 0 !== n3 ? n3 : "fld"), this.element = t4.createElement("div"), this.element.classList.add(this.className_(), Vt()), e4.viewProps.bindClassModifiers(this.element), this.foldable_ = e4.foldable, this.foldable_.bindExpandedClass(this.element, this.className_(void 0, "expanded")), A(this.foldable_, "completed", x(this.element, this.className_(void 0, "cpl")));
          const r3 = t4.createElement("button");
          r3.classList.add(this.className_("b")), A(e4.props, "title", ((t5) => {
            u(t5) ? this.element.classList.add(this.className_(void 0, "not")) : this.element.classList.remove(this.className_(void 0, "not"));
          })), e4.viewProps.bindDisabled(r3), this.element.appendChild(r3), this.buttonElement = r3;
          const i3 = t4.createElement("div");
          i3.classList.add(this.className_("i")), this.element.appendChild(i3);
          const o2 = t4.createElement("div");
          o2.classList.add(this.className_("t")), S(e4.props.value("title"), o2), this.buttonElement.appendChild(o2), this.titleElement = o2;
          const a3 = t4.createElement("div");
          a3.classList.add(this.className_("m")), this.buttonElement.appendChild(a3);
          const s3 = e4.containerElement;
          s3.classList.add(this.className_("c")), this.element.appendChild(s3), this.containerElement = s3;
        }
      }
      class Wt extends Nt {
        constructor(t4, e4) {
          var n3;
          const r3 = vt.create(null === (n3 = e4.expanded) || void 0 === n3 || n3), i3 = new Ht(t4, { blade: e4.blade, root: e4.root, viewProps: e4.viewProps });
          super(Object.assign(Object.assign({}, e4), { rackController: i3, view: new Qt(t4, { containerElement: i3.view.element, foldable: r3, props: e4.props, viewName: e4.root ? "rot" : void 0, viewProps: e4.viewProps }) })), this.onTitleClick_ = this.onTitleClick_.bind(this), this.props = e4.props, this.foldable = r3, _t(this.foldable, this.view.containerElement), this.rackController.rack.emitter.on("add", (() => {
            this.foldable.cleanUpTransition();
          })), this.rackController.rack.emitter.on("remove", (() => {
            this.foldable.cleanUpTransition();
          })), this.view.buttonElement.addEventListener("click", this.onTitleClick_);
        }
        get document() {
          return this.view.element.ownerDocument;
        }
        onTitleClick_() {
          this.foldable.set("expanded", !this.foldable.get("expanded"));
        }
      }
      const Yt = { id: "folder", type: "blade", accept(t4) {
        const e4 = j, n3 = z(t4, { title: e4.required.string, view: e4.required.constant("folder"), expanded: e4.optional.boolean });
        return n3 ? { params: n3 } : null;
      }, controller: (t4) => new Wt(t4.document, { blade: t4.blade, expanded: t4.params.expanded, props: O.fromObject({ title: t4.params.title }), viewProps: t4.viewProps }), api: (t4) => t4.controller instanceof Wt ? new Dt(t4.controller, t4.pool) : null };
      class Kt extends mt {
        constructor(t4, e4) {
          const n3 = e4.valueController.viewProps;
          super(Object.assign(Object.assign({}, e4), { value: e4.valueController.value, view: new ft(t4, { props: e4.props, viewProps: n3 }), viewProps: n3 })), this.props = e4.props, this.valueController = e4.valueController, this.view.valueElement.appendChild(this.valueController.view.element);
        }
      }
      class Xt extends n2 {
      }
      const $t = y("spr");
      class Zt {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add($t()), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("hr");
          n3.classList.add($t("r")), this.element.appendChild(n3);
        }
      }
      class Jt extends K {
        constructor(t4, e4) {
          super(Object.assign(Object.assign({}, e4), { view: new Zt(t4, { viewProps: e4.viewProps }) }));
        }
      }
      const te = { id: "separator", type: "blade", accept(t4) {
        const e4 = z(t4, { view: j.required.constant("separator") });
        return e4 ? { params: e4 } : null;
      }, controller: (t4) => new Jt(t4.document, { blade: t4.blade, viewProps: t4.viewProps }), api: (t4) => t4.controller instanceof Jt ? new Xt(t4.controller) : null }, ee = y("tbi");
      class ne {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(ee()), e4.viewProps.bindClassModifiers(this.element), A(e4.props, "selected", ((t5) => {
            t5 ? this.element.classList.add(ee(void 0, "sel")) : this.element.classList.remove(ee(void 0, "sel"));
          }));
          const n3 = t4.createElement("button");
          n3.classList.add(ee("b")), e4.viewProps.bindDisabled(n3), this.element.appendChild(n3), this.buttonElement = n3;
          const r3 = t4.createElement("div");
          r3.classList.add(ee("t")), S(e4.props.value("title"), r3), this.buttonElement.appendChild(r3), this.titleElement = r3;
        }
      }
      class re {
        constructor(t4, e4) {
          this.emitter = new g(), this.onClick_ = this.onClick_.bind(this), this.props = e4.props, this.viewProps = e4.viewProps, this.view = new ne(t4, { props: e4.props, viewProps: e4.viewProps }), this.view.buttonElement.addEventListener("click", this.onClick_);
        }
        onClick_() {
          this.emitter.emit("click", { sender: this });
        }
      }
      class ie {
        constructor(t4, e4) {
          this.onItemClick_ = this.onItemClick_.bind(this), this.ic_ = new re(t4, { props: e4.itemProps, viewProps: V.create() }), this.ic_.emitter.on("click", this.onItemClick_), this.cc_ = new Ht(t4, { blade: gt(), viewProps: V.create() }), this.props = e4.props, A(this.props, "selected", ((t5) => {
            this.itemController.props.set("selected", t5), this.contentController.viewProps.set("hidden", !t5);
          }));
        }
        get itemController() {
          return this.ic_;
        }
        get contentController() {
          return this.cc_;
        }
        onItemClick_() {
          this.props.set("selected", true);
        }
      }
      class oe {
        constructor(t4, e4) {
          this.controller_ = t4, this.rackApi_ = e4;
        }
        get title() {
          var t4;
          return null !== (t4 = this.controller_.itemController.props.get("title")) && void 0 !== t4 ? t4 : "";
        }
        set title(t4) {
          this.controller_.itemController.props.set("title", t4);
        }
        get selected() {
          return this.controller_.props.get("selected");
        }
        set selected(t4) {
          this.controller_.props.set("selected", t4);
        }
        get children() {
          return this.rackApi_.children;
        }
        addButton(t4) {
          return this.rackApi_.addButton(t4);
        }
        addFolder(t4) {
          return this.rackApi_.addFolder(t4);
        }
        addSeparator(t4) {
          return this.rackApi_.addSeparator(t4);
        }
        addTab(t4) {
          return this.rackApi_.addTab(t4);
        }
        add(t4, e4) {
          this.rackApi_.add(t4, e4);
        }
        remove(t4) {
          this.rackApi_.remove(t4);
        }
        addInput(t4, e4, n3) {
          return this.rackApi_.addInput(t4, e4, n3);
        }
        addMonitor(t4, e4, n3) {
          return this.rackApi_.addMonitor(t4, e4, n3);
        }
        addBlade(t4) {
          return this.rackApi_.addBlade(t4);
        }
      }
      class ae extends wt {
        constructor(t4, e4) {
          super(t4, new Lt(t4.rackController, e4)), this.onPageAdd_ = this.onPageAdd_.bind(this), this.onPageRemove_ = this.onPageRemove_.bind(this), this.onSelect_ = this.onSelect_.bind(this), this.emitter_ = new g(), this.pageApiMap_ = /* @__PURE__ */ new Map(), this.rackApi_.on("change", ((t5) => {
            this.emitter_.emit("change", { event: t5 });
          })), this.rackApi_.on("update", ((t5) => {
            this.emitter_.emit("update", { event: t5 });
          })), this.controller_.tab.selectedIndex.emitter.on("change", this.onSelect_), this.controller_.pageSet.emitter.on("add", this.onPageAdd_), this.controller_.pageSet.emitter.on("remove", this.onPageRemove_), this.controller_.pageSet.items.forEach(((t5) => {
            this.setUpPageApi_(t5);
          }));
        }
        get pages() {
          return this.controller_.pageSet.items.map(((t4) => {
            const e4 = this.pageApiMap_.get(t4);
            if (!e4) throw h.shouldNeverHappen();
            return e4;
          }));
        }
        addPage(t4) {
          const e4 = this.controller_.view.element.ownerDocument, n3 = new ie(e4, { itemProps: O.fromObject({ selected: false, title: t4.title }), props: O.fromObject({ selected: false }) });
          this.controller_.add(n3, t4.index);
          const r3 = this.pageApiMap_.get(n3);
          if (!r3) throw h.shouldNeverHappen();
          return r3;
        }
        removePage(t4) {
          this.controller_.remove(t4);
        }
        on(t4, e4) {
          const n3 = e4.bind(this);
          return this.emitter_.on(t4, ((t5) => {
            n3(t5.event);
          })), this;
        }
        setUpPageApi_(t4) {
          const e4 = this.rackApi_.apiSet_.find(((e5) => e5.controller_ === t4.contentController));
          if (!e4) throw h.shouldNeverHappen();
          const n3 = new oe(t4, e4);
          this.pageApiMap_.set(t4, n3);
        }
        onPageAdd_(t4) {
          this.setUpPageApi_(t4.item);
        }
        onPageRemove_(t4) {
          if (!this.pageApiMap_.get(t4.item)) throw h.shouldNeverHappen();
          this.pageApiMap_.delete(t4.item);
        }
        onSelect_(t4) {
          this.emitter_.emit("select", { event: new s2(this, t4.rawValue) });
        }
      }
      const se = -1;
      class le {
        constructor() {
          this.onItemSelectedChange_ = this.onItemSelectedChange_.bind(this), this.empty = R(true), this.selectedIndex = R(se), this.items_ = [];
        }
        add(t4, e4) {
          const n3 = null != e4 ? e4 : this.items_.length;
          this.items_.splice(n3, 0, t4), t4.emitter.on("change", this.onItemSelectedChange_), this.keepSelection_();
        }
        remove(t4) {
          const e4 = this.items_.indexOf(t4);
          e4 < 0 || (this.items_.splice(e4, 1), t4.emitter.off("change", this.onItemSelectedChange_), this.keepSelection_());
        }
        keepSelection_() {
          if (0 === this.items_.length) return this.selectedIndex.rawValue = se, void (this.empty.rawValue = true);
          const t4 = this.items_.findIndex(((t5) => t5.rawValue));
          t4 < 0 ? (this.items_.forEach(((t5, e4) => {
            t5.rawValue = 0 === e4;
          })), this.selectedIndex.rawValue = 0) : (this.items_.forEach(((e4, n3) => {
            e4.rawValue = n3 === t4;
          })), this.selectedIndex.rawValue = t4), this.empty.rawValue = false;
        }
        onItemSelectedChange_(t4) {
          if (t4.rawValue) {
            const e4 = this.items_.findIndex(((e5) => e5 === t4.sender));
            this.items_.forEach(((t5, n3) => {
              t5.rawValue = n3 === e4;
            })), this.selectedIndex.rawValue = e4;
          } else this.keepSelection_();
        }
      }
      const ue = y("tab");
      class ce {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(ue(), Vt()), e4.viewProps.bindClassModifiers(this.element), w(e4.empty, x(this.element, ue(void 0, "nop")));
          const n3 = t4.createElement("div");
          n3.classList.add(ue("t")), this.element.appendChild(n3), this.itemsElement = n3;
          const r3 = t4.createElement("div");
          r3.classList.add(ue("i")), this.element.appendChild(r3);
          const i3 = e4.contentsElement;
          i3.classList.add(ue("c")), this.element.appendChild(i3), this.contentsElement = i3;
        }
      }
      class de extends Nt {
        constructor(t4, e4) {
          const n3 = new Ht(t4, { blade: e4.blade, viewProps: e4.viewProps }), r3 = new le();
          super({ blade: e4.blade, rackController: n3, view: new ce(t4, { contentsElement: n3.view.element, empty: r3.empty, viewProps: e4.viewProps }) }), this.onPageAdd_ = this.onPageAdd_.bind(this), this.onPageRemove_ = this.onPageRemove_.bind(this), this.pageSet_ = new Tt((() => null)), this.pageSet_.emitter.on("add", this.onPageAdd_), this.pageSet_.emitter.on("remove", this.onPageRemove_), this.tab = r3;
        }
        get pageSet() {
          return this.pageSet_;
        }
        add(t4, e4) {
          this.pageSet_.add(t4, e4);
        }
        remove(t4) {
          this.pageSet_.remove(this.pageSet_.items[t4]);
        }
        onPageAdd_(t4) {
          const e4 = t4.item;
          ot(this.view.itemsElement, e4.itemController.view.element, t4.index), e4.itemController.viewProps.set("parent", this.viewProps), this.rackController.rack.add(e4.contentController, t4.index), this.tab.add(e4.props.value("selected"));
        }
        onPageRemove_(t4) {
          const e4 = t4.item;
          at(e4.itemController.view.element), e4.itemController.viewProps.set("parent", null), this.rackController.rack.remove(e4.contentController), this.tab.remove(e4.props.value("selected"));
        }
      }
      const fe = { id: "tab", type: "blade", accept(t4) {
        const e4 = j, n3 = z(t4, { pages: e4.required.array(e4.required.object({ title: e4.required.string })), view: e4.required.constant("tab") });
        return n3 && 0 !== n3.pages.length ? { params: n3 } : null;
      }, controller(t4) {
        const e4 = new de(t4.document, { blade: t4.blade, viewProps: t4.viewProps });
        return t4.params.pages.forEach(((n3) => {
          const r3 = new ie(t4.document, { itemProps: O.fromObject({ selected: false, title: n3.title }), props: O.fromObject({ selected: false }) });
          e4.add(r3);
        })), e4;
      }, api: (t4) => t4.controller instanceof de ? new ae(t4.controller, t4.pool) : null };
      function he(t4, e4) {
        const n3 = t4.accept(e4.params);
        if (!n3) return null;
        const r3 = j.optional.boolean(e4.params.disabled).value, i3 = j.optional.boolean(e4.params.hidden).value;
        return t4.controller({ blade: gt(), document: e4.document, params: l(Object.assign(Object.assign({}, n3.params), { disabled: r3, hidden: i3 })), viewProps: V.create({ disabled: r3, hidden: i3 }) });
      }
      class pe {
        constructor() {
          this.disabled = false, this.emitter = new g();
        }
        dispose() {
        }
        tick() {
          this.disabled || this.emitter.emit("tick", { sender: this });
        }
      }
      class me {
        constructor(t4, e4) {
          this.disabled_ = false, this.timerId_ = null, this.onTick_ = this.onTick_.bind(this), this.doc_ = t4, this.emitter = new g(), this.interval_ = e4, this.setTimer_();
        }
        get disabled() {
          return this.disabled_;
        }
        set disabled(t4) {
          this.disabled_ = t4, this.disabled_ ? this.clearTimer_() : this.setTimer_();
        }
        dispose() {
          this.clearTimer_();
        }
        clearTimer_() {
          if (null === this.timerId_) return;
          const t4 = this.doc_.defaultView;
          t4 && t4.clearInterval(this.timerId_), this.timerId_ = null;
        }
        setTimer_() {
          if (this.clearTimer_(), this.interval_ <= 0) return;
          const t4 = this.doc_.defaultView;
          t4 && (this.timerId_ = t4.setInterval(this.onTick_, this.interval_));
        }
        onTick_() {
          this.disabled_ || this.emitter.emit("tick", { sender: this });
        }
      }
      class ge {
        constructor(t4) {
          this.onValueChange_ = this.onValueChange_.bind(this), this.reader = t4.reader, this.writer = t4.writer, this.emitter = new g(), this.value = t4.value, this.value.emitter.on("change", this.onValueChange_), this.target = t4.target, this.read();
        }
        read() {
          const t4 = this.target.read();
          void 0 !== t4 && (this.value.rawValue = this.reader(t4));
        }
        write_(t4) {
          this.writer(this.target, t4);
        }
        onValueChange_(t4) {
          this.write_(t4.rawValue), this.emitter.emit("change", { options: t4.options, rawValue: t4.rawValue, sender: this });
        }
      }
      function ve(t4, e4) {
        for (; t4.length < e4; ) t4.push(void 0);
      }
      function ye(t4) {
        const e4 = [];
        return ve(e4, t4), R(e4);
      }
      function be(t4) {
        const e4 = t4.indexOf(void 0);
        return l(e4 < 0 ? t4 : t4.slice(0, e4));
      }
      function _e(t4, e4) {
        const n3 = [...be(t4), e4];
        return n3.length > t4.length ? n3.splice(0, n3.length - t4.length) : ve(n3, t4.length), n3;
      }
      class we {
        constructor(t4) {
          this.onTick_ = this.onTick_.bind(this), this.reader_ = t4.reader, this.target = t4.target, this.emitter = new g(), this.value = t4.value, this.ticker = t4.ticker, this.ticker.emitter.on("tick", this.onTick_), this.read();
        }
        dispose() {
          this.ticker.dispose();
        }
        read() {
          const t4 = this.target.read();
          if (void 0 === t4) return;
          const e4 = this.value.rawValue, n3 = this.reader_(t4);
          this.value.rawValue = _e(e4, n3), this.emitter.emit("update", { rawValue: n3, sender: this });
        }
        onTick_(t4) {
          this.read();
        }
      }
      class Ae {
        constructor(t4) {
          this.constraints = t4;
        }
        constrain(t4) {
          return this.constraints.reduce(((t5, e4) => e4.constrain(t5)), t4);
        }
      }
      function Ee(t4, e4) {
        if (t4 instanceof e4) return t4;
        if (t4 instanceof Ae) {
          const n3 = t4.constraints.reduce(((t5, n4) => t5 || (n4 instanceof e4 ? n4 : null)), null);
          if (n3) return n3;
        }
        return null;
      }
      class xe {
        constructor(t4) {
          this.values = O.fromObject({ max: t4.max, min: t4.min });
        }
        constrain(t4) {
          const e4 = this.values.get("max"), n3 = this.values.get("min");
          return Math.min(Math.max(t4, n3), e4);
        }
      }
      class Se {
        constructor(t4) {
          this.values = O.fromObject({ options: t4 });
        }
        get options() {
          return this.values.get("options");
        }
        constrain(t4) {
          const e4 = this.values.get("options");
          return 0 === e4.length || e4.filter(((e5) => e5.value === t4)).length > 0 ? t4 : e4[0].value;
        }
      }
      class Te {
        constructor(t4) {
          this.values = O.fromObject({ max: t4.max, min: t4.min });
        }
        get maxValue() {
          return this.values.get("max");
        }
        get minValue() {
          return this.values.get("min");
        }
        constrain(t4) {
          const e4 = this.values.get("max"), n3 = this.values.get("min");
          let r3 = t4;
          return u(n3) || (r3 = Math.max(r3, n3)), u(e4) || (r3 = Math.min(r3, e4)), r3;
        }
      }
      class Ce {
        constructor(t4, e4 = 0) {
          this.step = t4, this.origin = e4;
        }
        constrain(t4) {
          const e4 = this.origin % this.step;
          return e4 + Math.round((t4 - e4) / this.step) * this.step;
        }
      }
      const Ie = y("lst");
      class ke {
        constructor(t4, e4) {
          this.onValueChange_ = this.onValueChange_.bind(this), this.props_ = e4.props, this.element = t4.createElement("div"), this.element.classList.add(Ie()), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("select");
          n3.classList.add(Ie("s")), e4.viewProps.bindDisabled(n3), this.element.appendChild(n3), this.selectElement = n3;
          const r3 = t4.createElement("div");
          r3.classList.add(Ie("m")), r3.appendChild(it(t4, "dropdown")), this.element.appendChild(r3), e4.value.emitter.on("change", this.onValueChange_), this.value_ = e4.value, A(this.props_, "options", ((e5) => {
            st(this.selectElement), e5.forEach(((e6) => {
              const n4 = t4.createElement("option");
              n4.textContent = e6.text, this.selectElement.appendChild(n4);
            })), this.update_();
          }));
        }
        update_() {
          const t4 = this.props_.get("options").map(((t5) => t5.value));
          this.selectElement.selectedIndex = t4.indexOf(this.value_.rawValue);
        }
        onValueChange_() {
          this.update_();
        }
      }
      class Pe {
        constructor(t4, e4) {
          this.onSelectChange_ = this.onSelectChange_.bind(this), this.props = e4.props, this.value = e4.value, this.viewProps = e4.viewProps, this.view = new ke(t4, { props: this.props, value: this.value, viewProps: this.viewProps }), this.view.selectElement.addEventListener("change", this.onSelectChange_);
        }
        onSelectChange_(t4) {
          const e4 = l(t4.currentTarget);
          this.value.rawValue = this.props.get("options")[e4.selectedIndex].value;
        }
      }
      const Re = y("pop");
      class Oe {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(Re()), e4.viewProps.bindClassModifiers(this.element), w(e4.shows, x(this.element, Re(void 0, "v")));
        }
      }
      class Me {
        constructor(t4, e4) {
          this.shows = R(false), this.viewProps = e4.viewProps, this.view = new Oe(t4, { shows: this.shows, viewProps: this.viewProps });
        }
      }
      const Le = y("txt");
      class De {
        constructor(t4, e4) {
          this.onChange_ = this.onChange_.bind(this), this.element = t4.createElement("div"), this.element.classList.add(Le()), e4.viewProps.bindClassModifiers(this.element), this.props_ = e4.props, this.props_.emitter.on("change", this.onChange_);
          const n3 = t4.createElement("input");
          n3.classList.add(Le("i")), n3.type = "text", e4.viewProps.bindDisabled(n3), this.element.appendChild(n3), this.inputElement = n3, e4.value.emitter.on("change", this.onChange_), this.value_ = e4.value, this.refresh();
        }
        refresh() {
          const t4 = this.props_.get("formatter");
          this.inputElement.value = t4(this.value_.rawValue);
        }
        onChange_() {
          this.refresh();
        }
      }
      class Ne {
        constructor(t4, e4) {
          this.onInputChange_ = this.onInputChange_.bind(this), this.parser_ = e4.parser, this.props = e4.props, this.value = e4.value, this.viewProps = e4.viewProps, this.view = new De(t4, { props: e4.props, value: this.value, viewProps: this.viewProps }), this.view.inputElement.addEventListener("change", this.onInputChange_);
        }
        onInputChange_(t4) {
          const e4 = l(t4.currentTarget).value, n3 = this.parser_(e4);
          u(n3) || (this.value.rawValue = n3), this.view.refresh();
        }
      }
      function Be(t4) {
        return String(t4);
      }
      function je(t4) {
        return "false" !== t4 && !!t4;
      }
      function ze(t4) {
        return Be(t4);
      }
      class Fe {
        constructor(t4) {
          this.text = t4;
        }
        evaluate() {
          return Number(this.text);
        }
        toString() {
          return this.text;
        }
      }
      const Ue = { "**": (t4, e4) => Math.pow(t4, e4), "*": (t4, e4) => t4 * e4, "/": (t4, e4) => t4 / e4, "%": (t4, e4) => t4 % e4, "+": (t4, e4) => t4 + e4, "-": (t4, e4) => t4 - e4, "<<": (t4, e4) => t4 << e4, ">>": (t4, e4) => t4 >> e4, ">>>": (t4, e4) => t4 >>> e4, "&": (t4, e4) => t4 & e4, "^": (t4, e4) => t4 ^ e4, "|": (t4, e4) => t4 | e4 };
      class qe {
        constructor(t4, e4, n3) {
          this.left = e4, this.operator = t4, this.right = n3;
        }
        evaluate() {
          const t4 = Ue[this.operator];
          if (!t4) throw new Error(`unexpected binary operator: '${this.operator}`);
          return t4(this.left.evaluate(), this.right.evaluate());
        }
        toString() {
          return ["b(", this.left.toString(), this.operator, this.right.toString(), ")"].join(" ");
        }
      }
      const Ge = { "+": (t4) => t4, "-": (t4) => -t4, "~": (t4) => ~t4 };
      class He {
        constructor(t4, e4) {
          this.operator = t4, this.expression = e4;
        }
        evaluate() {
          const t4 = Ge[this.operator];
          if (!t4) throw new Error(`unexpected unary operator: '${this.operator}`);
          return t4(this.expression.evaluate());
        }
        toString() {
          return ["u(", this.operator, this.expression.toString(), ")"].join(" ");
        }
      }
      function Ve(t4) {
        return (e4, n3) => {
          for (let r3 = 0; r3 < t4.length; r3++) {
            const i3 = t4[r3](e4, n3);
            if ("" !== i3) return i3;
          }
          return "";
        };
      }
      function Qe(t4, e4) {
        var n3;
        const r3 = t4.substr(e4).match(/^\s+/);
        return null !== (n3 = r3 && r3[0]) && void 0 !== n3 ? n3 : "";
      }
      function We(t4, e4) {
        const n3 = t4.substr(e4, 1);
        return n3.match(/^[1-9]$/) ? n3 : "";
      }
      function Ye(t4, e4) {
        var n3;
        const r3 = t4.substr(e4).match(/^[0-9]+/);
        return null !== (n3 = r3 && r3[0]) && void 0 !== n3 ? n3 : "";
      }
      function Ke(t4, e4) {
        const n3 = Ye(t4, e4);
        if ("" !== n3) return n3;
        const r3 = t4.substr(e4, 1);
        if ("-" !== r3 && "+" !== r3) return "";
        const i3 = Ye(t4, e4 += 1);
        return "" === i3 ? "" : r3 + i3;
      }
      function Xe(t4, e4) {
        const n3 = t4.substr(e4, 1);
        if (e4 += 1, "e" !== n3.toLowerCase()) return "";
        const r3 = Ke(t4, e4);
        return "" === r3 ? "" : n3 + r3;
      }
      function $e(t4, e4) {
        const n3 = t4.substr(e4, 1);
        if ("0" === n3) return n3;
        const r3 = We(t4, e4);
        return e4 += r3.length, "" === r3 ? "" : r3 + Ye(t4, e4);
      }
      function Ze(t4, e4) {
        const n3 = $e(t4, e4);
        if (e4 += n3.length, "" === n3) return "";
        const r3 = t4.substr(e4, 1);
        if (e4 += r3.length, "." !== r3) return "";
        const i3 = Ye(t4, e4);
        return n3 + r3 + i3 + Xe(t4, e4 += i3.length);
      }
      function Je(t4, e4) {
        const n3 = t4.substr(e4, 1);
        if (e4 += n3.length, "." !== n3) return "";
        const r3 = Ye(t4, e4);
        return e4 += r3.length, "" === r3 ? "" : n3 + r3 + Xe(t4, e4);
      }
      function tn(t4, e4) {
        const n3 = $e(t4, e4);
        return e4 += n3.length, "" === n3 ? "" : n3 + Xe(t4, e4);
      }
      const en = Ve([Ze, Je, tn]);
      function nn(t4, e4) {
        var n3;
        const r3 = t4.substr(e4).match(/^[01]+/);
        return null !== (n3 = r3 && r3[0]) && void 0 !== n3 ? n3 : "";
      }
      function rn(t4, e4) {
        const n3 = t4.substr(e4, 2);
        if (e4 += n3.length, "0b" !== n3.toLowerCase()) return "";
        const r3 = nn(t4, e4);
        return "" === r3 ? "" : n3 + r3;
      }
      function on(t4, e4) {
        var n3;
        const r3 = t4.substr(e4).match(/^[0-7]+/);
        return null !== (n3 = r3 && r3[0]) && void 0 !== n3 ? n3 : "";
      }
      function an(t4, e4) {
        const n3 = t4.substr(e4, 2);
        if (e4 += n3.length, "0o" !== n3.toLowerCase()) return "";
        const r3 = on(t4, e4);
        return "" === r3 ? "" : n3 + r3;
      }
      function sn(t4, e4) {
        var n3;
        const r3 = t4.substr(e4).match(/^[0-9a-f]+/i);
        return null !== (n3 = r3 && r3[0]) && void 0 !== n3 ? n3 : "";
      }
      function ln(t4, e4) {
        const n3 = t4.substr(e4, 2);
        if (e4 += n3.length, "0x" !== n3.toLowerCase()) return "";
        const r3 = sn(t4, e4);
        return "" === r3 ? "" : n3 + r3;
      }
      const un = Ve([rn, an, ln]), cn = Ve([un, en]);
      function dn(t4, e4) {
        const n3 = cn(t4, e4);
        return e4 += n3.length, "" === n3 ? null : { evaluable: new Fe(n3), cursor: e4 };
      }
      function fn(t4, e4) {
        const n3 = t4.substr(e4, 1);
        if (e4 += n3.length, "(" !== n3) return null;
        const r3 = yn(t4, e4);
        if (!r3) return null;
        e4 = r3.cursor, e4 += Qe(t4, e4).length;
        const i3 = t4.substr(e4, 1);
        return e4 += i3.length, ")" !== i3 ? null : { evaluable: r3.evaluable, cursor: e4 };
      }
      function hn(t4, e4) {
        var n3;
        return null !== (n3 = dn(t4, e4)) && void 0 !== n3 ? n3 : fn(t4, e4);
      }
      function pn(t4, e4) {
        const n3 = hn(t4, e4);
        if (n3) return n3;
        const r3 = t4.substr(e4, 1);
        if (e4 += r3.length, "+" !== r3 && "-" !== r3 && "~" !== r3) return null;
        const i3 = pn(t4, e4);
        return i3 ? { cursor: e4 = i3.cursor, evaluable: new He(r3, i3.evaluable) } : null;
      }
      function mn(t4, e4, n3) {
        n3 += Qe(e4, n3).length;
        const r3 = t4.filter(((t5) => e4.startsWith(t5, n3)))[0];
        return r3 ? (n3 += r3.length, { cursor: n3 += Qe(e4, n3).length, operator: r3 }) : null;
      }
      function gn(t4, e4) {
        return (n3, r3) => {
          const i3 = t4(n3, r3);
          if (!i3) return null;
          r3 = i3.cursor;
          let o2 = i3.evaluable;
          for (; ; ) {
            const i4 = mn(e4, n3, r3);
            if (!i4) break;
            r3 = i4.cursor;
            const a3 = t4(n3, r3);
            if (!a3) return null;
            r3 = a3.cursor, o2 = new qe(i4.operator, o2, a3.evaluable);
          }
          return o2 ? { cursor: r3, evaluable: o2 } : null;
        };
      }
      const vn = [["**"], ["*", "/", "%"], ["+", "-"], ["<<", ">>>", ">>"], ["&"], ["^"], ["|"]].reduce(((t4, e4) => gn(t4, e4)), pn);
      function yn(t4, e4) {
        return e4 += Qe(t4, e4).length, vn(t4, e4);
      }
      function bn(t4) {
        const e4 = yn(t4, 0);
        return e4 ? e4.cursor + Qe(t4, e4.cursor).length !== t4.length ? null : e4.evaluable : null;
      }
      function _n(t4) {
        var e4;
        const n3 = bn(t4);
        return null !== (e4 = null == n3 ? void 0 : n3.evaluate()) && void 0 !== e4 ? e4 : null;
      }
      function wn(t4) {
        if ("number" == typeof t4) return t4;
        if ("string" == typeof t4) {
          const e4 = _n(t4);
          if (!u(e4)) return e4;
        }
        return 0;
      }
      function An(t4) {
        return String(t4);
      }
      function En(t4) {
        return (e4) => e4.toFixed(Math.max(Math.min(t4, 20), 0));
      }
      const xn = En(0);
      function Sn(t4) {
        return xn(t4) + "%";
      }
      function Tn(t4) {
        return String(t4);
      }
      function Cn(t4) {
        return t4;
      }
      function In({ primary: t4, secondary: e4, forward: n3, backward: r3 }) {
        let i3 = false;
        function o2(t5) {
          i3 || (i3 = true, t5(), i3 = false);
        }
        t4.emitter.on("change", ((r4) => {
          o2((() => {
            e4.setRawValue(n3(t4, e4), r4.options);
          }));
        })), e4.emitter.on("change", ((i4) => {
          o2((() => {
            t4.setRawValue(r3(t4, e4), i4.options);
          })), o2((() => {
            e4.setRawValue(n3(t4, e4), i4.options);
          }));
        })), o2((() => {
          e4.setRawValue(n3(t4, e4), { forceEmit: false, last: true });
        }));
      }
      function kn(t4, e4) {
        const n3 = t4 * (e4.altKey ? 0.1 : 1) * (e4.shiftKey ? 10 : 1);
        return e4.upKey ? +n3 : e4.downKey ? -n3 : 0;
      }
      function Pn(t4) {
        return { altKey: t4.altKey, downKey: "ArrowDown" === t4.key, shiftKey: t4.shiftKey, upKey: "ArrowUp" === t4.key };
      }
      function Rn(t4) {
        return { altKey: t4.altKey, downKey: "ArrowLeft" === t4.key, shiftKey: t4.shiftKey, upKey: "ArrowRight" === t4.key };
      }
      function On(t4) {
        return "ArrowUp" === t4 || "ArrowDown" === t4;
      }
      function Mn(t4) {
        return On(t4) || "ArrowLeft" === t4 || "ArrowRight" === t4;
      }
      function Ln(t4, e4) {
        var n3, r3;
        const i3 = e4.ownerDocument.defaultView, o2 = e4.getBoundingClientRect();
        return { x: t4.pageX - ((null !== (n3 = i3 && i3.scrollX) && void 0 !== n3 ? n3 : 0) + o2.left), y: t4.pageY - ((null !== (r3 = i3 && i3.scrollY) && void 0 !== r3 ? r3 : 0) + o2.top) };
      }
      class Dn {
        constructor(t4) {
          this.lastTouch_ = null, this.onDocumentMouseMove_ = this.onDocumentMouseMove_.bind(this), this.onDocumentMouseUp_ = this.onDocumentMouseUp_.bind(this), this.onMouseDown_ = this.onMouseDown_.bind(this), this.onTouchEnd_ = this.onTouchEnd_.bind(this), this.onTouchMove_ = this.onTouchMove_.bind(this), this.onTouchStart_ = this.onTouchStart_.bind(this), this.elem_ = t4, this.emitter = new g(), t4.addEventListener("touchstart", this.onTouchStart_, { passive: false }), t4.addEventListener("touchmove", this.onTouchMove_, { passive: true }), t4.addEventListener("touchend", this.onTouchEnd_), t4.addEventListener("mousedown", this.onMouseDown_);
        }
        computePosition_(t4) {
          const e4 = this.elem_.getBoundingClientRect();
          return { bounds: { width: e4.width, height: e4.height }, point: t4 ? { x: t4.x, y: t4.y } : null };
        }
        onMouseDown_(t4) {
          var e4;
          t4.preventDefault(), null === (e4 = t4.currentTarget) || void 0 === e4 || e4.focus();
          const n3 = this.elem_.ownerDocument;
          n3.addEventListener("mousemove", this.onDocumentMouseMove_), n3.addEventListener("mouseup", this.onDocumentMouseUp_), this.emitter.emit("down", { altKey: t4.altKey, data: this.computePosition_(Ln(t4, this.elem_)), sender: this, shiftKey: t4.shiftKey });
        }
        onDocumentMouseMove_(t4) {
          this.emitter.emit("move", { altKey: t4.altKey, data: this.computePosition_(Ln(t4, this.elem_)), sender: this, shiftKey: t4.shiftKey });
        }
        onDocumentMouseUp_(t4) {
          const e4 = this.elem_.ownerDocument;
          e4.removeEventListener("mousemove", this.onDocumentMouseMove_), e4.removeEventListener("mouseup", this.onDocumentMouseUp_), this.emitter.emit("up", { altKey: t4.altKey, data: this.computePosition_(Ln(t4, this.elem_)), sender: this, shiftKey: t4.shiftKey });
        }
        onTouchStart_(t4) {
          t4.preventDefault();
          const e4 = t4.targetTouches.item(0), n3 = this.elem_.getBoundingClientRect();
          this.emitter.emit("down", { altKey: t4.altKey, data: this.computePosition_(e4 ? { x: e4.clientX - n3.left, y: e4.clientY - n3.top } : void 0), sender: this, shiftKey: t4.shiftKey }), this.lastTouch_ = e4;
        }
        onTouchMove_(t4) {
          const e4 = t4.targetTouches.item(0), n3 = this.elem_.getBoundingClientRect();
          this.emitter.emit("move", { altKey: t4.altKey, data: this.computePosition_(e4 ? { x: e4.clientX - n3.left, y: e4.clientY - n3.top } : void 0), sender: this, shiftKey: t4.shiftKey }), this.lastTouch_ = e4;
        }
        onTouchEnd_(t4) {
          var e4;
          const n3 = null !== (e4 = t4.targetTouches.item(0)) && void 0 !== e4 ? e4 : this.lastTouch_, r3 = this.elem_.getBoundingClientRect();
          this.emitter.emit("up", { altKey: t4.altKey, data: this.computePosition_(n3 ? { x: n3.clientX - r3.left, y: n3.clientY - r3.top } : void 0), sender: this, shiftKey: t4.shiftKey });
        }
      }
      function Nn(t4, e4, n3, r3, i3) {
        return r3 + (t4 - e4) / (n3 - e4) * (i3 - r3);
      }
      function Bn(t4) {
        return String(t4.toFixed(10)).split(".")[1].replace(/0+$/, "").length;
      }
      function jn(t4, e4, n3) {
        return Math.min(Math.max(t4, e4), n3);
      }
      function zn(t4, e4) {
        return (t4 % e4 + e4) % e4;
      }
      const Fn = y("txt");
      class Un {
        constructor(t4, e4) {
          this.onChange_ = this.onChange_.bind(this), this.props_ = e4.props, this.props_.emitter.on("change", this.onChange_), this.element = t4.createElement("div"), this.element.classList.add(Fn(), Fn(void 0, "num")), e4.arrayPosition && this.element.classList.add(Fn(void 0, e4.arrayPosition)), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("input");
          n3.classList.add(Fn("i")), n3.type = "text", e4.viewProps.bindDisabled(n3), this.element.appendChild(n3), this.inputElement = n3, this.onDraggingChange_ = this.onDraggingChange_.bind(this), this.dragging_ = e4.dragging, this.dragging_.emitter.on("change", this.onDraggingChange_), this.element.classList.add(Fn()), this.inputElement.classList.add(Fn("i"));
          const r3 = t4.createElement("div");
          r3.classList.add(Fn("k")), this.element.appendChild(r3), this.knobElement = r3;
          const i3 = t4.createElementNS(X, "svg");
          i3.classList.add(Fn("g")), this.knobElement.appendChild(i3);
          const o2 = t4.createElementNS(X, "path");
          o2.classList.add(Fn("gb")), i3.appendChild(o2), this.guideBodyElem_ = o2;
          const a3 = t4.createElementNS(X, "path");
          a3.classList.add(Fn("gh")), i3.appendChild(a3), this.guideHeadElem_ = a3;
          const s3 = t4.createElement("div");
          s3.classList.add(y("tt")()), this.knobElement.appendChild(s3), this.tooltipElem_ = s3, e4.value.emitter.on("change", this.onChange_), this.value = e4.value, this.refresh();
        }
        onDraggingChange_(t4) {
          if (null === t4.rawValue) return void this.element.classList.remove(Fn(void 0, "drg"));
          this.element.classList.add(Fn(void 0, "drg"));
          const e4 = t4.rawValue / this.props_.get("draggingScale"), n3 = e4 + (e4 > 0 ? -1 : e4 < 0 ? 1 : 0), r3 = jn(-n3, -4, 4);
          this.guideHeadElem_.setAttributeNS(null, "d", [`M ${n3 + r3},0 L${n3},4 L${n3 + r3},8`, `M ${e4},-1 L${e4},9`].join(" ")), this.guideBodyElem_.setAttributeNS(null, "d", `M 0,4 L${e4},4`);
          const i3 = this.props_.get("formatter");
          this.tooltipElem_.textContent = i3(this.value.rawValue), this.tooltipElem_.style.left = `${e4}px`;
        }
        refresh() {
          const t4 = this.props_.get("formatter");
          this.inputElement.value = t4(this.value.rawValue);
        }
        onChange_() {
          this.refresh();
        }
      }
      class qn {
        constructor(t4, e4) {
          var n3;
          this.originRawValue_ = 0, this.onInputChange_ = this.onInputChange_.bind(this), this.onInputKeyDown_ = this.onInputKeyDown_.bind(this), this.onInputKeyUp_ = this.onInputKeyUp_.bind(this), this.onPointerDown_ = this.onPointerDown_.bind(this), this.onPointerMove_ = this.onPointerMove_.bind(this), this.onPointerUp_ = this.onPointerUp_.bind(this), this.baseStep_ = e4.baseStep, this.parser_ = e4.parser, this.props = e4.props, this.sliderProps_ = null !== (n3 = e4.sliderProps) && void 0 !== n3 ? n3 : null, this.value = e4.value, this.viewProps = e4.viewProps, this.dragging_ = R(null), this.view = new Un(t4, { arrayPosition: e4.arrayPosition, dragging: this.dragging_, props: this.props, value: this.value, viewProps: this.viewProps }), this.view.inputElement.addEventListener("change", this.onInputChange_), this.view.inputElement.addEventListener("keydown", this.onInputKeyDown_), this.view.inputElement.addEventListener("keyup", this.onInputKeyUp_);
          const r3 = new Dn(this.view.knobElement);
          r3.emitter.on("down", this.onPointerDown_), r3.emitter.on("move", this.onPointerMove_), r3.emitter.on("up", this.onPointerUp_);
        }
        constrainValue_(t4) {
          var e4, n3;
          const r3 = null === (e4 = this.sliderProps_) || void 0 === e4 ? void 0 : e4.get("minValue"), i3 = null === (n3 = this.sliderProps_) || void 0 === n3 ? void 0 : n3.get("maxValue");
          let o2 = t4;
          return void 0 !== r3 && (o2 = Math.max(o2, r3)), void 0 !== i3 && (o2 = Math.min(o2, i3)), o2;
        }
        onInputChange_(t4) {
          const e4 = l(t4.currentTarget).value, n3 = this.parser_(e4);
          u(n3) || (this.value.rawValue = this.constrainValue_(n3)), this.view.refresh();
        }
        onInputKeyDown_(t4) {
          const e4 = kn(this.baseStep_, Pn(t4));
          0 !== e4 && this.value.setRawValue(this.constrainValue_(this.value.rawValue + e4), { forceEmit: false, last: false });
        }
        onInputKeyUp_(t4) {
          0 !== kn(this.baseStep_, Pn(t4)) && this.value.setRawValue(this.value.rawValue, { forceEmit: true, last: true });
        }
        onPointerDown_() {
          this.originRawValue_ = this.value.rawValue, this.dragging_.rawValue = 0;
        }
        computeDraggingValue_(t4) {
          if (!t4.point) return null;
          const e4 = t4.point.x - t4.bounds.width / 2;
          return this.constrainValue_(this.originRawValue_ + e4 * this.props.get("draggingScale"));
        }
        onPointerMove_(t4) {
          const e4 = this.computeDraggingValue_(t4.data);
          null !== e4 && (this.value.setRawValue(e4, { forceEmit: false, last: false }), this.dragging_.rawValue = this.value.rawValue - this.originRawValue_);
        }
        onPointerUp_(t4) {
          const e4 = this.computeDraggingValue_(t4.data);
          null !== e4 && (this.value.setRawValue(e4, { forceEmit: true, last: true }), this.dragging_.rawValue = null);
        }
      }
      const Gn = y("sld");
      class Hn {
        constructor(t4, e4) {
          this.onChange_ = this.onChange_.bind(this), this.props_ = e4.props, this.props_.emitter.on("change", this.onChange_), this.element = t4.createElement("div"), this.element.classList.add(Gn()), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("div");
          n3.classList.add(Gn("t")), e4.viewProps.bindTabIndex(n3), this.element.appendChild(n3), this.trackElement = n3;
          const r3 = t4.createElement("div");
          r3.classList.add(Gn("k")), this.trackElement.appendChild(r3), this.knobElement = r3, e4.value.emitter.on("change", this.onChange_), this.value = e4.value, this.update_();
        }
        update_() {
          const t4 = jn(Nn(this.value.rawValue, this.props_.get("minValue"), this.props_.get("maxValue"), 0, 100), 0, 100);
          this.knobElement.style.width = `${t4}%`;
        }
        onChange_() {
          this.update_();
        }
      }
      class Vn {
        constructor(t4, e4) {
          this.onKeyDown_ = this.onKeyDown_.bind(this), this.onKeyUp_ = this.onKeyUp_.bind(this), this.onPointerDownOrMove_ = this.onPointerDownOrMove_.bind(this), this.onPointerUp_ = this.onPointerUp_.bind(this), this.baseStep_ = e4.baseStep, this.value = e4.value, this.viewProps = e4.viewProps, this.props = e4.props, this.view = new Hn(t4, { props: this.props, value: this.value, viewProps: this.viewProps }), this.ptHandler_ = new Dn(this.view.trackElement), this.ptHandler_.emitter.on("down", this.onPointerDownOrMove_), this.ptHandler_.emitter.on("move", this.onPointerDownOrMove_), this.ptHandler_.emitter.on("up", this.onPointerUp_), this.view.trackElement.addEventListener("keydown", this.onKeyDown_), this.view.trackElement.addEventListener("keyup", this.onKeyUp_);
        }
        handlePointerEvent_(t4, e4) {
          t4.point && this.value.setRawValue(Nn(jn(t4.point.x, 0, t4.bounds.width), 0, t4.bounds.width, this.props.get("minValue"), this.props.get("maxValue")), e4);
        }
        onPointerDownOrMove_(t4) {
          this.handlePointerEvent_(t4.data, { forceEmit: false, last: false });
        }
        onPointerUp_(t4) {
          this.handlePointerEvent_(t4.data, { forceEmit: true, last: true });
        }
        onKeyDown_(t4) {
          const e4 = kn(this.baseStep_, Rn(t4));
          0 !== e4 && this.value.setRawValue(this.value.rawValue + e4, { forceEmit: false, last: false });
        }
        onKeyUp_(t4) {
          0 !== kn(this.baseStep_, Rn(t4)) && this.value.setRawValue(this.value.rawValue, { forceEmit: true, last: true });
        }
      }
      const Qn = y("sldtxt");
      class Wn {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(Qn());
          const n3 = t4.createElement("div");
          n3.classList.add(Qn("s")), this.sliderView_ = e4.sliderView, n3.appendChild(this.sliderView_.element), this.element.appendChild(n3);
          const r3 = t4.createElement("div");
          r3.classList.add(Qn("t")), this.textView_ = e4.textView, r3.appendChild(this.textView_.element), this.element.appendChild(r3);
        }
      }
      class Yn {
        constructor(t4, e4) {
          this.value = e4.value, this.viewProps = e4.viewProps, this.sliderC_ = new Vn(t4, { baseStep: e4.baseStep, props: e4.sliderProps, value: e4.value, viewProps: this.viewProps }), this.textC_ = new qn(t4, { baseStep: e4.baseStep, parser: e4.parser, props: e4.textProps, sliderProps: e4.sliderProps, value: e4.value, viewProps: e4.viewProps }), this.view = new Wn(t4, { sliderView: this.sliderC_.view, textView: this.textC_.view });
        }
        get sliderController() {
          return this.sliderC_;
        }
        get textController() {
          return this.textC_;
        }
      }
      function Kn(t4, e4) {
        t4.write(e4);
      }
      function Xn(t4) {
        const e4 = j;
        return Array.isArray(t4) ? e4.required.array(e4.required.object({ text: e4.required.string, value: e4.required.raw }))(t4).value : "object" == typeof t4 ? e4.required.raw(t4).value : void 0;
      }
      function $n(t4) {
        if ("inline" === t4 || "popup" === t4) return t4;
      }
      function Zn(t4) {
        const e4 = j;
        return e4.required.object({ max: e4.optional.number, min: e4.optional.number, step: e4.optional.number })(t4).value;
      }
      function Jn(t4) {
        if (Array.isArray(t4)) return t4;
        const e4 = [];
        return Object.keys(t4).forEach(((n3) => {
          e4.push({ text: n3, value: t4[n3] });
        })), e4;
      }
      function tr(t4) {
        return u(t4) ? null : new Se(Jn(l(t4)));
      }
      function er(t4) {
        const e4 = t4 ? Ee(t4, Ce) : null;
        return e4 ? e4.step : null;
      }
      function nr(t4, e4) {
        const n3 = t4 && Ee(t4, Ce);
        return n3 ? Bn(n3.step) : Math.max(Bn(e4), 2);
      }
      function rr(t4) {
        const e4 = er(t4);
        return null != e4 ? e4 : 1;
      }
      function ir(t4, e4) {
        var n3;
        const r3 = t4 && Ee(t4, Ce), i3 = Math.abs(null !== (n3 = null == r3 ? void 0 : r3.step) && void 0 !== n3 ? n3 : e4);
        return 0 === i3 ? 0.1 : Math.pow(10, Math.floor(Math.log10(i3)) - 1);
      }
      const or = y("ckb");
      class ar {
        constructor(t4, e4) {
          this.onValueChange_ = this.onValueChange_.bind(this), this.element = t4.createElement("div"), this.element.classList.add(or()), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("label");
          n3.classList.add(or("l")), this.element.appendChild(n3);
          const r3 = t4.createElement("input");
          r3.classList.add(or("i")), r3.type = "checkbox", n3.appendChild(r3), this.inputElement = r3, e4.viewProps.bindDisabled(this.inputElement);
          const i3 = t4.createElement("div");
          i3.classList.add(or("w")), n3.appendChild(i3);
          const o2 = it(t4, "check");
          i3.appendChild(o2), e4.value.emitter.on("change", this.onValueChange_), this.value = e4.value, this.update_();
        }
        update_() {
          this.inputElement.checked = this.value.rawValue;
        }
        onValueChange_() {
          this.update_();
        }
      }
      class sr {
        constructor(t4, e4) {
          this.onInputChange_ = this.onInputChange_.bind(this), this.value = e4.value, this.viewProps = e4.viewProps, this.view = new ar(t4, { value: this.value, viewProps: this.viewProps }), this.view.inputElement.addEventListener("change", this.onInputChange_);
        }
        onInputChange_(t4) {
          const e4 = l(t4.currentTarget);
          this.value.rawValue = e4.checked;
        }
      }
      function lr(t4) {
        const e4 = [], n3 = tr(t4.options);
        return n3 && e4.push(n3), new Ae(e4);
      }
      const ur = { id: "input-bool", type: "input", accept: (t4, e4) => {
        if ("boolean" != typeof t4) return null;
        const n3 = z(e4, { options: j.optional.custom(Xn) });
        return n3 ? { initialValue: t4, params: n3 } : null;
      }, binding: { reader: (t4) => je, constraint: (t4) => lr(t4.params), writer: (t4) => Kn }, controller: (t4) => {
        const e4 = t4.document, n3 = t4.value, r3 = t4.constraint, i3 = r3 && Ee(r3, Se);
        return i3 ? new Pe(e4, { props: new O({ options: i3.values.value("options") }), value: n3, viewProps: t4.viewProps }) : new sr(e4, { value: n3, viewProps: t4.viewProps });
      } }, cr = y("col");
      class dr {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(cr()), e4.foldable.bindExpandedClass(this.element, cr(void 0, "expanded")), A(e4.foldable, "completed", x(this.element, cr(void 0, "cpl")));
          const n3 = t4.createElement("div");
          n3.classList.add(cr("h")), this.element.appendChild(n3);
          const r3 = t4.createElement("div");
          r3.classList.add(cr("s")), n3.appendChild(r3), this.swatchElement = r3;
          const i3 = t4.createElement("div");
          if (i3.classList.add(cr("t")), n3.appendChild(i3), this.textElement = i3, "inline" === e4.pickerLayout) {
            const e5 = t4.createElement("div");
            e5.classList.add(cr("p")), this.element.appendChild(e5), this.pickerElement = e5;
          } else this.pickerElement = null;
        }
      }
      function fr(t4, e4, n3) {
        const r3 = jn(t4 / 255, 0, 1), i3 = jn(e4 / 255, 0, 1), o2 = jn(n3 / 255, 0, 1), a3 = Math.max(r3, i3, o2), s3 = Math.min(r3, i3, o2), l2 = a3 - s3;
        let u2 = 0, c2 = 0;
        const d2 = (s3 + a3) / 2;
        return 0 !== l2 && (c2 = l2 / (1 - Math.abs(a3 + s3 - 1)), u2 = r3 === a3 ? (i3 - o2) / l2 : i3 === a3 ? 2 + (o2 - r3) / l2 : 4 + (r3 - i3) / l2, u2 = u2 / 6 + (u2 < 0 ? 1 : 0)), [360 * u2, 100 * c2, 100 * d2];
      }
      function hr(t4, e4, n3) {
        const r3 = (t4 % 360 + 360) % 360, i3 = jn(e4 / 100, 0, 1), o2 = jn(n3 / 100, 0, 1), a3 = (1 - Math.abs(2 * o2 - 1)) * i3, s3 = a3 * (1 - Math.abs(r3 / 60 % 2 - 1)), l2 = o2 - a3 / 2;
        let u2, c2, d2;
        return [u2, c2, d2] = r3 >= 0 && r3 < 60 ? [a3, s3, 0] : r3 >= 60 && r3 < 120 ? [s3, a3, 0] : r3 >= 120 && r3 < 180 ? [0, a3, s3] : r3 >= 180 && r3 < 240 ? [0, s3, a3] : r3 >= 240 && r3 < 300 ? [s3, 0, a3] : [a3, 0, s3], [255 * (u2 + l2), 255 * (c2 + l2), 255 * (d2 + l2)];
      }
      function pr(t4, e4, n3) {
        const r3 = jn(t4 / 255, 0, 1), i3 = jn(e4 / 255, 0, 1), o2 = jn(n3 / 255, 0, 1), a3 = Math.max(r3, i3, o2), s3 = a3 - Math.min(r3, i3, o2);
        let l2;
        return l2 = 0 === s3 ? 0 : a3 === r3 ? ((i3 - o2) / s3 % 6 + 6) % 6 * 60 : a3 === i3 ? 60 * ((o2 - r3) / s3 + 2) : 60 * ((r3 - i3) / s3 + 4), [l2, 100 * (0 === a3 ? 0 : s3 / a3), 100 * a3];
      }
      function mr(t4, e4, n3) {
        const r3 = zn(t4, 360), i3 = jn(e4 / 100, 0, 1), o2 = jn(n3 / 100, 0, 1), a3 = o2 * i3, s3 = a3 * (1 - Math.abs(r3 / 60 % 2 - 1)), l2 = o2 - a3;
        let u2, c2, d2;
        return [u2, c2, d2] = r3 >= 0 && r3 < 60 ? [a3, s3, 0] : r3 >= 60 && r3 < 120 ? [s3, a3, 0] : r3 >= 120 && r3 < 180 ? [0, a3, s3] : r3 >= 180 && r3 < 240 ? [0, s3, a3] : r3 >= 240 && r3 < 300 ? [s3, 0, a3] : [a3, 0, s3], [255 * (u2 + l2), 255 * (c2 + l2), 255 * (d2 + l2)];
      }
      function gr(t4, e4, n3) {
        const r3 = n3 + e4 * (100 - Math.abs(2 * n3 - 100)) / 200;
        return [t4, 0 !== r3 ? e4 * (100 - Math.abs(2 * n3 - 100)) / r3 : 0, n3 + e4 * (100 - Math.abs(2 * n3 - 100)) / 200];
      }
      function vr(t4, e4, n3) {
        const r3 = 100 - Math.abs(n3 * (200 - e4) / 100 - 100);
        return [t4, 0 !== r3 ? e4 * n3 / r3 : 0, n3 * (200 - e4) / 200];
      }
      function yr(t4) {
        return [t4[0], t4[1], t4[2]];
      }
      function br(t4, e4) {
        return [t4[0], t4[1], t4[2], e4];
      }
      const _r = { hsl: { hsl: (t4, e4, n3) => [t4, e4, n3], hsv: gr, rgb: hr }, hsv: { hsl: vr, hsv: (t4, e4, n3) => [t4, e4, n3], rgb: mr }, rgb: { hsl: fr, hsv: pr, rgb: (t4, e4, n3) => [t4, e4, n3] } };
      function wr(t4, e4) {
        return ["float" === e4 ? 1 : "rgb" === t4 ? 255 : 360, "float" === e4 ? 1 : "rgb" === t4 ? 255 : 100, "float" === e4 ? 1 : "rgb" === t4 ? 255 : 100];
      }
      function Ar(t4, e4) {
        return t4 === e4 ? e4 : zn(t4, e4);
      }
      function Er(t4, e4, n3) {
        var r3;
        const i3 = wr(e4, n3);
        return ["rgb" === e4 ? jn(t4[0], 0, i3[0]) : Ar(t4[0], i3[0]), jn(t4[1], 0, i3[1]), jn(t4[2], 0, i3[2]), jn(null !== (r3 = t4[3]) && void 0 !== r3 ? r3 : 1, 0, 1)];
      }
      function xr(t4, e4, n3, r3) {
        const i3 = wr(e4, n3), o2 = wr(e4, r3);
        return t4.map(((t5, e5) => t5 / i3[e5] * o2[e5]));
      }
      function Sr(t4, e4, n3) {
        const r3 = xr(t4, e4.mode, e4.type, "int");
        return xr(_r[e4.mode][n3.mode](...r3), n3.mode, "int", n3.type);
      }
      function Tr(t4, e4) {
        return "object" == typeof t4 && !u(t4) && e4 in t4 && "number" == typeof t4[e4];
      }
      class Cr {
        static black(t4 = "int") {
          return new Cr([0, 0, 0], "rgb", t4);
        }
        static fromObject(t4, e4 = "int") {
          const n3 = "a" in t4 ? [t4.r, t4.g, t4.b, t4.a] : [t4.r, t4.g, t4.b];
          return new Cr(n3, "rgb", e4);
        }
        static toRgbaObject(t4, e4 = "int") {
          return t4.toRgbaObject(e4);
        }
        static isRgbColorObject(t4) {
          return Tr(t4, "r") && Tr(t4, "g") && Tr(t4, "b");
        }
        static isRgbaColorObject(t4) {
          return this.isRgbColorObject(t4) && Tr(t4, "a");
        }
        static isColorObject(t4) {
          return this.isRgbColorObject(t4);
        }
        static equals(t4, e4) {
          if (t4.mode !== e4.mode) return false;
          const n3 = t4.comps_, r3 = e4.comps_;
          for (let t5 = 0; t5 < n3.length; t5++) if (n3[t5] !== r3[t5]) return false;
          return true;
        }
        constructor(t4, e4, n3 = "int") {
          this.mode = e4, this.type = n3, this.comps_ = Er(t4, e4, n3);
        }
        getComponents(t4, e4 = "int") {
          return br(Sr(yr(this.comps_), { mode: this.mode, type: this.type }, { mode: null != t4 ? t4 : this.mode, type: e4 }), this.comps_[3]);
        }
        toRgbaObject(t4 = "int") {
          const e4 = this.getComponents("rgb", t4);
          return { r: e4[0], g: e4[1], b: e4[2], a: e4[3] };
        }
      }
      const Ir = y("colp");
      class kr {
        constructor(t4, e4) {
          this.alphaViews_ = null, this.element = t4.createElement("div"), this.element.classList.add(Ir()), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("div");
          n3.classList.add(Ir("hsv"));
          const r3 = t4.createElement("div");
          r3.classList.add(Ir("sv")), this.svPaletteView_ = e4.svPaletteView, r3.appendChild(this.svPaletteView_.element), n3.appendChild(r3);
          const i3 = t4.createElement("div");
          i3.classList.add(Ir("h")), this.hPaletteView_ = e4.hPaletteView, i3.appendChild(this.hPaletteView_.element), n3.appendChild(i3), this.element.appendChild(n3);
          const o2 = t4.createElement("div");
          if (o2.classList.add(Ir("rgb")), this.textView_ = e4.textView, o2.appendChild(this.textView_.element), this.element.appendChild(o2), e4.alphaViews) {
            this.alphaViews_ = { palette: e4.alphaViews.palette, text: e4.alphaViews.text };
            const n4 = t4.createElement("div");
            n4.classList.add(Ir("a"));
            const r4 = t4.createElement("div");
            r4.classList.add(Ir("ap")), r4.appendChild(this.alphaViews_.palette.element), n4.appendChild(r4);
            const i4 = t4.createElement("div");
            i4.classList.add(Ir("at")), i4.appendChild(this.alphaViews_.text.element), n4.appendChild(i4), this.element.appendChild(n4);
          }
        }
        get allFocusableElements() {
          const t4 = [this.svPaletteView_.element, this.hPaletteView_.element, this.textView_.modeSelectElement, ...this.textView_.textViews.map(((t5) => t5.inputElement))];
          return this.alphaViews_ && t4.push(this.alphaViews_.palette.element, this.alphaViews_.text.inputElement), t4;
        }
      }
      function Pr(t4) {
        return "int" === t4 ? "int" : "float" === t4 ? "float" : void 0;
      }
      function Rr(t4) {
        const e4 = j;
        return z(t4, { alpha: e4.optional.boolean, color: e4.optional.object({ alpha: e4.optional.boolean, type: e4.optional.custom(Pr) }), expanded: e4.optional.boolean, picker: e4.optional.custom($n) });
      }
      function Or(t4) {
        return t4 ? 0.1 : 1;
      }
      function Mr(t4) {
        var e4;
        return null === (e4 = t4.color) || void 0 === e4 ? void 0 : e4.type;
      }
      function Lr(t4, e4) {
        return t4.alpha === e4.alpha && t4.mode === e4.mode && t4.notation === e4.notation && t4.type === e4.type;
      }
      function Dr(t4, e4) {
        const n3 = t4.match(/^(.+)%$/);
        return n3 ? Math.min(0.01 * parseFloat(n3[1]) * e4, e4) : Math.min(parseFloat(t4), e4);
      }
      const Nr = { deg: (t4) => t4, grad: (t4) => 360 * t4 / 400, rad: (t4) => 360 * t4 / (2 * Math.PI), turn: (t4) => 360 * t4 };
      function Br(t4) {
        const e4 = t4.match(/^([0-9.]+?)(deg|grad|rad|turn)$/);
        if (!e4) return parseFloat(t4);
        const n3 = parseFloat(e4[1]), r3 = e4[2];
        return Nr[r3](n3);
      }
      function jr(t4) {
        const e4 = t4.match(/^rgb\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);
        if (!e4) return null;
        const n3 = [Dr(e4[1], 255), Dr(e4[2], 255), Dr(e4[3], 255)];
        return isNaN(n3[0]) || isNaN(n3[1]) || isNaN(n3[2]) ? null : n3;
      }
      function zr(t4) {
        return (e4) => {
          const n3 = jr(e4);
          return n3 ? new Cr(n3, "rgb", t4) : null;
        };
      }
      function Fr(t4) {
        const e4 = t4.match(/^rgba\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);
        if (!e4) return null;
        const n3 = [Dr(e4[1], 255), Dr(e4[2], 255), Dr(e4[3], 255), Dr(e4[4], 1)];
        return isNaN(n3[0]) || isNaN(n3[1]) || isNaN(n3[2]) || isNaN(n3[3]) ? null : n3;
      }
      function Ur(t4) {
        return (e4) => {
          const n3 = Fr(e4);
          return n3 ? new Cr(n3, "rgb", t4) : null;
        };
      }
      function qr(t4) {
        const e4 = t4.match(/^hsl\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);
        if (!e4) return null;
        const n3 = [Br(e4[1]), Dr(e4[2], 100), Dr(e4[3], 100)];
        return isNaN(n3[0]) || isNaN(n3[1]) || isNaN(n3[2]) ? null : n3;
      }
      function Gr(t4) {
        return (e4) => {
          const n3 = qr(e4);
          return n3 ? new Cr(n3, "hsl", t4) : null;
        };
      }
      function Hr(t4) {
        const e4 = t4.match(/^hsla\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);
        if (!e4) return null;
        const n3 = [Br(e4[1]), Dr(e4[2], 100), Dr(e4[3], 100), Dr(e4[4], 1)];
        return isNaN(n3[0]) || isNaN(n3[1]) || isNaN(n3[2]) || isNaN(n3[3]) ? null : n3;
      }
      function Vr(t4) {
        return (e4) => {
          const n3 = Hr(e4);
          return n3 ? new Cr(n3, "hsl", t4) : null;
        };
      }
      function Qr(t4) {
        const e4 = t4.match(/^#([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);
        if (e4) return [parseInt(e4[1] + e4[1], 16), parseInt(e4[2] + e4[2], 16), parseInt(e4[3] + e4[3], 16)];
        const n3 = t4.match(/^(?:#|0x)([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/);
        return n3 ? [parseInt(n3[1], 16), parseInt(n3[2], 16), parseInt(n3[3], 16)] : null;
      }
      function Wr(t4) {
        const e4 = Qr(t4);
        return e4 ? new Cr(e4, "rgb", "int") : null;
      }
      function Yr(t4) {
        const e4 = t4.match(/^#?([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);
        if (e4) return [parseInt(e4[1] + e4[1], 16), parseInt(e4[2] + e4[2], 16), parseInt(e4[3] + e4[3], 16), Nn(parseInt(e4[4] + e4[4], 16), 0, 255, 0, 1)];
        const n3 = t4.match(/^(?:#|0x)?([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/);
        return n3 ? [parseInt(n3[1], 16), parseInt(n3[2], 16), parseInt(n3[3], 16), Nn(parseInt(n3[4], 16), 0, 255, 0, 1)] : null;
      }
      function Kr(t4) {
        const e4 = Yr(t4);
        return e4 ? new Cr(e4, "rgb", "int") : null;
      }
      function Xr(t4) {
        const e4 = t4.match(/^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/);
        if (!e4) return null;
        const n3 = [parseFloat(e4[1]), parseFloat(e4[2]), parseFloat(e4[3])];
        return isNaN(n3[0]) || isNaN(n3[1]) || isNaN(n3[2]) ? null : n3;
      }
      function $r(t4) {
        return (e4) => {
          const n3 = Xr(e4);
          return n3 ? new Cr(n3, "rgb", t4) : null;
        };
      }
      function Zr(t4) {
        const e4 = t4.match(/^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*a\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/);
        if (!e4) return null;
        const n3 = [parseFloat(e4[1]), parseFloat(e4[2]), parseFloat(e4[3]), parseFloat(e4[4])];
        return isNaN(n3[0]) || isNaN(n3[1]) || isNaN(n3[2]) || isNaN(n3[3]) ? null : n3;
      }
      function Jr(t4) {
        return (e4) => {
          const n3 = Zr(e4);
          return n3 ? new Cr(n3, "rgb", t4) : null;
        };
      }
      const ti = [{ parser: Qr, result: { alpha: false, mode: "rgb", notation: "hex" } }, { parser: Yr, result: { alpha: true, mode: "rgb", notation: "hex" } }, { parser: jr, result: { alpha: false, mode: "rgb", notation: "func" } }, { parser: Fr, result: { alpha: true, mode: "rgb", notation: "func" } }, { parser: qr, result: { alpha: false, mode: "hsl", notation: "func" } }, { parser: Hr, result: { alpha: true, mode: "hsl", notation: "func" } }, { parser: Xr, result: { alpha: false, mode: "rgb", notation: "object" } }, { parser: Zr, result: { alpha: true, mode: "rgb", notation: "object" } }];
      function ei(t4) {
        return ti.reduce(((e4, { parser: n3, result: r3 }) => e4 || (n3(t4) ? r3 : null)), null);
      }
      function ni(t4, e4 = "int") {
        const n3 = ei(t4);
        return n3 ? "hex" === n3.notation && "float" !== e4 ? Object.assign(Object.assign({}, n3), { type: "int" }) : "func" === n3.notation ? Object.assign(Object.assign({}, n3), { type: e4 }) : null : null;
      }
      const ri = { int: [Wr, Kr, zr("int"), Ur("int"), Gr("int"), Vr("int"), $r("int"), Jr("int")], float: [zr("float"), Ur("float"), Gr("float"), Vr("float"), $r("float"), Jr("float")] };
      function ii(t4) {
        const e4 = ri[t4];
        return (n3) => {
          if ("string" != typeof n3) return Cr.black(t4);
          const r3 = e4.reduce(((t5, e5) => t5 || e5(n3)), null);
          return null != r3 ? r3 : Cr.black(t4);
        };
      }
      function oi(t4) {
        const e4 = ri[t4];
        return (t5) => e4.reduce(((e5, n3) => e5 || n3(t5)), null);
      }
      function ai(t4) {
        const e4 = jn(Math.floor(t4), 0, 255).toString(16);
        return 1 === e4.length ? `0${e4}` : e4;
      }
      function si(t4, e4 = "#") {
        return `${e4}${yr(t4.getComponents("rgb")).map(ai).join("")}`;
      }
      function li(t4, e4 = "#") {
        const n3 = t4.getComponents("rgb");
        return `${e4}${[n3[0], n3[1], n3[2], 255 * n3[3]].map(ai).join("")}`;
      }
      function ui(t4, e4) {
        const n3 = En("float" === e4 ? 2 : 0);
        return `rgb(${yr(t4.getComponents("rgb", e4)).map(((t5) => n3(t5))).join(", ")})`;
      }
      function ci(t4) {
        return (e4) => ui(e4, t4);
      }
      function di(t4, e4) {
        const n3 = En(2), r3 = En("float" === e4 ? 2 : 0);
        return `rgba(${t4.getComponents("rgb", e4).map(((t5, e5) => (3 === e5 ? n3 : r3)(t5))).join(", ")})`;
      }
      function fi(t4) {
        return (e4) => di(e4, t4);
      }
      function hi(t4) {
        const e4 = [En(0), Sn, Sn];
        return `hsl(${yr(t4.getComponents("hsl")).map(((t5, n3) => e4[n3](t5))).join(", ")})`;
      }
      function pi(t4) {
        const e4 = [En(0), Sn, Sn, En(2)];
        return `hsla(${t4.getComponents("hsl").map(((t5, n3) => e4[n3](t5))).join(", ")})`;
      }
      function mi(t4, e4) {
        const n3 = En("float" === e4 ? 2 : 0), r3 = ["r", "g", "b"];
        return `{${yr(t4.getComponents("rgb", e4)).map(((t5, e5) => `${r3[e5]}: ${n3(t5)}`)).join(", ")}}`;
      }
      function gi(t4) {
        return (e4) => mi(e4, t4);
      }
      function vi(t4, e4) {
        const n3 = En(2), r3 = En("float" === e4 ? 2 : 0), i3 = ["r", "g", "b", "a"];
        return `{${t4.getComponents("rgb", e4).map(((t5, e5) => {
          const o2 = 3 === e5 ? n3 : r3;
          return `${i3[e5]}: ${o2(t5)}`;
        })).join(", ")}}`;
      }
      function yi(t4) {
        return (e4) => vi(e4, t4);
      }
      const bi = [{ format: { alpha: false, mode: "rgb", notation: "hex", type: "int" }, stringifier: si }, { format: { alpha: true, mode: "rgb", notation: "hex", type: "int" }, stringifier: li }, { format: { alpha: false, mode: "hsl", notation: "func", type: "int" }, stringifier: hi }, { format: { alpha: true, mode: "hsl", notation: "func", type: "int" }, stringifier: pi }, ...["int", "float"].reduce(((t4, e4) => [...t4, { format: { alpha: false, mode: "rgb", notation: "func", type: e4 }, stringifier: ci(e4) }, { format: { alpha: true, mode: "rgb", notation: "func", type: e4 }, stringifier: fi(e4) }, { format: { alpha: false, mode: "rgb", notation: "object", type: e4 }, stringifier: gi(e4) }, { format: { alpha: true, mode: "rgb", notation: "object", type: e4 }, stringifier: yi(e4) }]), [])];
      function _i(t4) {
        return bi.reduce(((e4, n3) => e4 || (Lr(n3.format, t4) ? n3.stringifier : null)), null);
      }
      const wi = y("apl");
      class Ai {
        constructor(t4, e4) {
          this.onValueChange_ = this.onValueChange_.bind(this), this.value = e4.value, this.value.emitter.on("change", this.onValueChange_), this.element = t4.createElement("div"), this.element.classList.add(wi()), e4.viewProps.bindClassModifiers(this.element), e4.viewProps.bindTabIndex(this.element);
          const n3 = t4.createElement("div");
          n3.classList.add(wi("b")), this.element.appendChild(n3);
          const r3 = t4.createElement("div");
          r3.classList.add(wi("c")), n3.appendChild(r3), this.colorElem_ = r3;
          const i3 = t4.createElement("div");
          i3.classList.add(wi("m")), this.element.appendChild(i3), this.markerElem_ = i3;
          const o2 = t4.createElement("div");
          o2.classList.add(wi("p")), this.markerElem_.appendChild(o2), this.previewElem_ = o2, this.update_();
        }
        update_() {
          const t4 = this.value.rawValue, e4 = t4.getComponents("rgb"), n3 = new Cr([e4[0], e4[1], e4[2], 0], "rgb"), r3 = new Cr([e4[0], e4[1], e4[2], 255], "rgb"), i3 = ["to right", di(n3), di(r3)];
          this.colorElem_.style.background = `linear-gradient(${i3.join(",")})`, this.previewElem_.style.backgroundColor = di(t4);
          const o2 = Nn(e4[3], 0, 1, 0, 100);
          this.markerElem_.style.left = `${o2}%`;
        }
        onValueChange_() {
          this.update_();
        }
      }
      class Ei {
        constructor(t4, e4) {
          this.onKeyDown_ = this.onKeyDown_.bind(this), this.onKeyUp_ = this.onKeyUp_.bind(this), this.onPointerDown_ = this.onPointerDown_.bind(this), this.onPointerMove_ = this.onPointerMove_.bind(this), this.onPointerUp_ = this.onPointerUp_.bind(this), this.value = e4.value, this.viewProps = e4.viewProps, this.view = new Ai(t4, { value: this.value, viewProps: this.viewProps }), this.ptHandler_ = new Dn(this.view.element), this.ptHandler_.emitter.on("down", this.onPointerDown_), this.ptHandler_.emitter.on("move", this.onPointerMove_), this.ptHandler_.emitter.on("up", this.onPointerUp_), this.view.element.addEventListener("keydown", this.onKeyDown_), this.view.element.addEventListener("keyup", this.onKeyUp_);
        }
        handlePointerEvent_(t4, e4) {
          if (!t4.point) return;
          const n3 = t4.point.x / t4.bounds.width, r3 = this.value.rawValue, [i3, o2, a3] = r3.getComponents("hsv");
          this.value.setRawValue(new Cr([i3, o2, a3, n3], "hsv"), e4);
        }
        onPointerDown_(t4) {
          this.handlePointerEvent_(t4.data, { forceEmit: false, last: false });
        }
        onPointerMove_(t4) {
          this.handlePointerEvent_(t4.data, { forceEmit: false, last: false });
        }
        onPointerUp_(t4) {
          this.handlePointerEvent_(t4.data, { forceEmit: true, last: true });
        }
        onKeyDown_(t4) {
          const e4 = kn(Or(true), Rn(t4));
          if (0 === e4) return;
          const n3 = this.value.rawValue, [r3, i3, o2, a3] = n3.getComponents("hsv");
          this.value.setRawValue(new Cr([r3, i3, o2, a3 + e4], "hsv"), { forceEmit: false, last: false });
        }
        onKeyUp_(t4) {
          0 !== kn(Or(true), Rn(t4)) && this.value.setRawValue(this.value.rawValue, { forceEmit: true, last: true });
        }
      }
      const xi = y("coltxt");
      function Si(t4) {
        const e4 = t4.createElement("select"), n3 = [{ text: "RGB", value: "rgb" }, { text: "HSL", value: "hsl" }, { text: "HSV", value: "hsv" }];
        return e4.appendChild(n3.reduce(((e5, n4) => {
          const r3 = t4.createElement("option");
          return r3.textContent = n4.text, r3.value = n4.value, e5.appendChild(r3), e5;
        }), t4.createDocumentFragment())), e4;
      }
      class Ti {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(xi()), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("div");
          n3.classList.add(xi("m")), this.modeElem_ = Si(t4), this.modeElem_.classList.add(xi("ms")), n3.appendChild(this.modeSelectElement), e4.viewProps.bindDisabled(this.modeElem_);
          const r3 = t4.createElement("div");
          r3.classList.add(xi("mm")), r3.appendChild(it(t4, "dropdown")), n3.appendChild(r3), this.element.appendChild(n3);
          const i3 = t4.createElement("div");
          i3.classList.add(xi("w")), this.element.appendChild(i3), this.textsElem_ = i3, this.textViews_ = e4.textViews, this.applyTextViews_(), w(e4.colorMode, ((t5) => {
            this.modeElem_.value = t5;
          }));
        }
        get modeSelectElement() {
          return this.modeElem_;
        }
        get textViews() {
          return this.textViews_;
        }
        set textViews(t4) {
          this.textViews_ = t4, this.applyTextViews_();
        }
        applyTextViews_() {
          st(this.textsElem_);
          const t4 = this.element.ownerDocument;
          this.textViews_.forEach(((e4) => {
            const n3 = t4.createElement("div");
            n3.classList.add(xi("c")), n3.appendChild(e4.element), this.textsElem_.appendChild(n3);
          }));
        }
      }
      function Ci(t4) {
        return En("float" === t4 ? 2 : 0);
      }
      function Ii(t4, e4, n3) {
        const r3 = wr(t4, e4)[n3];
        return new xe({ min: 0, max: r3 });
      }
      function ki(t4, e4, n3) {
        return new qn(t4, { arrayPosition: 0 === n3 ? "fst" : 2 === n3 ? "lst" : "mid", baseStep: Or(false), parser: e4.parser, props: O.fromObject({ draggingScale: "float" === e4.colorType ? 0.01 : 1, formatter: Ci(e4.colorType) }), value: R(0, { constraint: Ii(e4.colorMode, e4.colorType, n3) }), viewProps: e4.viewProps });
      }
      class Pi {
        constructor(t4, e4) {
          this.onModeSelectChange_ = this.onModeSelectChange_.bind(this), this.colorType_ = e4.colorType, this.parser_ = e4.parser, this.value = e4.value, this.viewProps = e4.viewProps, this.colorMode = R(this.value.rawValue.mode), this.ccs_ = this.createComponentControllers_(t4), this.view = new Ti(t4, { colorMode: this.colorMode, textViews: [this.ccs_[0].view, this.ccs_[1].view, this.ccs_[2].view], viewProps: this.viewProps }), this.view.modeSelectElement.addEventListener("change", this.onModeSelectChange_);
        }
        createComponentControllers_(t4) {
          const e4 = { colorMode: this.colorMode.rawValue, colorType: this.colorType_, parser: this.parser_, viewProps: this.viewProps }, n3 = [ki(t4, e4, 0), ki(t4, e4, 1), ki(t4, e4, 2)];
          return n3.forEach(((t5, e5) => {
            In({ primary: this.value, secondary: t5.value, forward: (t6) => t6.rawValue.getComponents(this.colorMode.rawValue, this.colorType_)[e5], backward: (t6, n4) => {
              const r3 = this.colorMode.rawValue, i3 = t6.rawValue.getComponents(r3, this.colorType_);
              return i3[e5] = n4.rawValue, new Cr(br(yr(i3), i3[3]), r3, this.colorType_);
            } });
          })), n3;
        }
        onModeSelectChange_(t4) {
          const e4 = t4.currentTarget;
          this.colorMode.rawValue = e4.value, this.ccs_ = this.createComponentControllers_(this.view.element.ownerDocument), this.view.textViews = [this.ccs_[0].view, this.ccs_[1].view, this.ccs_[2].view];
        }
      }
      const Ri = y("hpl");
      class Oi {
        constructor(t4, e4) {
          this.onValueChange_ = this.onValueChange_.bind(this), this.value = e4.value, this.value.emitter.on("change", this.onValueChange_), this.element = t4.createElement("div"), this.element.classList.add(Ri()), e4.viewProps.bindClassModifiers(this.element), e4.viewProps.bindTabIndex(this.element);
          const n3 = t4.createElement("div");
          n3.classList.add(Ri("c")), this.element.appendChild(n3);
          const r3 = t4.createElement("div");
          r3.classList.add(Ri("m")), this.element.appendChild(r3), this.markerElem_ = r3, this.update_();
        }
        update_() {
          const t4 = this.value.rawValue, [e4] = t4.getComponents("hsv");
          this.markerElem_.style.backgroundColor = ui(new Cr([e4, 100, 100], "hsv"));
          const n3 = Nn(e4, 0, 360, 0, 100);
          this.markerElem_.style.left = `${n3}%`;
        }
        onValueChange_() {
          this.update_();
        }
      }
      class Mi {
        constructor(t4, e4) {
          this.onKeyDown_ = this.onKeyDown_.bind(this), this.onKeyUp_ = this.onKeyUp_.bind(this), this.onPointerDown_ = this.onPointerDown_.bind(this), this.onPointerMove_ = this.onPointerMove_.bind(this), this.onPointerUp_ = this.onPointerUp_.bind(this), this.value = e4.value, this.viewProps = e4.viewProps, this.view = new Oi(t4, { value: this.value, viewProps: this.viewProps }), this.ptHandler_ = new Dn(this.view.element), this.ptHandler_.emitter.on("down", this.onPointerDown_), this.ptHandler_.emitter.on("move", this.onPointerMove_), this.ptHandler_.emitter.on("up", this.onPointerUp_), this.view.element.addEventListener("keydown", this.onKeyDown_), this.view.element.addEventListener("keyup", this.onKeyUp_);
        }
        handlePointerEvent_(t4, e4) {
          if (!t4.point) return;
          const n3 = Nn(jn(t4.point.x, 0, t4.bounds.width), 0, t4.bounds.width, 0, 360), r3 = this.value.rawValue, [, i3, o2, a3] = r3.getComponents("hsv");
          this.value.setRawValue(new Cr([n3, i3, o2, a3], "hsv"), e4);
        }
        onPointerDown_(t4) {
          this.handlePointerEvent_(t4.data, { forceEmit: false, last: false });
        }
        onPointerMove_(t4) {
          this.handlePointerEvent_(t4.data, { forceEmit: false, last: false });
        }
        onPointerUp_(t4) {
          this.handlePointerEvent_(t4.data, { forceEmit: true, last: true });
        }
        onKeyDown_(t4) {
          const e4 = kn(Or(false), Rn(t4));
          if (0 === e4) return;
          const n3 = this.value.rawValue, [r3, i3, o2, a3] = n3.getComponents("hsv");
          this.value.setRawValue(new Cr([r3 + e4, i3, o2, a3], "hsv"), { forceEmit: false, last: false });
        }
        onKeyUp_(t4) {
          0 !== kn(Or(false), Rn(t4)) && this.value.setRawValue(this.value.rawValue, { forceEmit: true, last: true });
        }
      }
      const Li = y("svp"), Di = 64;
      class Ni {
        constructor(t4, e4) {
          this.onValueChange_ = this.onValueChange_.bind(this), this.value = e4.value, this.value.emitter.on("change", this.onValueChange_), this.element = t4.createElement("div"), this.element.classList.add(Li()), e4.viewProps.bindClassModifiers(this.element), e4.viewProps.bindTabIndex(this.element);
          const n3 = t4.createElement("canvas");
          n3.height = Di, n3.width = Di, n3.classList.add(Li("c")), this.element.appendChild(n3), this.canvasElement = n3;
          const r3 = t4.createElement("div");
          r3.classList.add(Li("m")), this.element.appendChild(r3), this.markerElem_ = r3, this.update_();
        }
        update_() {
          const t4 = nt(this.canvasElement);
          if (!t4) return;
          const e4 = this.value.rawValue.getComponents("hsv"), n3 = this.canvasElement.width, r3 = this.canvasElement.height, i3 = t4.getImageData(0, 0, n3, r3), o2 = i3.data;
          for (let t5 = 0; t5 < r3; t5++) for (let i4 = 0; i4 < n3; i4++) {
            const a4 = Nn(i4, 0, n3, 0, 100), s4 = Nn(t5, 0, r3, 100, 0), l2 = mr(e4[0], a4, s4), u2 = 4 * (t5 * n3 + i4);
            o2[u2] = l2[0], o2[u2 + 1] = l2[1], o2[u2 + 2] = l2[2], o2[u2 + 3] = 255;
          }
          t4.putImageData(i3, 0, 0);
          const a3 = Nn(e4[1], 0, 100, 0, 100);
          this.markerElem_.style.left = `${a3}%`;
          const s3 = Nn(e4[2], 0, 100, 100, 0);
          this.markerElem_.style.top = `${s3}%`;
        }
        onValueChange_() {
          this.update_();
        }
      }
      class Bi {
        constructor(t4, e4) {
          this.onKeyDown_ = this.onKeyDown_.bind(this), this.onKeyUp_ = this.onKeyUp_.bind(this), this.onPointerDown_ = this.onPointerDown_.bind(this), this.onPointerMove_ = this.onPointerMove_.bind(this), this.onPointerUp_ = this.onPointerUp_.bind(this), this.value = e4.value, this.viewProps = e4.viewProps, this.view = new Ni(t4, { value: this.value, viewProps: this.viewProps }), this.ptHandler_ = new Dn(this.view.element), this.ptHandler_.emitter.on("down", this.onPointerDown_), this.ptHandler_.emitter.on("move", this.onPointerMove_), this.ptHandler_.emitter.on("up", this.onPointerUp_), this.view.element.addEventListener("keydown", this.onKeyDown_), this.view.element.addEventListener("keyup", this.onKeyUp_);
        }
        handlePointerEvent_(t4, e4) {
          if (!t4.point) return;
          const n3 = Nn(t4.point.x, 0, t4.bounds.width, 0, 100), r3 = Nn(t4.point.y, 0, t4.bounds.height, 100, 0), [i3, , , o2] = this.value.rawValue.getComponents("hsv");
          this.value.setRawValue(new Cr([i3, n3, r3, o2], "hsv"), e4);
        }
        onPointerDown_(t4) {
          this.handlePointerEvent_(t4.data, { forceEmit: false, last: false });
        }
        onPointerMove_(t4) {
          this.handlePointerEvent_(t4.data, { forceEmit: false, last: false });
        }
        onPointerUp_(t4) {
          this.handlePointerEvent_(t4.data, { forceEmit: true, last: true });
        }
        onKeyDown_(t4) {
          Mn(t4.key) && t4.preventDefault();
          const [e4, n3, r3, i3] = this.value.rawValue.getComponents("hsv"), o2 = Or(false), a3 = kn(o2, Rn(t4)), s3 = kn(o2, Pn(t4));
          0 === a3 && 0 === s3 || this.value.setRawValue(new Cr([e4, n3 + a3, r3 + s3, i3], "hsv"), { forceEmit: false, last: false });
        }
        onKeyUp_(t4) {
          const e4 = Or(false), n3 = kn(e4, Rn(t4)), r3 = kn(e4, Pn(t4));
          0 === n3 && 0 === r3 || this.value.setRawValue(this.value.rawValue, { forceEmit: true, last: true });
        }
      }
      class ji {
        constructor(t4, e4) {
          this.value = e4.value, this.viewProps = e4.viewProps, this.hPaletteC_ = new Mi(t4, { value: this.value, viewProps: this.viewProps }), this.svPaletteC_ = new Bi(t4, { value: this.value, viewProps: this.viewProps }), this.alphaIcs_ = e4.supportsAlpha ? { palette: new Ei(t4, { value: this.value, viewProps: this.viewProps }), text: new qn(t4, { parser: _n, baseStep: 0.1, props: O.fromObject({ draggingScale: 0.01, formatter: En(2) }), value: R(0, { constraint: new xe({ min: 0, max: 1 }) }), viewProps: this.viewProps }) } : null, this.alphaIcs_ && In({ primary: this.value, secondary: this.alphaIcs_.text.value, forward: (t5) => t5.rawValue.getComponents()[3], backward: (t5, e5) => {
            const n3 = t5.rawValue.getComponents();
            return n3[3] = e5.rawValue, new Cr(n3, t5.rawValue.mode);
          } }), this.textC_ = new Pi(t4, { colorType: e4.colorType, parser: _n, value: this.value, viewProps: this.viewProps }), this.view = new kr(t4, { alphaViews: this.alphaIcs_ ? { palette: this.alphaIcs_.palette.view, text: this.alphaIcs_.text.view } : null, hPaletteView: this.hPaletteC_.view, supportsAlpha: e4.supportsAlpha, svPaletteView: this.svPaletteC_.view, textView: this.textC_.view, viewProps: this.viewProps });
        }
        get textController() {
          return this.textC_;
        }
      }
      const zi = y("colsw");
      class Fi {
        constructor(t4, e4) {
          this.onValueChange_ = this.onValueChange_.bind(this), e4.value.emitter.on("change", this.onValueChange_), this.value = e4.value, this.element = t4.createElement("div"), this.element.classList.add(zi()), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("div");
          n3.classList.add(zi("sw")), this.element.appendChild(n3), this.swatchElem_ = n3;
          const r3 = t4.createElement("button");
          r3.classList.add(zi("b")), e4.viewProps.bindDisabled(r3), this.element.appendChild(r3), this.buttonElement = r3, this.update_();
        }
        update_() {
          const t4 = this.value.rawValue;
          this.swatchElem_.style.backgroundColor = li(t4);
        }
        onValueChange_() {
          this.update_();
        }
      }
      class Ui {
        constructor(t4, e4) {
          this.value = e4.value, this.viewProps = e4.viewProps, this.view = new Fi(t4, { value: this.value, viewProps: this.viewProps });
        }
      }
      class qi {
        constructor(t4, e4) {
          this.onButtonBlur_ = this.onButtonBlur_.bind(this), this.onButtonClick_ = this.onButtonClick_.bind(this), this.onPopupChildBlur_ = this.onPopupChildBlur_.bind(this), this.onPopupChildKeydown_ = this.onPopupChildKeydown_.bind(this), this.value = e4.value, this.viewProps = e4.viewProps, this.foldable_ = vt.create(e4.expanded), this.swatchC_ = new Ui(t4, { value: this.value, viewProps: this.viewProps });
          const n3 = this.swatchC_.view.buttonElement;
          n3.addEventListener("blur", this.onButtonBlur_), n3.addEventListener("click", this.onButtonClick_), this.textC_ = new Ne(t4, { parser: e4.parser, props: O.fromObject({ formatter: e4.formatter }), value: this.value, viewProps: this.viewProps }), this.view = new dr(t4, { foldable: this.foldable_, pickerLayout: e4.pickerLayout }), this.view.swatchElement.appendChild(this.swatchC_.view.element), this.view.textElement.appendChild(this.textC_.view.element), this.popC_ = "popup" === e4.pickerLayout ? new Me(t4, { viewProps: this.viewProps }) : null;
          const r3 = new ji(t4, { colorType: e4.colorType, supportsAlpha: e4.supportsAlpha, value: this.value, viewProps: this.viewProps });
          r3.view.allFocusableElements.forEach(((t5) => {
            t5.addEventListener("blur", this.onPopupChildBlur_), t5.addEventListener("keydown", this.onPopupChildKeydown_);
          })), this.pickerC_ = r3, this.popC_ ? (this.view.element.appendChild(this.popC_.view.element), this.popC_.view.element.appendChild(r3.view.element), In({ primary: this.foldable_.value("expanded"), secondary: this.popC_.shows, forward: (t5) => t5.rawValue, backward: (t5, e5) => e5.rawValue })) : this.view.pickerElement && (this.view.pickerElement.appendChild(this.pickerC_.view.element), _t(this.foldable_, this.view.pickerElement));
        }
        get textController() {
          return this.textC_;
        }
        onButtonBlur_(t4) {
          if (!this.popC_) return;
          const e4 = this.view.element, n3 = l(t4.relatedTarget);
          n3 && e4.contains(n3) || (this.popC_.shows.rawValue = false);
        }
        onButtonClick_() {
          this.foldable_.set("expanded", !this.foldable_.get("expanded")), this.foldable_.get("expanded") && this.pickerC_.view.allFocusableElements[0].focus();
        }
        onPopupChildBlur_(t4) {
          if (!this.popC_) return;
          const e4 = this.popC_.view.element, n3 = ut(t4);
          n3 && e4.contains(n3) || n3 && n3 === this.swatchC_.view.buttonElement && !J(e4.ownerDocument) || (this.popC_.shows.rawValue = false);
        }
        onPopupChildKeydown_(t4) {
          this.popC_ ? "Escape" === t4.key && (this.popC_.shows.rawValue = false) : this.view.pickerElement && "Escape" === t4.key && this.swatchC_.view.buttonElement.focus();
        }
      }
      function Gi(t4, e4) {
        return Cr.isColorObject(t4) ? Cr.fromObject(t4, e4) : Cr.black(e4);
      }
      function Hi(t4) {
        return yr(t4.getComponents("rgb")).reduce(((t5, e4) => t5 << 8 | 255 & Math.floor(e4)), 0);
      }
      function Vi(t4) {
        return t4.getComponents("rgb").reduce(((t5, e4, n3) => t5 << 8 | 255 & Math.floor(3 === n3 ? 255 * e4 : e4)), 0) >>> 0;
      }
      function Qi(t4) {
        return new Cr([t4 >> 16 & 255, t4 >> 8 & 255, 255 & t4], "rgb");
      }
      function Wi(t4) {
        return new Cr([t4 >> 24 & 255, t4 >> 16 & 255, t4 >> 8 & 255, Nn(255 & t4, 0, 255, 0, 1)], "rgb");
      }
      function Yi(t4) {
        return "number" != typeof t4 ? Cr.black() : Qi(t4);
      }
      function Ki(t4) {
        return "number" != typeof t4 ? Cr.black() : Wi(t4);
      }
      function Xi(t4) {
        const e4 = _i(t4);
        return e4 ? (t5, n3) => {
          Kn(t5, e4(n3));
        } : null;
      }
      function $i(t4) {
        const e4 = t4 ? Vi : Hi;
        return (t5, n3) => {
          Kn(t5, e4(n3));
        };
      }
      function Zi(t4, e4, n3) {
        const r3 = e4.toRgbaObject(n3);
        t4.writeProperty("r", r3.r), t4.writeProperty("g", r3.g), t4.writeProperty("b", r3.b), t4.writeProperty("a", r3.a);
      }
      function Ji(t4, e4, n3) {
        const r3 = e4.toRgbaObject(n3);
        t4.writeProperty("r", r3.r), t4.writeProperty("g", r3.g), t4.writeProperty("b", r3.b);
      }
      function to(t4, e4) {
        return (n3, r3) => {
          t4 ? Zi(n3, r3, e4) : Ji(n3, r3, e4);
        };
      }
      function eo(t4) {
        var e4;
        return !(!(null == t4 ? void 0 : t4.alpha) && !(null === (e4 = null == t4 ? void 0 : t4.color) || void 0 === e4 ? void 0 : e4.alpha));
      }
      function no(t4) {
        return t4 ? (t5) => li(t5, "0x") : (t5) => si(t5, "0x");
      }
      function ro(t4) {
        return "color" in t4 || "view" in t4 && "color" === t4.view;
      }
      const io = { id: "input-color-number", type: "input", accept: (t4, e4) => {
        if ("number" != typeof t4) return null;
        if (!ro(e4)) return null;
        const n3 = Rr(e4);
        return n3 ? { initialValue: t4, params: n3 } : null;
      }, binding: { reader: (t4) => eo(t4.params) ? Ki : Yi, equals: Cr.equals, writer: (t4) => $i(eo(t4.params)) }, controller: (t4) => {
        const e4 = eo(t4.params), n3 = "expanded" in t4.params ? t4.params.expanded : void 0, r3 = "picker" in t4.params ? t4.params.picker : void 0;
        return new qi(t4.document, { colorType: "int", expanded: null != n3 && n3, formatter: no(e4), parser: oi("int"), pickerLayout: null != r3 ? r3 : "popup", supportsAlpha: e4, value: t4.value, viewProps: t4.viewProps });
      } };
      function oo(t4) {
        return Cr.isRgbaColorObject(t4);
      }
      function ao(t4) {
        return (e4) => Gi(e4, t4);
      }
      function so(t4, e4) {
        return (n3) => t4 ? vi(n3, e4) : mi(n3, e4);
      }
      const lo = { id: "input-color-object", type: "input", accept: (t4, e4) => {
        if (!Cr.isColorObject(t4)) return null;
        const n3 = Rr(e4);
        return n3 ? { initialValue: t4, params: n3 } : null;
      }, binding: { reader: (t4) => ao(Mr(t4.params)), equals: Cr.equals, writer: (t4) => to(oo(t4.initialValue), Mr(t4.params)) }, controller: (t4) => {
        var e4;
        const n3 = Cr.isRgbaColorObject(t4.initialValue), r3 = "expanded" in t4.params ? t4.params.expanded : void 0, i3 = "picker" in t4.params ? t4.params.picker : void 0, o2 = null !== (e4 = Mr(t4.params)) && void 0 !== e4 ? e4 : "int";
        return new qi(t4.document, { colorType: o2, expanded: null != r3 && r3, formatter: so(n3, o2), parser: oi(o2), pickerLayout: null != i3 ? i3 : "popup", supportsAlpha: n3, value: t4.value, viewProps: t4.viewProps });
      } }, uo = { id: "input-color-string", type: "input", accept: (t4, e4) => {
        if ("string" != typeof t4) return null;
        if ("view" in e4 && "text" === e4.view) return null;
        const n3 = ni(t4, Mr(e4));
        if (!n3) return null;
        if (!_i(n3)) return null;
        const r3 = Rr(e4);
        return r3 ? { initialValue: t4, params: r3 } : null;
      }, binding: { reader: (t4) => {
        var e4;
        return ii(null !== (e4 = Mr(t4.params)) && void 0 !== e4 ? e4 : "int");
      }, equals: Cr.equals, writer: (t4) => {
        const e4 = ni(t4.initialValue, Mr(t4.params));
        if (!e4) throw h.shouldNeverHappen();
        const n3 = Xi(e4);
        if (!n3) throw h.notBindable();
        return n3;
      } }, controller: (t4) => {
        const e4 = ni(t4.initialValue, Mr(t4.params));
        if (!e4) throw h.shouldNeverHappen();
        const n3 = _i(e4);
        if (!n3) throw h.shouldNeverHappen();
        const r3 = "expanded" in t4.params ? t4.params.expanded : void 0, i3 = "picker" in t4.params ? t4.params.picker : void 0;
        return new qi(t4.document, { colorType: e4.type, expanded: null != r3 && r3, formatter: n3, parser: oi(e4.type), pickerLayout: null != i3 ? i3 : "popup", supportsAlpha: e4.alpha, value: t4.value, viewProps: t4.viewProps });
      } };
      class co {
        constructor(t4) {
          this.components = t4.components, this.asm_ = t4.assembly;
        }
        constrain(t4) {
          const e4 = this.asm_.toComponents(t4).map(((t5, e5) => {
            var n3, r3;
            return null !== (r3 = null === (n3 = this.components[e5]) || void 0 === n3 ? void 0 : n3.constrain(t5)) && void 0 !== r3 ? r3 : t5;
          }));
          return this.asm_.fromComponents(e4);
        }
      }
      const fo = y("pndtxt");
      class ho {
        constructor(t4, e4) {
          this.textViews = e4.textViews, this.element = t4.createElement("div"), this.element.classList.add(fo()), this.textViews.forEach(((e5) => {
            const n3 = t4.createElement("div");
            n3.classList.add(fo("a")), n3.appendChild(e5.element), this.element.appendChild(n3);
          }));
        }
      }
      function po(t4, e4, n3) {
        return new qn(t4, { arrayPosition: 0 === n3 ? "fst" : n3 === e4.axes.length - 1 ? "lst" : "mid", baseStep: e4.axes[n3].baseStep, parser: e4.parser, props: e4.axes[n3].textProps, value: R(0, { constraint: e4.axes[n3].constraint }), viewProps: e4.viewProps });
      }
      class mo {
        constructor(t4, e4) {
          this.value = e4.value, this.viewProps = e4.viewProps, this.acs_ = e4.axes.map(((n3, r3) => po(t4, e4, r3))), this.acs_.forEach(((t5, n3) => {
            In({ primary: this.value, secondary: t5.value, forward: (t6) => e4.assembly.toComponents(t6.rawValue)[n3], backward: (t6, r3) => {
              const i3 = e4.assembly.toComponents(t6.rawValue);
              return i3[n3] = r3.rawValue, e4.assembly.fromComponents(i3);
            } });
          })), this.view = new ho(t4, { textViews: this.acs_.map(((t5) => t5.view)) });
        }
      }
      function go(t4, e4) {
        return "step" in t4 && !u(t4.step) ? new Ce(t4.step, e4) : null;
      }
      function vo(t4) {
        return u(t4.max) || u(t4.min) ? u(t4.max) && u(t4.min) ? null : new Te({ max: t4.max, min: t4.min }) : new xe({ max: t4.max, min: t4.min });
      }
      function yo(t4) {
        const e4 = Ee(t4, xe);
        if (e4) return [e4.values.get("min"), e4.values.get("max")];
        const n3 = Ee(t4, Te);
        return n3 ? [n3.minValue, n3.maxValue] : [void 0, void 0];
      }
      function bo(t4, e4) {
        const n3 = [], r3 = go(t4, e4);
        r3 && n3.push(r3);
        const i3 = vo(t4);
        i3 && n3.push(i3);
        const o2 = tr(t4.options);
        return o2 && n3.push(o2), new Ae(n3);
      }
      const _o = { id: "input-number", type: "input", accept: (t4, e4) => {
        if ("number" != typeof t4) return null;
        const n3 = j, r3 = z(e4, { format: n3.optional.function, max: n3.optional.number, min: n3.optional.number, options: n3.optional.custom(Xn), step: n3.optional.number });
        return r3 ? { initialValue: t4, params: r3 } : null;
      }, binding: { reader: (t4) => wn, constraint: (t4) => bo(t4.params, t4.initialValue), writer: (t4) => Kn }, controller: (t4) => {
        var e4;
        const n3 = t4.value, r3 = t4.constraint, i3 = r3 && Ee(r3, Se);
        if (i3) return new Pe(t4.document, { props: new O({ options: i3.values.value("options") }), value: n3, viewProps: t4.viewProps });
        const o2 = null !== (e4 = "format" in t4.params ? t4.params.format : void 0) && void 0 !== e4 ? e4 : En(nr(r3, n3.rawValue)), a3 = r3 && Ee(r3, xe);
        return a3 ? new Yn(t4.document, { baseStep: rr(r3), parser: _n, sliderProps: new O({ maxValue: a3.values.value("max"), minValue: a3.values.value("min") }), textProps: O.fromObject({ draggingScale: ir(r3, n3.rawValue), formatter: o2 }), value: n3, viewProps: t4.viewProps }) : new qn(t4.document, { baseStep: rr(r3), parser: _n, props: O.fromObject({ draggingScale: ir(r3, n3.rawValue), formatter: o2 }), value: n3, viewProps: t4.viewProps });
      } };
      class wo {
        constructor(t4 = 0, e4 = 0) {
          this.x = t4, this.y = e4;
        }
        getComponents() {
          return [this.x, this.y];
        }
        static isObject(t4) {
          if (u(t4)) return false;
          const e4 = t4.x, n3 = t4.y;
          return "number" == typeof e4 && "number" == typeof n3;
        }
        static equals(t4, e4) {
          return t4.x === e4.x && t4.y === e4.y;
        }
        toObject() {
          return { x: this.x, y: this.y };
        }
      }
      const Ao = { toComponents: (t4) => t4.getComponents(), fromComponents: (t4) => new wo(...t4) }, Eo = y("p2d");
      class xo {
        constructor(t4, e4) {
          this.element = t4.createElement("div"), this.element.classList.add(Eo()), e4.viewProps.bindClassModifiers(this.element), w(e4.expanded, x(this.element, Eo(void 0, "expanded")));
          const n3 = t4.createElement("div");
          n3.classList.add(Eo("h")), this.element.appendChild(n3);
          const r3 = t4.createElement("button");
          r3.classList.add(Eo("b")), r3.appendChild(it(t4, "p2dpad")), e4.viewProps.bindDisabled(r3), n3.appendChild(r3), this.buttonElement = r3;
          const i3 = t4.createElement("div");
          if (i3.classList.add(Eo("t")), n3.appendChild(i3), this.textElement = i3, "inline" === e4.pickerLayout) {
            const e5 = t4.createElement("div");
            e5.classList.add(Eo("p")), this.element.appendChild(e5), this.pickerElement = e5;
          } else this.pickerElement = null;
        }
      }
      const So = y("p2dp");
      class To {
        constructor(t4, e4) {
          this.onFoldableChange_ = this.onFoldableChange_.bind(this), this.onValueChange_ = this.onValueChange_.bind(this), this.invertsY_ = e4.invertsY, this.maxValue_ = e4.maxValue, this.element = t4.createElement("div"), this.element.classList.add(So()), "popup" === e4.layout && this.element.classList.add(So(void 0, "p")), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("div");
          n3.classList.add(So("p")), e4.viewProps.bindTabIndex(n3), this.element.appendChild(n3), this.padElement = n3;
          const r3 = t4.createElementNS(X, "svg");
          r3.classList.add(So("g")), this.padElement.appendChild(r3), this.svgElem_ = r3;
          const i3 = t4.createElementNS(X, "line");
          i3.classList.add(So("ax")), i3.setAttributeNS(null, "x1", "0"), i3.setAttributeNS(null, "y1", "50%"), i3.setAttributeNS(null, "x2", "100%"), i3.setAttributeNS(null, "y2", "50%"), this.svgElem_.appendChild(i3);
          const o2 = t4.createElementNS(X, "line");
          o2.classList.add(So("ax")), o2.setAttributeNS(null, "x1", "50%"), o2.setAttributeNS(null, "y1", "0"), o2.setAttributeNS(null, "x2", "50%"), o2.setAttributeNS(null, "y2", "100%"), this.svgElem_.appendChild(o2);
          const a3 = t4.createElementNS(X, "line");
          a3.classList.add(So("l")), a3.setAttributeNS(null, "x1", "50%"), a3.setAttributeNS(null, "y1", "50%"), this.svgElem_.appendChild(a3), this.lineElem_ = a3;
          const s3 = t4.createElement("div");
          s3.classList.add(So("m")), this.padElement.appendChild(s3), this.markerElem_ = s3, e4.value.emitter.on("change", this.onValueChange_), this.value = e4.value, this.update_();
        }
        get allFocusableElements() {
          return [this.padElement];
        }
        update_() {
          const [t4, e4] = this.value.rawValue.getComponents(), n3 = this.maxValue_, r3 = Nn(t4, -n3, +n3, 0, 100), i3 = Nn(e4, -n3, +n3, 0, 100), o2 = this.invertsY_ ? 100 - i3 : i3;
          this.lineElem_.setAttributeNS(null, "x2", `${r3}%`), this.lineElem_.setAttributeNS(null, "y2", `${o2}%`), this.markerElem_.style.left = `${r3}%`, this.markerElem_.style.top = `${o2}%`;
        }
        onValueChange_() {
          this.update_();
        }
        onFoldableChange_() {
          this.update_();
        }
      }
      function Co(t4, e4, n3) {
        return [kn(e4[0], Rn(t4)), kn(e4[1], Pn(t4)) * (n3 ? 1 : -1)];
      }
      class Io {
        constructor(t4, e4) {
          this.onPadKeyDown_ = this.onPadKeyDown_.bind(this), this.onPadKeyUp_ = this.onPadKeyUp_.bind(this), this.onPointerDown_ = this.onPointerDown_.bind(this), this.onPointerMove_ = this.onPointerMove_.bind(this), this.onPointerUp_ = this.onPointerUp_.bind(this), this.value = e4.value, this.viewProps = e4.viewProps, this.baseSteps_ = e4.baseSteps, this.maxValue_ = e4.maxValue, this.invertsY_ = e4.invertsY, this.view = new To(t4, { invertsY: this.invertsY_, layout: e4.layout, maxValue: this.maxValue_, value: this.value, viewProps: this.viewProps }), this.ptHandler_ = new Dn(this.view.padElement), this.ptHandler_.emitter.on("down", this.onPointerDown_), this.ptHandler_.emitter.on("move", this.onPointerMove_), this.ptHandler_.emitter.on("up", this.onPointerUp_), this.view.padElement.addEventListener("keydown", this.onPadKeyDown_), this.view.padElement.addEventListener("keyup", this.onPadKeyUp_);
        }
        handlePointerEvent_(t4, e4) {
          if (!t4.point) return;
          const n3 = this.maxValue_, r3 = Nn(t4.point.x, 0, t4.bounds.width, -n3, +n3), i3 = Nn(this.invertsY_ ? t4.bounds.height - t4.point.y : t4.point.y, 0, t4.bounds.height, -n3, +n3);
          this.value.setRawValue(new wo(r3, i3), e4);
        }
        onPointerDown_(t4) {
          this.handlePointerEvent_(t4.data, { forceEmit: false, last: false });
        }
        onPointerMove_(t4) {
          this.handlePointerEvent_(t4.data, { forceEmit: false, last: false });
        }
        onPointerUp_(t4) {
          this.handlePointerEvent_(t4.data, { forceEmit: true, last: true });
        }
        onPadKeyDown_(t4) {
          Mn(t4.key) && t4.preventDefault();
          const [e4, n3] = Co(t4, this.baseSteps_, this.invertsY_);
          0 === e4 && 0 === n3 || this.value.setRawValue(new wo(this.value.rawValue.x + e4, this.value.rawValue.y + n3), { forceEmit: false, last: false });
        }
        onPadKeyUp_(t4) {
          const [e4, n3] = Co(t4, this.baseSteps_, this.invertsY_);
          0 === e4 && 0 === n3 || this.value.setRawValue(this.value.rawValue, { forceEmit: true, last: true });
        }
      }
      class ko {
        constructor(t4, e4) {
          var n3, r3;
          this.onPopupChildBlur_ = this.onPopupChildBlur_.bind(this), this.onPopupChildKeydown_ = this.onPopupChildKeydown_.bind(this), this.onPadButtonBlur_ = this.onPadButtonBlur_.bind(this), this.onPadButtonClick_ = this.onPadButtonClick_.bind(this), this.value = e4.value, this.viewProps = e4.viewProps, this.foldable_ = vt.create(e4.expanded), this.popC_ = "popup" === e4.pickerLayout ? new Me(t4, { viewProps: this.viewProps }) : null;
          const i3 = new Io(t4, { baseSteps: [e4.axes[0].baseStep, e4.axes[1].baseStep], invertsY: e4.invertsY, layout: e4.pickerLayout, maxValue: e4.maxValue, value: this.value, viewProps: this.viewProps });
          i3.view.allFocusableElements.forEach(((t5) => {
            t5.addEventListener("blur", this.onPopupChildBlur_), t5.addEventListener("keydown", this.onPopupChildKeydown_);
          })), this.pickerC_ = i3, this.textC_ = new mo(t4, { assembly: Ao, axes: e4.axes, parser: e4.parser, value: this.value, viewProps: this.viewProps }), this.view = new xo(t4, { expanded: this.foldable_.value("expanded"), pickerLayout: e4.pickerLayout, viewProps: this.viewProps }), this.view.textElement.appendChild(this.textC_.view.element), null === (n3 = this.view.buttonElement) || void 0 === n3 || n3.addEventListener("blur", this.onPadButtonBlur_), null === (r3 = this.view.buttonElement) || void 0 === r3 || r3.addEventListener("click", this.onPadButtonClick_), this.popC_ ? (this.view.element.appendChild(this.popC_.view.element), this.popC_.view.element.appendChild(this.pickerC_.view.element), In({ primary: this.foldable_.value("expanded"), secondary: this.popC_.shows, forward: (t5) => t5.rawValue, backward: (t5, e5) => e5.rawValue })) : this.view.pickerElement && (this.view.pickerElement.appendChild(this.pickerC_.view.element), _t(this.foldable_, this.view.pickerElement));
        }
        onPadButtonBlur_(t4) {
          if (!this.popC_) return;
          const e4 = this.view.element, n3 = l(t4.relatedTarget);
          n3 && e4.contains(n3) || (this.popC_.shows.rawValue = false);
        }
        onPadButtonClick_() {
          this.foldable_.set("expanded", !this.foldable_.get("expanded")), this.foldable_.get("expanded") && this.pickerC_.view.allFocusableElements[0].focus();
        }
        onPopupChildBlur_(t4) {
          if (!this.popC_) return;
          const e4 = this.popC_.view.element, n3 = ut(t4);
          n3 && e4.contains(n3) || n3 && n3 === this.view.buttonElement && !J(e4.ownerDocument) || (this.popC_.shows.rawValue = false);
        }
        onPopupChildKeydown_(t4) {
          this.popC_ ? "Escape" === t4.key && (this.popC_.shows.rawValue = false) : this.view.pickerElement && "Escape" === t4.key && this.view.buttonElement.focus();
        }
      }
      class Po {
        constructor(t4 = 0, e4 = 0, n3 = 0) {
          this.x = t4, this.y = e4, this.z = n3;
        }
        getComponents() {
          return [this.x, this.y, this.z];
        }
        static isObject(t4) {
          if (u(t4)) return false;
          const e4 = t4.x, n3 = t4.y, r3 = t4.z;
          return "number" == typeof e4 && "number" == typeof n3 && "number" == typeof r3;
        }
        static equals(t4, e4) {
          return t4.x === e4.x && t4.y === e4.y && t4.z === e4.z;
        }
        toObject() {
          return { x: this.x, y: this.y, z: this.z };
        }
      }
      const Ro = { toComponents: (t4) => t4.getComponents(), fromComponents: (t4) => new Po(...t4) };
      function Oo(t4) {
        return Po.isObject(t4) ? new Po(t4.x, t4.y, t4.z) : new Po();
      }
      function Mo(t4, e4) {
        t4.writeProperty("x", e4.x), t4.writeProperty("y", e4.y), t4.writeProperty("z", e4.z);
      }
      function Lo(t4, e4) {
        return new co({ assembly: Ro, components: [ga("x" in t4 ? t4.x : void 0, e4.x), ga("y" in t4 ? t4.y : void 0, e4.y), ga("z" in t4 ? t4.z : void 0, e4.z)] });
      }
      function Do(t4, e4) {
        return { baseStep: rr(e4), constraint: e4, textProps: O.fromObject({ draggingScale: ir(e4, t4), formatter: En(nr(e4, t4)) }) };
      }
      const No = { id: "input-point3d", type: "input", accept: (t4, e4) => {
        if (!Po.isObject(t4)) return null;
        const n3 = j, r3 = z(e4, { x: n3.optional.custom(Zn), y: n3.optional.custom(Zn), z: n3.optional.custom(Zn) });
        return r3 ? { initialValue: t4, params: r3 } : null;
      }, binding: { reader: (t4) => Oo, constraint: (t4) => Lo(t4.params, t4.initialValue), equals: Po.equals, writer: (t4) => Mo }, controller: (t4) => {
        const e4 = t4.value, n3 = t4.constraint;
        if (!(n3 instanceof co)) throw h.shouldNeverHappen();
        return new mo(t4.document, { assembly: Ro, axes: [Do(e4.rawValue.x, n3.components[0]), Do(e4.rawValue.y, n3.components[1]), Do(e4.rawValue.z, n3.components[2])], parser: _n, value: e4, viewProps: t4.viewProps });
      } };
      class Bo {
        constructor(t4 = 0, e4 = 0, n3 = 0, r3 = 0) {
          this.x = t4, this.y = e4, this.z = n3, this.w = r3;
        }
        getComponents() {
          return [this.x, this.y, this.z, this.w];
        }
        static isObject(t4) {
          if (u(t4)) return false;
          const e4 = t4.x, n3 = t4.y, r3 = t4.z, i3 = t4.w;
          return "number" == typeof e4 && "number" == typeof n3 && "number" == typeof r3 && "number" == typeof i3;
        }
        static equals(t4, e4) {
          return t4.x === e4.x && t4.y === e4.y && t4.z === e4.z && t4.w === e4.w;
        }
        toObject() {
          return { x: this.x, y: this.y, z: this.z, w: this.w };
        }
      }
      const jo = { toComponents: (t4) => t4.getComponents(), fromComponents: (t4) => new Bo(...t4) };
      function zo(t4) {
        return Bo.isObject(t4) ? new Bo(t4.x, t4.y, t4.z, t4.w) : new Bo();
      }
      function Fo(t4, e4) {
        t4.writeProperty("x", e4.x), t4.writeProperty("y", e4.y), t4.writeProperty("z", e4.z), t4.writeProperty("w", e4.w);
      }
      function Uo(t4, e4) {
        return new co({ assembly: jo, components: [ga("x" in t4 ? t4.x : void 0, e4.x), ga("y" in t4 ? t4.y : void 0, e4.y), ga("z" in t4 ? t4.z : void 0, e4.z), ga("w" in t4 ? t4.w : void 0, e4.w)] });
      }
      function qo(t4, e4) {
        return { baseStep: rr(e4), constraint: e4, textProps: O.fromObject({ draggingScale: ir(e4, t4), formatter: En(nr(e4, t4)) }) };
      }
      const Go = { id: "input-point4d", type: "input", accept: (t4, e4) => {
        if (!Bo.isObject(t4)) return null;
        const n3 = j, r3 = z(e4, { x: n3.optional.custom(Zn), y: n3.optional.custom(Zn), z: n3.optional.custom(Zn), w: n3.optional.custom(Zn) });
        return r3 ? { initialValue: t4, params: r3 } : null;
      }, binding: { reader: (t4) => zo, constraint: (t4) => Uo(t4.params, t4.initialValue), equals: Bo.equals, writer: (t4) => Fo }, controller: (t4) => {
        const e4 = t4.value, n3 = t4.constraint;
        if (!(n3 instanceof co)) throw h.shouldNeverHappen();
        return new mo(t4.document, { assembly: jo, axes: e4.rawValue.getComponents().map(((t5, e5) => qo(t5, n3.components[e5]))), parser: _n, value: e4, viewProps: t4.viewProps });
      } };
      function Ho(t4) {
        const e4 = [], n3 = tr(t4.options);
        return n3 && e4.push(n3), new Ae(e4);
      }
      const Vo = { id: "input-string", type: "input", accept: (t4, e4) => {
        if ("string" != typeof t4) return null;
        const n3 = z(e4, { options: j.optional.custom(Xn) });
        return n3 ? { initialValue: t4, params: n3 } : null;
      }, binding: { reader: (t4) => Tn, constraint: (t4) => Ho(t4.params), writer: (t4) => Kn }, controller: (t4) => {
        const e4 = t4.document, n3 = t4.value, r3 = t4.constraint, i3 = r3 && Ee(r3, Se);
        return i3 ? new Pe(e4, { props: new O({ options: i3.values.value("options") }), value: n3, viewProps: t4.viewProps }) : new Ne(e4, { parser: (t5) => t5, props: O.fromObject({ formatter: Cn }), value: n3, viewProps: t4.viewProps });
      } }, Qo = { monitor: { defaultInterval: 200, defaultLineCount: 3 } }, Wo = y("mll");
      class Yo {
        constructor(t4, e4) {
          this.onValueUpdate_ = this.onValueUpdate_.bind(this), this.formatter_ = e4.formatter, this.element = t4.createElement("div"), this.element.classList.add(Wo()), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("textarea");
          n3.classList.add(Wo("i")), n3.style.height = `calc(var(--bld-us) * ${e4.lineCount})`, n3.readOnly = true, e4.viewProps.bindDisabled(n3), this.element.appendChild(n3), this.textareaElem_ = n3, e4.value.emitter.on("change", this.onValueUpdate_), this.value = e4.value, this.update_();
        }
        update_() {
          const t4 = this.textareaElem_, e4 = t4.scrollTop === t4.scrollHeight - t4.clientHeight, n3 = [];
          this.value.rawValue.forEach(((t5) => {
            void 0 !== t5 && n3.push(this.formatter_(t5));
          })), t4.textContent = n3.join("\n"), e4 && (t4.scrollTop = t4.scrollHeight);
        }
        onValueUpdate_() {
          this.update_();
        }
      }
      class Ko {
        constructor(t4, e4) {
          this.value = e4.value, this.viewProps = e4.viewProps, this.view = new Yo(t4, { formatter: e4.formatter, lineCount: e4.lineCount, value: this.value, viewProps: this.viewProps });
        }
      }
      const Xo = y("sgl");
      class $o {
        constructor(t4, e4) {
          this.onValueUpdate_ = this.onValueUpdate_.bind(this), this.formatter_ = e4.formatter, this.element = t4.createElement("div"), this.element.classList.add(Xo()), e4.viewProps.bindClassModifiers(this.element);
          const n3 = t4.createElement("input");
          n3.classList.add(Xo("i")), n3.readOnly = true, n3.type = "text", e4.viewProps.bindDisabled(n3), this.element.appendChild(n3), this.inputElement = n3, e4.value.emitter.on("change", this.onValueUpdate_), this.value = e4.value, this.update_();
        }
        update_() {
          const t4 = this.value.rawValue, e4 = t4[t4.length - 1];
          this.inputElement.value = void 0 !== e4 ? this.formatter_(e4) : "";
        }
        onValueUpdate_() {
          this.update_();
        }
      }
      class Zo {
        constructor(t4, e4) {
          this.value = e4.value, this.viewProps = e4.viewProps, this.view = new $o(t4, { formatter: e4.formatter, value: this.value, viewProps: this.viewProps });
        }
      }
      const Jo = { id: "monitor-bool", type: "monitor", accept: (t4, e4) => {
        if ("boolean" != typeof t4) return null;
        const n3 = z(e4, { lineCount: j.optional.number });
        return n3 ? { initialValue: t4, params: n3 } : null;
      }, binding: { reader: (t4) => je }, controller: (t4) => {
        var e4;
        return 1 === t4.value.rawValue.length ? new Zo(t4.document, { formatter: ze, value: t4.value, viewProps: t4.viewProps }) : new Ko(t4.document, { formatter: ze, lineCount: null !== (e4 = t4.params.lineCount) && void 0 !== e4 ? e4 : Qo.monitor.defaultLineCount, value: t4.value, viewProps: t4.viewProps });
      } }, ta = y("grl");
      class ea {
        constructor(t4, e4) {
          this.onCursorChange_ = this.onCursorChange_.bind(this), this.onValueUpdate_ = this.onValueUpdate_.bind(this), this.element = t4.createElement("div"), this.element.classList.add(ta()), e4.viewProps.bindClassModifiers(this.element), this.formatter_ = e4.formatter, this.props_ = e4.props, this.cursor_ = e4.cursor, this.cursor_.emitter.on("change", this.onCursorChange_);
          const n3 = t4.createElementNS(X, "svg");
          n3.classList.add(ta("g")), n3.style.height = `calc(var(--bld-us) * ${e4.lineCount})`, this.element.appendChild(n3), this.svgElem_ = n3;
          const r3 = t4.createElementNS(X, "polyline");
          this.svgElem_.appendChild(r3), this.lineElem_ = r3;
          const i3 = t4.createElement("div");
          i3.classList.add(ta("t"), y("tt")()), this.element.appendChild(i3), this.tooltipElem_ = i3, e4.value.emitter.on("change", this.onValueUpdate_), this.value = e4.value, this.update_();
        }
        get graphElement() {
          return this.svgElem_;
        }
        update_() {
          const t4 = this.svgElem_.getBoundingClientRect(), e4 = this.value.rawValue.length - 1, n3 = this.props_.get("minValue"), r3 = this.props_.get("maxValue"), i3 = [];
          this.value.rawValue.forEach(((o3, a4) => {
            if (void 0 === o3) return;
            const s4 = Nn(a4, 0, e4, 0, t4.width), l3 = Nn(o3, n3, r3, t4.height, 0);
            i3.push([s4, l3].join(","));
          })), this.lineElem_.setAttributeNS(null, "points", i3.join(" "));
          const o2 = this.tooltipElem_, a3 = this.value.rawValue[this.cursor_.rawValue];
          if (void 0 === a3) return void o2.classList.remove(ta("t", "a"));
          const s3 = Nn(this.cursor_.rawValue, 0, e4, 0, t4.width), l2 = Nn(a3, n3, r3, t4.height, 0);
          o2.style.left = `${s3}px`, o2.style.top = `${l2}px`, o2.textContent = `${this.formatter_(a3)}`, o2.classList.contains(ta("t", "a")) || (o2.classList.add(ta("t", "a"), ta("t", "in")), $(o2), o2.classList.remove(ta("t", "in")));
        }
        onValueUpdate_() {
          this.update_();
        }
        onCursorChange_() {
          this.update_();
        }
      }
      class na {
        constructor(t4, e4) {
          if (this.onGraphMouseMove_ = this.onGraphMouseMove_.bind(this), this.onGraphMouseLeave_ = this.onGraphMouseLeave_.bind(this), this.onGraphPointerDown_ = this.onGraphPointerDown_.bind(this), this.onGraphPointerMove_ = this.onGraphPointerMove_.bind(this), this.onGraphPointerUp_ = this.onGraphPointerUp_.bind(this), this.props_ = e4.props, this.value = e4.value, this.viewProps = e4.viewProps, this.cursor_ = R(-1), this.view = new ea(t4, { cursor: this.cursor_, formatter: e4.formatter, lineCount: e4.lineCount, props: this.props_, value: this.value, viewProps: this.viewProps }), J(t4)) {
            const t5 = new Dn(this.view.element);
            t5.emitter.on("down", this.onGraphPointerDown_), t5.emitter.on("move", this.onGraphPointerMove_), t5.emitter.on("up", this.onGraphPointerUp_);
          } else this.view.element.addEventListener("mousemove", this.onGraphMouseMove_), this.view.element.addEventListener("mouseleave", this.onGraphMouseLeave_);
        }
        onGraphMouseLeave_() {
          this.cursor_.rawValue = -1;
        }
        onGraphMouseMove_(t4) {
          const e4 = this.view.element.getBoundingClientRect();
          this.cursor_.rawValue = Math.floor(Nn(t4.offsetX, 0, e4.width, 0, this.value.rawValue.length));
        }
        onGraphPointerDown_(t4) {
          this.onGraphPointerMove_(t4);
        }
        onGraphPointerMove_(t4) {
          t4.data.point ? this.cursor_.rawValue = Math.floor(Nn(t4.data.point.x, 0, t4.data.bounds.width, 0, this.value.rawValue.length)) : this.cursor_.rawValue = -1;
        }
        onGraphPointerUp_() {
          this.cursor_.rawValue = -1;
        }
      }
      function ra(t4) {
        return "format" in t4 && !u(t4.format) ? t4.format : En(2);
      }
      function ia(t4) {
        var e4;
        return 1 === t4.value.rawValue.length ? new Zo(t4.document, { formatter: ra(t4.params), value: t4.value, viewProps: t4.viewProps }) : new Ko(t4.document, { formatter: ra(t4.params), lineCount: null !== (e4 = t4.params.lineCount) && void 0 !== e4 ? e4 : Qo.monitor.defaultLineCount, value: t4.value, viewProps: t4.viewProps });
      }
      function oa(t4) {
        var e4, n3, r3;
        return new na(t4.document, { formatter: ra(t4.params), lineCount: null !== (e4 = t4.params.lineCount) && void 0 !== e4 ? e4 : Qo.monitor.defaultLineCount, props: O.fromObject({ maxValue: null !== (n3 = "max" in t4.params ? t4.params.max : null) && void 0 !== n3 ? n3 : 100, minValue: null !== (r3 = "min" in t4.params ? t4.params.min : null) && void 0 !== r3 ? r3 : 0 }), value: t4.value, viewProps: t4.viewProps });
      }
      function aa(t4) {
        return "view" in t4 && "graph" === t4.view;
      }
      const sa = { id: "monitor-number", type: "monitor", accept: (t4, e4) => {
        if ("number" != typeof t4) return null;
        const n3 = j, r3 = z(e4, { format: n3.optional.function, lineCount: n3.optional.number, max: n3.optional.number, min: n3.optional.number, view: n3.optional.string });
        return r3 ? { initialValue: t4, params: r3 } : null;
      }, binding: { defaultBufferSize: (t4) => aa(t4) ? 64 : 1, reader: (t4) => wn }, controller: (t4) => aa(t4.params) ? oa(t4) : ia(t4) }, la = { id: "monitor-string", type: "monitor", accept: (t4, e4) => {
        if ("string" != typeof t4) return null;
        const n3 = j, r3 = z(e4, { lineCount: n3.optional.number, multiline: n3.optional.boolean });
        return r3 ? { initialValue: t4, params: r3 } : null;
      }, binding: { reader: (t4) => Tn }, controller: (t4) => {
        var e4;
        const n3 = t4.value;
        return n3.rawValue.length > 1 || "multiline" in t4.params && t4.params.multiline ? new Ko(t4.document, { formatter: Cn, lineCount: null !== (e4 = t4.params.lineCount) && void 0 !== e4 ? e4 : Qo.monitor.defaultLineCount, value: n3, viewProps: t4.viewProps }) : new Zo(t4.document, { formatter: Cn, value: n3, viewProps: t4.viewProps });
      } };
      function ua(t4, e4) {
        var n3;
        const r3 = t4.accept(e4.target.read(), e4.params);
        if (u(r3)) return null;
        const i3 = j, o2 = { target: e4.target, initialValue: r3.initialValue, params: r3.params }, a3 = t4.binding.reader(o2), s3 = t4.binding.constraint ? t4.binding.constraint(o2) : void 0, l2 = R(a3(r3.initialValue), { constraint: s3, equals: t4.binding.equals }), c2 = new ge({ reader: a3, target: e4.target, value: l2, writer: t4.binding.writer(o2) }), d2 = i3.optional.boolean(e4.params.disabled).value, f2 = i3.optional.boolean(e4.params.hidden).value, h2 = t4.controller({ constraint: s3, document: e4.document, initialValue: r3.initialValue, params: r3.params, value: c2.value, viewProps: V.create({ disabled: d2, hidden: f2 }) });
        return new It(e4.document, { binding: c2, blade: gt(), props: O.fromObject({ label: "label" in e4.params ? null !== (n3 = i3.optional.string(e4.params.label).value) && void 0 !== n3 ? n3 : null : e4.target.key }), valueController: h2 });
      }
      function ca(t4, e4) {
        return 0 === e4 ? new pe() : new me(t4, null != e4 ? e4 : Qo.monitor.defaultInterval);
      }
      function da(t4, e4) {
        var n3, r3, i3;
        const o2 = j, a3 = t4.accept(e4.target.read(), e4.params);
        if (u(a3)) return null;
        const s3 = { target: e4.target, initialValue: a3.initialValue, params: a3.params }, l2 = t4.binding.reader(s3), c2 = null !== (r3 = null !== (n3 = o2.optional.number(e4.params.bufferSize).value) && void 0 !== n3 ? n3 : t4.binding.defaultBufferSize && t4.binding.defaultBufferSize(a3.params)) && void 0 !== r3 ? r3 : 1, d2 = o2.optional.number(e4.params.interval).value, f2 = new we({ reader: l2, target: e4.target, ticker: ca(e4.document, d2), value: ye(c2) }), h2 = o2.optional.boolean(e4.params.disabled).value, p2 = o2.optional.boolean(e4.params.hidden).value, m2 = t4.controller({ document: e4.document, params: a3.params, value: f2.value, viewProps: V.create({ disabled: h2, hidden: p2 }) });
        return new Pt(e4.document, { binding: f2, blade: gt(), props: O.fromObject({ label: "label" in e4.params ? null !== (i3 = o2.optional.string(e4.params.label).value) && void 0 !== i3 ? i3 : null : e4.target.key }), valueController: m2 });
      }
      class fa {
        constructor() {
          this.pluginsMap_ = { blades: [], inputs: [], monitors: [] };
        }
        getAll() {
          return [...this.pluginsMap_.blades, ...this.pluginsMap_.inputs, ...this.pluginsMap_.monitors];
        }
        register(t4) {
          "blade" === t4.type ? this.pluginsMap_.blades.unshift(t4) : "input" === t4.type ? this.pluginsMap_.inputs.unshift(t4) : "monitor" === t4.type && this.pluginsMap_.monitors.unshift(t4);
        }
        createInput(t4, e4, n3) {
          if (u(e4.read())) throw new h({ context: { key: e4.key }, type: "nomatchingcontroller" });
          const r3 = this.pluginsMap_.inputs.reduce(((r4, i3) => null != r4 ? r4 : ua(i3, { document: t4, target: e4, params: n3 })), null);
          if (r3) return r3;
          throw new h({ context: { key: e4.key }, type: "nomatchingcontroller" });
        }
        createMonitor(t4, e4, n3) {
          const r3 = this.pluginsMap_.monitors.reduce(((r4, i3) => null != r4 ? r4 : da(i3, { document: t4, params: n3, target: e4 })), null);
          if (r3) return r3;
          throw new h({ context: { key: e4.key }, type: "nomatchingcontroller" });
        }
        createBlade(t4, e4) {
          const n3 = this.pluginsMap_.blades.reduce(((n4, r3) => null != n4 ? n4 : he(r3, { document: t4, params: e4 })), null);
          if (!n3) throw new h({ type: "nomatchingview", context: { params: e4 } });
          return n3;
        }
        createBladeApi(t4) {
          if (t4 instanceof It) return new Ct(t4);
          if (t4 instanceof Pt) return new kt(t4);
          if (t4 instanceof Ht) return new Lt(t4, this);
          const e4 = this.pluginsMap_.blades.reduce(((e5, n3) => null != e5 ? e5 : n3.api({ controller: t4, pool: this })), null);
          if (!e4) throw h.shouldNeverHappen();
          return e4;
        }
      }
      function ha() {
        const t4 = new fa();
        return [Aa, No, Go, Vo, _o, uo, lo, io, ur, Jo, la, sa, pt, Yt, te, fe].forEach(((e4) => {
          t4.register(e4);
        })), t4;
      }
      function pa(t4) {
        return wo.isObject(t4) ? new wo(t4.x, t4.y) : new wo();
      }
      function ma(t4, e4) {
        t4.writeProperty("x", e4.x), t4.writeProperty("y", e4.y);
      }
      function ga(t4, e4) {
        if (!t4) return;
        const n3 = [], r3 = go(t4, e4);
        r3 && n3.push(r3);
        const i3 = vo(t4);
        return i3 && n3.push(i3), new Ae(n3);
      }
      function va(t4, e4) {
        return new co({ assembly: Ao, components: [ga("x" in t4 ? t4.x : void 0, e4.x), ga("y" in t4 ? t4.y : void 0, e4.y)] });
      }
      function ya(t4, e4) {
        const [n3, r3] = t4 ? yo(t4) : [];
        if (!u(n3) || !u(r3)) return Math.max(Math.abs(null != n3 ? n3 : 0), Math.abs(null != r3 ? r3 : 0));
        const i3 = rr(t4);
        return Math.max(10 * Math.abs(i3), 10 * Math.abs(e4));
      }
      function ba(t4, e4) {
        const n3 = e4 instanceof co ? e4.components[0] : void 0, r3 = e4 instanceof co ? e4.components[1] : void 0, i3 = ya(n3, t4.x), o2 = ya(r3, t4.y);
        return Math.max(i3, o2);
      }
      function _a(t4, e4) {
        return { baseStep: rr(e4), constraint: e4, textProps: O.fromObject({ draggingScale: ir(e4, t4), formatter: En(nr(e4, t4)) }) };
      }
      function wa(t4) {
        if (!("y" in t4)) return false;
        const e4 = t4.y;
        return !!e4 && "inverted" in e4 && !!e4.inverted;
      }
      const Aa = { id: "input-point2d", type: "input", accept: (t4, e4) => {
        if (!wo.isObject(t4)) return null;
        const n3 = j, r3 = z(e4, { expanded: n3.optional.boolean, picker: n3.optional.custom($n), x: n3.optional.custom(Zn), y: n3.optional.object({ inverted: n3.optional.boolean, max: n3.optional.number, min: n3.optional.number, step: n3.optional.number }) });
        return r3 ? { initialValue: t4, params: r3 } : null;
      }, binding: { reader: (t4) => pa, constraint: (t4) => va(t4.params, t4.initialValue), equals: wo.equals, writer: (t4) => ma }, controller: (t4) => {
        const e4 = t4.document, n3 = t4.value, r3 = t4.constraint;
        if (!(r3 instanceof co)) throw h.shouldNeverHappen();
        const i3 = "expanded" in t4.params ? t4.params.expanded : void 0, o2 = "picker" in t4.params ? t4.params.picker : void 0;
        return new ko(e4, { axes: [_a(n3.rawValue.x, r3.components[0]), _a(n3.rawValue.y, r3.components[1])], expanded: null != i3 && i3, invertsY: wa(t4.params), maxValue: ba(n3.rawValue, r3), parser: _n, pickerLayout: null != o2 ? o2 : "popup", value: n3, viewProps: t4.viewProps });
      } };
      class Ea extends n2 {
        constructor(t4) {
          super(t4), this.emitter_ = new g(), this.controller_.valueController.value.emitter.on("change", ((t5) => {
            this.emitter_.emit("change", { event: new i2(this, t5.rawValue) });
          }));
        }
        get label() {
          return this.controller_.props.get("label");
        }
        set label(t4) {
          this.controller_.props.set("label", t4);
        }
        get options() {
          return this.controller_.valueController.props.get("options");
        }
        set options(t4) {
          this.controller_.valueController.props.set("options", t4);
        }
        get value() {
          return this.controller_.valueController.value.rawValue;
        }
        set value(t4) {
          this.controller_.valueController.value.rawValue = t4;
        }
        on(t4, e4) {
          const n3 = e4.bind(this);
          return this.emitter_.on(t4, ((t5) => {
            n3(t5.event);
          })), this;
        }
      }
      class xa extends n2 {
        constructor(t4) {
          super(t4), this.emitter_ = new g(), this.controller_.valueController.value.emitter.on("change", ((t5) => {
            this.emitter_.emit("change", { event: new i2(this, t5.rawValue) });
          }));
        }
        get label() {
          return this.controller_.props.get("label");
        }
        set label(t4) {
          this.controller_.props.set("label", t4);
        }
        get maxValue() {
          return this.controller_.valueController.sliderController.props.get("maxValue");
        }
        set maxValue(t4) {
          this.controller_.valueController.sliderController.props.set("maxValue", t4);
        }
        get minValue() {
          return this.controller_.valueController.sliderController.props.get("minValue");
        }
        set minValue(t4) {
          this.controller_.valueController.sliderController.props.set("minValue", t4);
        }
        get value() {
          return this.controller_.valueController.value.rawValue;
        }
        set value(t4) {
          this.controller_.valueController.value.rawValue = t4;
        }
        on(t4, e4) {
          const n3 = e4.bind(this);
          return this.emitter_.on(t4, ((t5) => {
            n3(t5.event);
          })), this;
        }
      }
      class Sa extends n2 {
        constructor(t4) {
          super(t4), this.emitter_ = new g(), this.controller_.valueController.value.emitter.on("change", ((t5) => {
            this.emitter_.emit("change", { event: new i2(this, t5.rawValue) });
          }));
        }
        get label() {
          return this.controller_.props.get("label");
        }
        set label(t4) {
          this.controller_.props.set("label", t4);
        }
        get formatter() {
          return this.controller_.valueController.props.get("formatter");
        }
        set formatter(t4) {
          this.controller_.valueController.props.set("formatter", t4);
        }
        get value() {
          return this.controller_.valueController.value.rawValue;
        }
        set value(t4) {
          this.controller_.valueController.value.rawValue = t4;
        }
        on(t4, e4) {
          const n3 = e4.bind(this);
          return this.emitter_.on(t4, ((t5) => {
            n3(t5.event);
          })), this;
        }
      }
      const Ta = { id: "list", type: "blade", accept(t4) {
        const e4 = j, n3 = z(t4, { options: e4.required.custom(Xn), value: e4.required.raw, view: e4.required.constant("list"), label: e4.optional.string });
        return n3 ? { params: n3 } : null;
      }, controller(t4) {
        const e4 = new Se(Jn(t4.params.options)), n3 = R(t4.params.value, { constraint: e4 }), r3 = new Pe(t4.document, { props: new O({ options: e4.values.value("options") }), value: n3, viewProps: t4.viewProps });
        return new Kt(t4.document, { blade: t4.blade, props: O.fromObject({ label: t4.params.label }), valueController: r3 });
      }, api: (t4) => t4.controller instanceof Kt && t4.controller.valueController instanceof Pe ? new Ea(t4.controller) : null };
      function Ca(t4) {
        return t4.reduce(((t5, e4) => Object.assign(t5, { [e4.presetKey]: e4.read() })), {});
      }
      function Ia(t4, e4) {
        t4.forEach(((t5) => {
          const n3 = e4[t5.target.presetKey];
          void 0 !== n3 && t5.writer(t5.target, t5.reader(n3));
        }));
      }
      class ka extends Dt {
        constructor(t4, e4) {
          super(t4, e4);
        }
        get element() {
          return this.controller_.view.element;
        }
        importPreset(t4) {
          Ia(this.controller_.rackController.rack.find(It).map(((t5) => t5.binding)), t4), this.refresh();
        }
        exportPreset() {
          return Ca(this.controller_.rackController.rack.find(It).map(((t4) => t4.binding.target)));
        }
        refresh() {
          this.controller_.rackController.rack.find(It).forEach(((t4) => {
            t4.binding.read();
          })), this.controller_.rackController.rack.find(Pt).forEach(((t4) => {
            t4.binding.read();
          }));
        }
      }
      class Pa extends Wt {
        constructor(t4, e4) {
          super(t4, { expanded: e4.expanded, blade: e4.blade, props: e4.props, root: true, viewProps: e4.viewProps });
        }
      }
      const Ra = { id: "slider", type: "blade", accept(t4) {
        const e4 = j, n3 = z(t4, { max: e4.required.number, min: e4.required.number, view: e4.required.constant("slider"), format: e4.optional.function, label: e4.optional.string, value: e4.optional.number });
        return n3 ? { params: n3 } : null;
      }, controller(t4) {
        var e4, n3;
        const r3 = null !== (e4 = t4.params.value) && void 0 !== e4 ? e4 : 0, i3 = new xe({ max: t4.params.max, min: t4.params.min }), o2 = new Yn(t4.document, { baseStep: 1, parser: _n, sliderProps: new O({ maxValue: i3.values.value("max"), minValue: i3.values.value("min") }), textProps: O.fromObject({ draggingScale: ir(void 0, r3), formatter: null !== (n3 = t4.params.format) && void 0 !== n3 ? n3 : An }), value: R(r3, { constraint: i3 }), viewProps: t4.viewProps });
        return new Kt(t4.document, { blade: t4.blade, props: O.fromObject({ label: t4.params.label }), valueController: o2 });
      }, api: (t4) => t4.controller instanceof Kt && t4.controller.valueController instanceof Yn ? new xa(t4.controller) : null }, Oa = { id: "text", type: "blade", accept(t4) {
        const e4 = j, n3 = z(t4, { parse: e4.required.function, value: e4.required.raw, view: e4.required.constant("text"), format: e4.optional.function, label: e4.optional.string });
        return n3 ? { params: n3 } : null;
      }, controller(t4) {
        var e4;
        const n3 = new Ne(t4.document, { parser: t4.params.parse, props: O.fromObject({ formatter: null !== (e4 = t4.params.format) && void 0 !== e4 ? e4 : (t5) => String(t5) }), value: R(t4.params.value), viewProps: t4.viewProps });
        return new Kt(t4.document, { blade: t4.blade, props: O.fromObject({ label: t4.params.label }), valueController: n3 });
      }, api: (t4) => t4.controller instanceof Kt && t4.controller.valueController instanceof Ne ? new Sa(t4.controller) : null };
      function Ma(t4) {
        const e4 = t4.createElement("div");
        return e4.classList.add(y("dfw")()), t4.body && t4.body.appendChild(e4), e4;
      }
      function La(t4, e4, n3) {
        if (t4.querySelector(`style[data-tp-style=${e4}]`)) return;
        const r3 = t4.createElement("style");
        r3.dataset.tpStyle = e4, r3.textContent = n3, t4.head.appendChild(r3);
      }
      class Da extends ka {
        constructor(t4) {
          var e4, n3;
          const r3 = null != t4 ? t4 : {}, i3 = null !== (e4 = r3.document) && void 0 !== e4 ? e4 : et(), o2 = ha();
          super(new Pa(i3, { expanded: r3.expanded, blade: gt(), props: O.fromObject({ title: r3.title }), viewProps: V.create() }), o2), this.pool_ = o2, this.containerElem_ = null !== (n3 = r3.container) && void 0 !== n3 ? n3 : Ma(i3), this.containerElem_.appendChild(this.element), this.doc_ = i3, this.usesDefaultWrapper_ = !r3.container, this.setUpDefaultPlugins_();
        }
        get document() {
          if (!this.doc_) throw h.alreadyDisposed();
          return this.doc_;
        }
        dispose() {
          const t4 = this.containerElem_;
          if (!t4) throw h.alreadyDisposed();
          if (this.usesDefaultWrapper_) {
            const e4 = t4.parentElement;
            e4 && e4.removeChild(t4);
          }
          this.containerElem_ = null, this.doc_ = null, super.dispose();
        }
        registerPlugin(t4) {
          ("plugin" in t4 ? [t4.plugin] : "plugins" in t4 ? t4.plugins : []).forEach(((t5) => {
            this.pool_.register(t5), this.embedPluginStyle_(t5);
          }));
        }
        embedPluginStyle_(t4) {
          t4.css && La(this.document, `plugin-${t4.id}`, t4.css);
        }
        setUpDefaultPlugins_() {
          La(this.document, "default", '.tp-tbiv_b,.tp-coltxtv_ms,.tp-ckbv_i,.tp-rotv_b,.tp-fldv_b,.tp-mllv_i,.tp-sglv_i,.tp-grlv_g,.tp-txtv_i,.tp-p2dpv_p,.tp-colswv_sw,.tp-p2dv_b,.tp-btnv_b,.tp-lstv_s{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-p2dv_b,.tp-btnv_b,.tp-lstv_s{background-color:var(--btn-bg);border-radius:var(--elm-br);color:var(--btn-fg);cursor:pointer;display:block;font-weight:bold;height:var(--bld-us);line-height:var(--bld-us);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-p2dv_b:hover,.tp-btnv_b:hover,.tp-lstv_s:hover{background-color:var(--btn-bg-h)}.tp-p2dv_b:focus,.tp-btnv_b:focus,.tp-lstv_s:focus{background-color:var(--btn-bg-f)}.tp-p2dv_b:active,.tp-btnv_b:active,.tp-lstv_s:active{background-color:var(--btn-bg-a)}.tp-p2dv_b:disabled,.tp-btnv_b:disabled,.tp-lstv_s:disabled{opacity:.5}.tp-txtv_i,.tp-p2dpv_p,.tp-colswv_sw{background-color:var(--in-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--bld-us);line-height:var(--bld-us);min-width:0;width:100%}.tp-txtv_i:hover,.tp-p2dpv_p:hover,.tp-colswv_sw:hover{background-color:var(--in-bg-h)}.tp-txtv_i:focus,.tp-p2dpv_p:focus,.tp-colswv_sw:focus{background-color:var(--in-bg-f)}.tp-txtv_i:active,.tp-p2dpv_p:active,.tp-colswv_sw:active{background-color:var(--in-bg-a)}.tp-txtv_i:disabled,.tp-p2dpv_p:disabled,.tp-colswv_sw:disabled{opacity:.5}.tp-mllv_i,.tp-sglv_i,.tp-grlv_g{background-color:var(--mo-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--mo-fg);height:var(--bld-us);scrollbar-color:currentColor rgba(0,0,0,0);scrollbar-width:thin;width:100%}.tp-mllv_i::-webkit-scrollbar,.tp-sglv_i::-webkit-scrollbar,.tp-grlv_g::-webkit-scrollbar{height:8px;width:8px}.tp-mllv_i::-webkit-scrollbar-corner,.tp-sglv_i::-webkit-scrollbar-corner,.tp-grlv_g::-webkit-scrollbar-corner{background-color:rgba(0,0,0,0)}.tp-mllv_i::-webkit-scrollbar-thumb,.tp-sglv_i::-webkit-scrollbar-thumb,.tp-grlv_g::-webkit-scrollbar-thumb{background-clip:padding-box;background-color:currentColor;border:rgba(0,0,0,0) solid 2px;border-radius:4px}.tp-rotv{--font-family: var(--tp-font-family, Roboto Mono, Source Code Pro, Menlo, Courier, monospace);--bs-br: var(--tp-base-border-radius, 6px);--cnt-h-p: var(--tp-container-horizontal-padding, 4px);--cnt-v-p: var(--tp-container-vertical-padding, 4px);--elm-br: var(--tp-element-border-radius, 2px);--bld-s: var(--tp-blade-spacing, 4px);--bld-us: var(--tp-blade-unit-size, 20px);--bs-bg: var(--tp-base-background-color, hsl(230, 7%, 17%));--bs-sh: var(--tp-base-shadow-color, rgba(0, 0, 0, 0.2));--btn-bg: var(--tp-button-background-color, hsl(230, 7%, 70%));--btn-bg-a: var(--tp-button-background-color-active, #d6d7db);--btn-bg-f: var(--tp-button-background-color-focus, #c8cad0);--btn-bg-h: var(--tp-button-background-color-hover, #bbbcc4);--btn-fg: var(--tp-button-foreground-color, hsl(230, 7%, 17%));--cnt-bg: var(--tp-container-background-color, rgba(187, 188, 196, 0.1));--cnt-bg-a: var(--tp-container-background-color-active, rgba(187, 188, 196, 0.25));--cnt-bg-f: var(--tp-container-background-color-focus, rgba(187, 188, 196, 0.2));--cnt-bg-h: var(--tp-container-background-color-hover, rgba(187, 188, 196, 0.15));--cnt-fg: var(--tp-container-foreground-color, hsl(230, 7%, 75%));--in-bg: var(--tp-input-background-color, rgba(187, 188, 196, 0.1));--in-bg-a: var(--tp-input-background-color-active, rgba(187, 188, 196, 0.25));--in-bg-f: var(--tp-input-background-color-focus, rgba(187, 188, 196, 0.2));--in-bg-h: var(--tp-input-background-color-hover, rgba(187, 188, 196, 0.15));--in-fg: var(--tp-input-foreground-color, hsl(230, 7%, 75%));--lbl-fg: var(--tp-label-foreground-color, rgba(187, 188, 196, 0.7));--mo-bg: var(--tp-monitor-background-color, rgba(0, 0, 0, 0.2));--mo-fg: var(--tp-monitor-foreground-color, rgba(187, 188, 196, 0.7));--grv-fg: var(--tp-groove-foreground-color, rgba(187, 188, 196, 0.1))}.tp-rotv_c>.tp-cntv.tp-v-lst,.tp-tabv_c .tp-brkv>.tp-cntv.tp-v-lst,.tp-fldv_c>.tp-cntv.tp-v-lst{margin-bottom:calc(-1*var(--cnt-v-p))}.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-tabv_c .tp-brkv>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_c{border-bottom-left-radius:0}.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-tabv_c .tp-brkv>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_b{border-bottom-left-radius:0}.tp-rotv_c>*:not(.tp-v-fst),.tp-tabv_c .tp-brkv>*:not(.tp-v-fst),.tp-fldv_c>*:not(.tp-v-fst){margin-top:var(--bld-s)}.tp-rotv_c>.tp-sprv:not(.tp-v-fst),.tp-tabv_c .tp-brkv>.tp-sprv:not(.tp-v-fst),.tp-fldv_c>.tp-sprv:not(.tp-v-fst),.tp-rotv_c>.tp-cntv:not(.tp-v-fst),.tp-tabv_c .tp-brkv>.tp-cntv:not(.tp-v-fst),.tp-fldv_c>.tp-cntv:not(.tp-v-fst){margin-top:var(--cnt-v-p)}.tp-rotv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-tabv_c .tp-brkv>.tp-sprv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-rotv_c>.tp-cntv+*:not(.tp-v-hidden),.tp-tabv_c .tp-brkv>.tp-cntv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-cntv+*:not(.tp-v-hidden){margin-top:var(--cnt-v-p)}.tp-rotv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-tabv_c .tp-brkv>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-fldv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-rotv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-tabv_c .tp-brkv>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-fldv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv{margin-top:0}.tp-tabv_c .tp-brkv>.tp-cntv,.tp-fldv_c>.tp-cntv{margin-left:4px}.tp-tabv_c .tp-brkv>.tp-fldv>.tp-fldv_b,.tp-fldv_c>.tp-fldv>.tp-fldv_b{border-top-left-radius:var(--elm-br);border-bottom-left-radius:var(--elm-br)}.tp-tabv_c .tp-brkv>.tp-fldv.tp-fldv-expanded>.tp-fldv_b,.tp-fldv_c>.tp-fldv.tp-fldv-expanded>.tp-fldv_b{border-bottom-left-radius:0}.tp-tabv_c .tp-brkv .tp-fldv>.tp-fldv_c,.tp-fldv_c .tp-fldv>.tp-fldv_c{border-bottom-left-radius:var(--elm-br)}.tp-tabv_c .tp-brkv>.tp-cntv+.tp-fldv>.tp-fldv_b,.tp-fldv_c>.tp-cntv+.tp-fldv>.tp-fldv_b{border-top-left-radius:0}.tp-tabv_c .tp-brkv>.tp-cntv+.tp-tabv>.tp-tabv_t,.tp-fldv_c>.tp-cntv+.tp-tabv>.tp-tabv_t{border-top-left-radius:0}.tp-tabv_c .tp-brkv>.tp-tabv>.tp-tabv_t,.tp-fldv_c>.tp-tabv>.tp-tabv_t{border-top-left-radius:var(--elm-br)}.tp-tabv_c .tp-brkv .tp-tabv>.tp-tabv_c,.tp-fldv_c .tp-tabv>.tp-tabv_c{border-bottom-left-radius:var(--elm-br)}.tp-rotv_b,.tp-fldv_b{background-color:var(--cnt-bg);color:var(--cnt-fg);cursor:pointer;display:block;height:calc(var(--bld-us) + 4px);line-height:calc(var(--bld-us) + 4px);overflow:hidden;padding-left:var(--cnt-h-p);padding-right:calc(4px + var(--bld-us) + var(--cnt-h-p));position:relative;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%;transition:border-radius .2s ease-in-out .2s}.tp-rotv_b:hover,.tp-fldv_b:hover{background-color:var(--cnt-bg-h)}.tp-rotv_b:focus,.tp-fldv_b:focus{background-color:var(--cnt-bg-f)}.tp-rotv_b:active,.tp-fldv_b:active{background-color:var(--cnt-bg-a)}.tp-rotv_b:disabled,.tp-fldv_b:disabled{opacity:.5}.tp-rotv_m,.tp-fldv_m{background:linear-gradient(to left, var(--cnt-fg), var(--cnt-fg) 2px, transparent 2px, transparent 4px, var(--cnt-fg) 4px);border-radius:2px;bottom:0;content:"";display:block;height:6px;right:calc(var(--cnt-h-p) + (var(--bld-us) + 4px - 6px)/2 - 2px);margin:auto;opacity:.5;position:absolute;top:0;transform:rotate(90deg);transition:transform .2s ease-in-out;width:6px}.tp-rotv.tp-rotv-expanded .tp-rotv_m,.tp-fldv.tp-fldv-expanded>.tp-fldv_b>.tp-fldv_m{transform:none}.tp-rotv_c,.tp-fldv_c{box-sizing:border-box;height:0;opacity:0;overflow:hidden;padding-bottom:0;padding-top:0;position:relative;transition:height .2s ease-in-out,opacity .2s linear,padding .2s ease-in-out}.tp-rotv.tp-rotv-cpl:not(.tp-rotv-expanded) .tp-rotv_c,.tp-fldv.tp-fldv-cpl:not(.tp-fldv-expanded)>.tp-fldv_c{display:none}.tp-rotv.tp-rotv-expanded .tp-rotv_c,.tp-fldv.tp-fldv-expanded>.tp-fldv_c{opacity:1;padding-bottom:var(--cnt-v-p);padding-top:var(--cnt-v-p);transform:none;overflow:visible;transition:height .2s ease-in-out,opacity .2s linear .2s,padding .2s ease-in-out}.tp-lstv,.tp-coltxtv_m{position:relative}.tp-lstv_s{padding:0 20px 0 4px;width:100%}.tp-lstv_m,.tp-coltxtv_mm{bottom:0;margin:auto;pointer-events:none;position:absolute;right:2px;top:0}.tp-lstv_m svg,.tp-coltxtv_mm svg{bottom:0;height:16px;margin:auto;position:absolute;right:0;top:0;width:16px}.tp-lstv_m svg path,.tp-coltxtv_mm svg path{fill:currentColor}.tp-pndtxtv,.tp-coltxtv_w{display:flex}.tp-pndtxtv_a,.tp-coltxtv_c{width:100%}.tp-pndtxtv_a+.tp-pndtxtv_a,.tp-coltxtv_c+.tp-pndtxtv_a,.tp-pndtxtv_a+.tp-coltxtv_c,.tp-coltxtv_c+.tp-coltxtv_c{margin-left:2px}.tp-btnv_b{width:100%}.tp-btnv_t{text-align:center}.tp-ckbv_l{display:block;position:relative}.tp-ckbv_i{left:0;opacity:0;position:absolute;top:0}.tp-ckbv_w{background-color:var(--in-bg);border-radius:var(--elm-br);cursor:pointer;display:block;height:var(--bld-us);position:relative;width:var(--bld-us)}.tp-ckbv_w svg{bottom:0;display:block;height:16px;left:0;margin:auto;opacity:0;position:absolute;right:0;top:0;width:16px}.tp-ckbv_w svg path{fill:none;stroke:var(--in-fg);stroke-width:2}.tp-ckbv_i:hover+.tp-ckbv_w{background-color:var(--in-bg-h)}.tp-ckbv_i:focus+.tp-ckbv_w{background-color:var(--in-bg-f)}.tp-ckbv_i:active+.tp-ckbv_w{background-color:var(--in-bg-a)}.tp-ckbv_i:checked+.tp-ckbv_w svg{opacity:1}.tp-ckbv.tp-v-disabled .tp-ckbv_w{opacity:.5}.tp-colv{position:relative}.tp-colv_h{display:flex}.tp-colv_s{flex-grow:0;flex-shrink:0;width:var(--bld-us)}.tp-colv_t{flex:1;margin-left:4px}.tp-colv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-colv.tp-colv-expanded.tp-colv-cpl .tp-colv_p{overflow:visible}.tp-colv.tp-colv-expanded .tp-colv_p{margin-top:var(--bld-s);opacity:1}.tp-colv .tp-popv{left:calc(-1*var(--cnt-h-p));right:calc(-1*var(--cnt-h-p));top:var(--bld-us)}.tp-colpv_h,.tp-colpv_ap{margin-left:6px;margin-right:6px}.tp-colpv_h{margin-top:var(--bld-s)}.tp-colpv_rgb{display:flex;margin-top:var(--bld-s);width:100%}.tp-colpv_a{display:flex;margin-top:var(--cnt-v-p);padding-top:calc(var(--cnt-v-p) + 2px);position:relative}.tp-colpv_a::before{background-color:var(--grv-fg);content:"";height:2px;left:calc(-1*var(--cnt-h-p));position:absolute;right:calc(-1*var(--cnt-h-p));top:0}.tp-colpv.tp-v-disabled .tp-colpv_a::before{opacity:.5}.tp-colpv_ap{align-items:center;display:flex;flex:3}.tp-colpv_at{flex:1;margin-left:4px}.tp-svpv{border-radius:var(--elm-br);outline:none;overflow:hidden;position:relative}.tp-svpv.tp-v-disabled{opacity:.5}.tp-svpv_c{cursor:crosshair;display:block;height:calc(var(--bld-us)*4);width:100%}.tp-svpv_m{border-radius:100%;border:rgba(255,255,255,.75) solid 2px;box-sizing:border-box;filter:drop-shadow(0 0 1px rgba(0, 0, 0, 0.3));height:12px;margin-left:-6px;margin-top:-6px;pointer-events:none;position:absolute;width:12px}.tp-svpv:focus .tp-svpv_m{border-color:#fff}.tp-hplv{cursor:pointer;height:var(--bld-us);outline:none;position:relative}.tp-hplv.tp-v-disabled{opacity:.5}.tp-hplv_c{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAABCAYAAABubagXAAAAQ0lEQVQoU2P8z8Dwn0GCgQEDi2OK/RBgYHjBgIpfovFh8j8YBIgzFGQxuqEgPhaDOT5gOhPkdCxOZeBg+IDFZZiGAgCaSSMYtcRHLgAAAABJRU5ErkJggg==);background-position:left top;background-repeat:no-repeat;background-size:100% 100%;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;position:absolute;top:50%;width:100%}.tp-hplv_m{border-radius:var(--elm-br);border:rgba(255,255,255,.75) solid 2px;box-shadow:0 0 2px rgba(0,0,0,.1);box-sizing:border-box;height:12px;left:50%;margin-left:-6px;margin-top:-6px;pointer-events:none;position:absolute;top:50%;width:12px}.tp-hplv:focus .tp-hplv_m{border-color:#fff}.tp-aplv{cursor:pointer;height:var(--bld-us);outline:none;position:relative;width:100%}.tp-aplv.tp-v-disabled{opacity:.5}.tp-aplv_b{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:4px 4px;background-position:0 0,2px 2px;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;overflow:hidden;position:absolute;top:50%;width:100%}.tp-aplv_c{bottom:0;left:0;position:absolute;right:0;top:0}.tp-aplv_m{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:12px 12px;background-position:0 0,6px 6px;border-radius:var(--elm-br);box-shadow:0 0 2px rgba(0,0,0,.1);height:12px;left:50%;margin-left:-6px;margin-top:-6px;overflow:hidden;pointer-events:none;position:absolute;top:50%;width:12px}.tp-aplv_p{border-radius:var(--elm-br);border:rgba(255,255,255,.75) solid 2px;box-sizing:border-box;bottom:0;left:0;position:absolute;right:0;top:0}.tp-aplv:focus .tp-aplv_p{border-color:#fff}.tp-colswv{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:10px 10px;background-position:0 0,5px 5px;border-radius:var(--elm-br);overflow:hidden}.tp-colswv.tp-v-disabled{opacity:.5}.tp-colswv_sw{border-radius:0}.tp-colswv_b{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;cursor:pointer;display:block;height:var(--bld-us);left:0;margin:0;outline:none;padding:0;position:absolute;top:0;width:var(--bld-us)}.tp-colswv_b:focus::after{border:rgba(255,255,255,.75) solid 2px;border-radius:var(--elm-br);bottom:0;content:"";display:block;left:0;position:absolute;right:0;top:0}.tp-coltxtv{display:flex;width:100%}.tp-coltxtv_m{margin-right:4px}.tp-coltxtv_ms{border-radius:var(--elm-br);color:var(--lbl-fg);cursor:pointer;height:var(--bld-us);line-height:var(--bld-us);padding:0 18px 0 4px}.tp-coltxtv_ms:hover{background-color:var(--in-bg-h)}.tp-coltxtv_ms:focus{background-color:var(--in-bg-f)}.tp-coltxtv_ms:active{background-color:var(--in-bg-a)}.tp-coltxtv_mm{color:var(--lbl-fg)}.tp-coltxtv.tp-v-disabled .tp-coltxtv_mm{opacity:.5}.tp-coltxtv_w{flex:1}.tp-dfwv{position:absolute;top:8px;right:8px;width:256px}.tp-fldv{position:relative}.tp-fldv.tp-fldv-not .tp-fldv_b{display:none}.tp-fldv_t{padding-left:4px}.tp-fldv_b:disabled .tp-fldv_m{display:none}.tp-fldv_c{padding-left:4px}.tp-fldv_i{bottom:0;color:var(--cnt-bg);left:0;overflow:hidden;position:absolute;top:calc(var(--bld-us) + 4px);width:var(--bs-br)}.tp-fldv_i::before{background-color:currentColor;bottom:0;content:"";left:0;position:absolute;top:0;width:4px}.tp-fldv_b:hover+.tp-fldv_i{color:var(--cnt-bg-h)}.tp-fldv_b:focus+.tp-fldv_i{color:var(--cnt-bg-f)}.tp-fldv_b:active+.tp-fldv_i{color:var(--cnt-bg-a)}.tp-fldv.tp-v-disabled>.tp-fldv_i{opacity:.5}.tp-grlv{position:relative}.tp-grlv_g{display:block;height:calc(var(--bld-us)*3)}.tp-grlv_g polyline{fill:none;stroke:var(--mo-fg);stroke-linejoin:round}.tp-grlv_t{margin-top:-4px;transition:left .05s,top .05s;visibility:hidden}.tp-grlv_t.tp-grlv_t-a{visibility:visible}.tp-grlv_t.tp-grlv_t-in{transition:none}.tp-grlv.tp-v-disabled .tp-grlv_g{opacity:.5}.tp-grlv .tp-ttv{background-color:var(--mo-fg)}.tp-grlv .tp-ttv::before{border-top-color:var(--mo-fg)}.tp-lblv{align-items:center;display:flex;line-height:1.3;padding-left:var(--cnt-h-p);padding-right:var(--cnt-h-p)}.tp-lblv.tp-lblv-nol{display:block}.tp-lblv_l{color:var(--lbl-fg);flex:1;-webkit-hyphens:auto;hyphens:auto;overflow:hidden;padding-left:4px;padding-right:16px}.tp-lblv.tp-v-disabled .tp-lblv_l{opacity:.5}.tp-lblv.tp-lblv-nol .tp-lblv_l{display:none}.tp-lblv_v{align-self:flex-start;flex-grow:0;flex-shrink:0;width:160px}.tp-lblv.tp-lblv-nol .tp-lblv_v{width:100%}.tp-lstv_s{padding:0 20px 0 4px;width:100%}.tp-lstv_m{color:var(--btn-fg)}.tp-sglv_i{padding:0 4px}.tp-sglv.tp-v-disabled .tp-sglv_i{opacity:.5}.tp-mllv_i{display:block;height:calc(var(--bld-us)*3);line-height:var(--bld-us);padding:0 4px;resize:none;white-space:pre}.tp-mllv.tp-v-disabled .tp-mllv_i{opacity:.5}.tp-p2dv{position:relative}.tp-p2dv_h{display:flex}.tp-p2dv_b{height:var(--bld-us);margin-right:4px;position:relative;width:var(--bld-us)}.tp-p2dv_b svg{display:block;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}.tp-p2dv_b svg path{stroke:currentColor;stroke-width:2}.tp-p2dv_b svg circle{fill:currentColor}.tp-p2dv_t{flex:1}.tp-p2dv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-p2dv.tp-p2dv-expanded .tp-p2dv_p{margin-top:var(--bld-s);opacity:1}.tp-p2dv .tp-popv{left:calc(-1*var(--cnt-h-p));right:calc(-1*var(--cnt-h-p));top:var(--bld-us)}.tp-p2dpv{padding-left:calc(var(--bld-us) + 4px)}.tp-p2dpv_p{cursor:crosshair;height:0;overflow:hidden;padding-bottom:100%;position:relative}.tp-p2dpv.tp-v-disabled .tp-p2dpv_p{opacity:.5}.tp-p2dpv_g{display:block;height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%}.tp-p2dpv_ax{opacity:.1;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_l{opacity:.5;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_m{border:var(--in-fg) solid 1px;border-radius:50%;box-sizing:border-box;height:4px;margin-left:-2px;margin-top:-2px;position:absolute;width:4px}.tp-p2dpv_p:focus .tp-p2dpv_m{background-color:var(--in-fg);border-width:0}.tp-popv{background-color:var(--bs-bg);border-radius:6px;box-shadow:0 2px 4px var(--bs-sh);display:none;max-width:168px;padding:var(--cnt-v-p) var(--cnt-h-p);position:absolute;visibility:hidden;z-index:1000}.tp-popv.tp-popv-v{display:block;visibility:visible}.tp-sprv_r{background-color:var(--grv-fg);border-width:0;display:block;height:2px;margin:0;width:100%}.tp-sprv.tp-v-disabled .tp-sprv_r{opacity:.5}.tp-sldv.tp-v-disabled{opacity:.5}.tp-sldv_t{box-sizing:border-box;cursor:pointer;height:var(--bld-us);margin:0 6px;outline:none;position:relative}.tp-sldv_t::before{background-color:var(--in-bg);border-radius:1px;bottom:0;content:"";display:block;height:2px;left:0;margin:auto;position:absolute;right:0;top:0}.tp-sldv_k{height:100%;left:0;position:absolute;top:0}.tp-sldv_k::before{background-color:var(--in-fg);border-radius:1px;bottom:0;content:"";display:block;height:2px;left:0;margin-bottom:auto;margin-top:auto;position:absolute;right:0;top:0}.tp-sldv_k::after{background-color:var(--btn-bg);border-radius:var(--elm-br);bottom:0;content:"";display:block;height:12px;margin-bottom:auto;margin-top:auto;position:absolute;right:-6px;top:0;width:12px}.tp-sldv_t:hover .tp-sldv_k::after{background-color:var(--btn-bg-h)}.tp-sldv_t:focus .tp-sldv_k::after{background-color:var(--btn-bg-f)}.tp-sldv_t:active .tp-sldv_k::after{background-color:var(--btn-bg-a)}.tp-sldtxtv{display:flex}.tp-sldtxtv_s{flex:2}.tp-sldtxtv_t{flex:1;margin-left:4px}.tp-tabv{position:relative}.tp-tabv_t{align-items:flex-end;color:var(--cnt-bg);display:flex;overflow:hidden;position:relative}.tp-tabv_t:hover{color:var(--cnt-bg-h)}.tp-tabv_t:has(*:focus){color:var(--cnt-bg-f)}.tp-tabv_t:has(*:active){color:var(--cnt-bg-a)}.tp-tabv_t::before{background-color:currentColor;bottom:0;content:"";height:2px;left:0;pointer-events:none;position:absolute;right:0}.tp-tabv.tp-v-disabled .tp-tabv_t::before{opacity:.5}.tp-tabv.tp-tabv-nop .tp-tabv_t{height:calc(var(--bld-us) + 4px);position:relative}.tp-tabv.tp-tabv-nop .tp-tabv_t::before{background-color:var(--cnt-bg);bottom:0;content:"";height:2px;left:0;position:absolute;right:0}.tp-tabv_c{padding-bottom:var(--cnt-v-p);padding-left:4px;padding-top:var(--cnt-v-p)}.tp-tabv_i{bottom:0;color:var(--cnt-bg);left:0;overflow:hidden;position:absolute;top:calc(var(--bld-us) + 4px);width:var(--bs-br)}.tp-tabv_i::before{background-color:currentColor;bottom:0;content:"";left:0;position:absolute;top:0;width:4px}.tp-tabv_t:hover+.tp-tabv_i{color:var(--cnt-bg-h)}.tp-tabv_t:has(*:focus)+.tp-tabv_i{color:var(--cnt-bg-f)}.tp-tabv_t:has(*:active)+.tp-tabv_i{color:var(--cnt-bg-a)}.tp-tabv.tp-v-disabled>.tp-tabv_i{opacity:.5}.tp-tbiv{flex:1;min-width:0;position:relative}.tp-tbiv+.tp-tbiv{margin-left:2px}.tp-tbiv+.tp-tbiv.tp-v-disabled::before{opacity:.5}.tp-tbiv_b{display:block;padding-left:calc(var(--cnt-h-p) + 4px);padding-right:calc(var(--cnt-h-p) + 4px);position:relative;width:100%}.tp-tbiv_b:disabled{opacity:.5}.tp-tbiv_b::before{background-color:var(--cnt-bg);bottom:2px;content:"";left:0;pointer-events:none;position:absolute;right:0;top:0}.tp-tbiv_b:hover::before{background-color:var(--cnt-bg-h)}.tp-tbiv_b:focus::before{background-color:var(--cnt-bg-f)}.tp-tbiv_b:active::before{background-color:var(--cnt-bg-a)}.tp-tbiv_t{color:var(--cnt-fg);height:calc(var(--bld-us) + 4px);line-height:calc(var(--bld-us) + 4px);opacity:.5;overflow:hidden;text-overflow:ellipsis}.tp-tbiv.tp-tbiv-sel .tp-tbiv_t{opacity:1}.tp-txtv{position:relative}.tp-txtv_i{padding:0 4px}.tp-txtv.tp-txtv-fst .tp-txtv_i{border-bottom-right-radius:0;border-top-right-radius:0}.tp-txtv.tp-txtv-mid .tp-txtv_i{border-radius:0}.tp-txtv.tp-txtv-lst .tp-txtv_i{border-bottom-left-radius:0;border-top-left-radius:0}.tp-txtv.tp-txtv-num .tp-txtv_i{text-align:right}.tp-txtv.tp-txtv-drg .tp-txtv_i{opacity:.3}.tp-txtv_k{cursor:pointer;height:100%;left:-3px;position:absolute;top:0;width:12px}.tp-txtv_k::before{background-color:var(--in-fg);border-radius:1px;bottom:0;content:"";height:calc(var(--bld-us) - 4px);left:50%;margin-bottom:auto;margin-left:-1px;margin-top:auto;opacity:.1;position:absolute;top:0;transition:border-radius .1s,height .1s,transform .1s,width .1s;width:2px}.tp-txtv_k:hover::before,.tp-txtv.tp-txtv-drg .tp-txtv_k::before{opacity:1}.tp-txtv.tp-txtv-drg .tp-txtv_k::before{border-radius:50%;height:4px;transform:translateX(-1px);width:4px}.tp-txtv_g{bottom:0;display:block;height:8px;left:50%;margin:auto;overflow:visible;pointer-events:none;position:absolute;top:0;visibility:hidden;width:100%}.tp-txtv.tp-txtv-drg .tp-txtv_g{visibility:visible}.tp-txtv_gb{fill:none;stroke:var(--in-fg);stroke-dasharray:1}.tp-txtv_gh{fill:none;stroke:var(--in-fg)}.tp-txtv .tp-ttv{margin-left:6px;visibility:hidden}.tp-txtv.tp-txtv-drg .tp-ttv{visibility:visible}.tp-ttv{background-color:var(--in-fg);border-radius:var(--elm-br);color:var(--bs-bg);padding:2px 4px;pointer-events:none;position:absolute;transform:translate(-50%, -100%)}.tp-ttv::before{border-color:var(--in-fg) rgba(0,0,0,0) rgba(0,0,0,0) rgba(0,0,0,0);border-style:solid;border-width:2px;box-sizing:border-box;content:"";font-size:.9em;height:4px;left:50%;margin-left:-2px;position:absolute;top:100%;width:4px}.tp-rotv{background-color:var(--bs-bg);border-radius:var(--bs-br);box-shadow:0 2px 4px var(--bs-sh);font-family:var(--font-family);font-size:11px;font-weight:500;line-height:1;text-align:left}.tp-rotv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br);border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br);padding-left:calc(4px + var(--bld-us) + var(--cnt-h-p));text-align:center}.tp-rotv.tp-rotv-expanded .tp-rotv_b{border-bottom-left-radius:0;border-bottom-right-radius:0}.tp-rotv.tp-rotv-not .tp-rotv_b{display:none}.tp-rotv_b:disabled .tp-rotv_m{display:none}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_i{border-bottom-left-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c .tp-fldv.tp-v-vlst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-right-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst{margin-top:calc(-1*var(--cnt-v-p))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst>.tp-fldv_b{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_i{border-bottom-left-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst{margin-top:calc(-1*var(--cnt-v-p))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst>.tp-tabv_t{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv.tp-v-disabled,.tp-rotv .tp-v-disabled{pointer-events:none}.tp-rotv.tp-v-hidden,.tp-rotv .tp-v-hidden{display:none}'), this.pool_.getAll().forEach(((t4) => {
            this.embedPluginStyle_(t4);
          })), this.registerPlugin({ plugins: [Ra, Ta, fe, Oa] });
        }
      }
      const Na = new e3("3.1.10");
      t3.BladeApi = n2, t3.ButtonApi = m, t3.FolderApi = Dt, t3.InputBindingApi = Ct, t3.ListApi = Ea, t3.MonitorBindingApi = kt, t3.Pane = Da, t3.SeparatorApi = Xt, t3.SliderApi = xa, t3.TabApi = ae, t3.TabPageApi = oe, t3.TextApi = Sa, t3.TpChangeEvent = i2, t3.VERSION = Na, Object.defineProperty(t3, "__esModule", { value: true });
    })(e2);
  }
};
