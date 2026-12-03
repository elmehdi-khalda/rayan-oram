export function AdvantagesSection() {
  return (
    <section className="advantages-section" data-component="Advantages">
      <div className="advantages-wrapper">
        <div className="advantages-header">
          <div>
            <h2 className="a-title">
              Sometimes, the whole world moves for one.
            </h2>
          </div>
        </div>

        <div className="advantages-content">
          <h2 className="a-title">In Memory of Rayan Oram</h2>

          <div className="a-step-wrapper">
            <h3 className="a-step-title">2016 &ndash; 2022</h3>
            <p className="a-step-informations">
              Ighran, Chefchaouen Province &middot; Rif Mountains, Morocco.
              Remembered for four days of relentless courage, hope, and unity
              beneath the earth.
            </p>
          </div>

          <div className="a-step-wrapper">
            <h3 className="a-step-title">Credits</h3>
            <p className="a-step-informations">
              Re-created by EL MEHDI KHALDA, inspired by DavidWhyte.com.
              Designed and developed with Google AI Studio, and recorded using{" "}
              <a
                href="https://apps.microsoft.com/detail/9P5544LLWQMZ?hl=en-us&gl=MA&ocid=pdpshare"
                target="_blank"
                rel="noopener noreferrer"
                data-hover="2"
                className="font-bold underline underline-offset-4 decoration-black/40 hover:decoration-black transition-colors"
              >
                <strong>Gravity Browser</strong>
              </a>
              .
            </p>
          </div>

          <div className="a-step-wrapper">
            <h3 className="a-step-title">Sources</h3>
            <p className="a-step-informations">
              Compiled from contemporaneous reporting by BBC News, CNN, Al
              Jazeera, TheJournal, The Independent, Slate, and the Union for the
              Mediterranean Secretariat.
            </p>
          </div>
        </div>

        <div className="advantages-footer">
          <div className="a-footer-subtitle">February 1&ndash;7, 2022</div>

          <div className="a-footer-title">Rayan Oram</div>

          <button className="xp-restart" data-hover="2">
            <span>Restart the story</span>
          </button>
        </div>
      </div>
    </section>
  );
}

