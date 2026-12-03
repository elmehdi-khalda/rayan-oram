import { tweakpaneModules } from "./modules/tweakpane.js";
import { utilityModules } from "./modules/utilities.js";
import { experienceCoreModules } from "./modules/experienceCore.js";

let started = false;

/**
 * Boots the unbundled Webpack module registry for the David Whyte
 * Watercolor Experience, Three.js scene, GSAP timelines, Lenis scroll,
 * and UI component controllers.
 */
export function startExperience() {
  if (started) {
    return;
  }
  started = true;

  const moduleDefinitions = {
    ...tweakpaneModules,
    ...utilityModules,
    ...experienceCoreModules,
  };

  const moduleCache = {};

  function requireModule(moduleId) {
    const cached = moduleCache[moduleId];
    if (cached !== undefined) {
      return cached.exports;
    }
    const module = (moduleCache[moduleId] = {
      id: moduleId,
      loaded: false,
      exports: {},
    });
    moduleDefinitions[moduleId].call(
      module.exports,
      module,
      module.exports,
      requireModule
    );
    module.loaded = true;
    return module.exports;
  }

  requireModule.m = moduleDefinitions;

  const deferredQueue = [];

  requireModule.O = (result, chunkIds, fn, priority) => {
    if (!chunkIds) {
      let notFulfilled = Infinity;
      for (let i = 0; i < deferredQueue.length; i++) {
        const [chunkIdsEntry, fnEntry, priorityEntry] = deferredQueue[i];
        let fulfilled = true;
        for (let j = 0; j < chunkIdsEntry.length; j++) {
          if (
            (priorityEntry & false || notFulfilled >= priorityEntry) &&
            Object.keys(requireModule.O).every((key) =>
              requireModule.O[key](chunkIdsEntry[j])
            )
          ) {
            chunkIdsEntry.splice(j--, 1);
          } else {
            fulfilled = false;
            if (priorityEntry < notFulfilled) {
              notFulfilled = priorityEntry;
            }
          }
        }
        if (fulfilled) {
          deferredQueue.splice(i--, 1);
          const value = fnEntry();
          if (value !== undefined) {
            result = value;
          }
        }
      }
      return result;
    }
    priority = priority || 0;
    let i = deferredQueue.length;
    for (; i > 0 && deferredQueue[i - 1][2] > priority; i--) {
      deferredQueue[i] = deferredQueue[i - 1];
    }
    deferredQueue[i] = [chunkIds, fn, priority];
  };

  requireModule.n = (module) => {
    const getter =
      module && module.__esModule ? () => module.default : () => module;
    requireModule.d(getter, { a: getter });
    return getter;
  };

  requireModule.d = (exports, definition) => {
    for (const key in definition) {
      if (requireModule.o(definition, key) && !requireModule.o(exports, key)) {
        Object.defineProperty(exports, key, {
          enumerable: true,
          get: definition[key],
        });
      }
    }
  };

  requireModule.g = (function () {
    if (typeof globalThis === "object") {
      return globalThis;
    }
    try {
      return this || new Function("return this")();
    } catch {
      if (typeof window === "object") {
        return window;
      }
    }
  })();

  requireModule.o = (obj, prop) =>
    Object.prototype.hasOwnProperty.call(obj, prop);

  requireModule.r = (exports) => {
    if (typeof Symbol !== "undefined" && Symbol.toStringTag) {
      Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    }
    Object.defineProperty(exports, "__esModule", { value: true });
  };

  requireModule.nmd = (module) => {
    module.paths = [];
    if (!module.children) {
      module.children = [];
    }
    return module;
  };

  const installedChunks = { 546: 0, 139: 0, 777: 0 };
  requireModule.O.j = (chunkId) => installedChunks[chunkId] === 0;

  const webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
    const [chunkIds, moreModules, runtime] = data;
    let i = 0;
    if (chunkIds.some((id) => installedChunks[id] !== 0)) {
      for (const moduleId in moreModules) {
        if (requireModule.o(moreModules, moduleId)) {
          requireModule.m[moduleId] = moreModules[moduleId];
        }
      }
      if (runtime) {
        var result = runtime(requireModule);
      }
    }
    if (parentChunkLoadingFunction) {
      parentChunkLoadingFunction(data);
    }
    for (; i < chunkIds.length; i++) {
      const chunkId = chunkIds[i];
      if (requireModule.o(installedChunks, chunkId) && installedChunks[chunkId]) {
        installedChunks[chunkId][0]();
      }
      installedChunks[chunkId] = 0;
    }
    return requireModule.O(result);
  };

  const chunkLoadingGlobal = (self.webpackChunkdavid_whyte_1122 =
    self.webpackChunkdavid_whyte_1122 || []);
  chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
  chunkLoadingGlobal.push = webpackJsonpCallback.bind(
    null,
    chunkLoadingGlobal.push.bind(chunkLoadingGlobal)
  );

  requireModule.O(undefined, [139, 777], () => requireModule(2666));
  requireModule.O(undefined, [139, 777], () => requireModule(8119));
  let entryExports = requireModule.O(undefined, [139, 777], () =>
    requireModule(1553)
  );
  entryExports = requireModule.O(entryExports);
}
