import { useEffect, useState } from "react";
import { AdvantagesSection } from "./AdvantagesSection";

interface SceneCaption {
  eyebrow: string;
  title: string;
  text: string;
}

const SCENE_CAPTIONS: Record<number, SceneCaption> = {
  1: {
    eyebrow: "Day One — Tuesday, February 1",
    title: "The Well at Ighran",
    text: "Rescuers inspect the 45-centimeter shaft descending 32 meters beneath the village, unable to climb down without risking collapse.",
  },
  2: {
    eyebrow: "Day Two — Wednesday, February 2",
    title: "Carving the Hillside",
    text: "Excavators and bulldozers cut a vast trench beside the well to reach Rayan’s depth safely from the side.",
  },
  3: {
    eyebrow: "Day Three — Thursday, February 3",
    title: "Securing the Approach",
    text: "After a camera confirms Rayan is alive, crews brace the excavation with steel pipes and send water and oxygen below.",
  },
  4: {
    eyebrow: "Day Four — Friday, February 4",
    title: "A Nation Keeps Vigil",
    text: "Thousands gather along the Rif ridge as rescue teams inch through fragile earth toward the horizontal tunnel.",
  },
  5: {
    eyebrow: "Day Five — Saturday, February 5",
    title: "Through the Night",
    text: "Under floodlights, teams break into the shaft—only for cheers to turn to quiet grief as doctors confirm he had passed.",
  },
  6: {
    eyebrow: "Monday — February 7",
    title: "Ighran in the Rif Valley",
    text: "Morocco lays five-year-old Rayan to rest near his village, united in sorrow and gratitude for every hand that dug.",
  },
};

function StoryBlocks() {
  return (
    <>
      <div className="xp-text" data-section="0">
        <p>Rayan: Four Days Beneath the Earth</p>
        <div className="line-break" />
        <p>
          In northern Morocco, a five-year-old boy fell into a dry well—holding
          an entire nation in suspense for four unforgettable days.
        </p>
        <div className="line-break" />
      </div>

      <div className="xp-text" data-section="1">
        <p>Day One — Tuesday, February 1</p>
        <div className="line-break" />
        <p>
          Near the village of Ighran, Rayan vanished into a shaft 45 centimeters
          wide and 32 meters deep. Rescue teams arrived by nightfall, unable to
          descend directly without risking collapse.
        </p>
        <div className="line-break" />
      </div>

      <div className="xp-text" data-section="2">
        <p>Day Two — Wednesday, February 2</p>
        <div className="line-break" />
        <p>
          At dawn, bulldozers and excavators carved deep into the red hillside
          beside the well—cutting a path through the mountain itself rather than
          forcing the fragile shaft.
        </p>
        <div className="line-break" />
      </div>

      <div className="xp-text" data-section="3">
        <p>Day Three — Thursday, February 3</p>
        <div className="line-break" />
        <p>
          Rescuers lowered a camera into the dark and saw Rayan alive and
          conscious. Food, water, and oxygen followed as crowds gathered along
          the ridge.
        </p>
        <div className="line-break" />
      </div>

      <div className="xp-text" data-section="4">
        <p>Day Four — Friday, February 4</p>
        <div className="line-break" />
        <p>
          Crews dug carefully toward the horizontal tunnel. The earth was
          unstable; each meter moved forward brought them closer to Rayan, and
          closer to danger.
        </p>
        <div className="line-break" />
      </div>

      <div className="xp-text" data-section="5">
        <p>Day Five — Saturday, February 5</p>
        <div className="line-break" />
        <p>
          When rescuers broke through on Saturday evening, the hillside erupted
          in cheers. Moments later came silence: the little boy had died before
          they reached him in time.
        </p>
        <div className="line-break" />
      </div>

      <div className="xp-text" data-section="6">
        <p>The Funeral — Monday, February 7</p>
        <div className="line-break" />
        <p>
          Morocco buried Little Rayan in the Rif Valley—remembered for the
          hands that dug for him, the voices that prayed, and the unity he
          inspired.
        </p>
        <div className="line-break" />
      </div>

      <div className="xp-text" data-section="7">
        <p>In Memory</p>
        <div className="line-break" />
        <p>
          He was five years old. For four days, a whole country held its breath
          for one child to come home.
        </p>
        <div className="line-break" />
      </div>
    </>
  );
}

export function WatercolorExperience() {
  const [activeScene, setActiveScene] = useState<{
    open: boolean;
    sceneIndex: number;
  }>({ open: false, sceneIndex: 0 });

  useEffect(() => {
    const onSceneChange = (event: Event) => {
      const custom = event as CustomEvent<{
        open?: boolean;
        sceneIndex?: number;
      }>;
      const open = Boolean(custom.detail?.open);
      const sceneIndex = Number(custom.detail?.sceneIndex ?? 0);
      setActiveScene((prev) =>
        open
          ? { open: true, sceneIndex }
          : { open: false, sceneIndex: prev.sceneIndex }
      );
    };

    window.addEventListener("rayan:scene-change", onSceneChange);
    return () => window.removeEventListener("rayan:scene-change", onSceneChange);
  }, []);

  const currentCaption =
    activeScene.sceneIndex >= 1 && activeScene.sceneIndex <= 6
      ? SCENE_CAPTIONS[activeScene.sceneIndex]
      : null;

  return (
    <section
      className="page unsubscribed-page"
      data-component="WatercolorExperience"
      data-header="dark"
      data-header-props="companion"
    >
      <div
        className="cursor-w hide-mobile hide-tablet loading"
        data-component="Cursor"
        data-fixed=""
      >
        <svg
          className="cursor outer-circle"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 34 34"
          width="95"
          height="95"
        >
          <ellipse className="out-circle circle" rx="16" ry="16" cx="17" cy="17" />
        </svg>
        <svg
          className="cursor inner-circle"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 34 34"
          width="95"
          height="95"
        >
          <ellipse
            className="in-circle circle"
            rx="1.2"
            ry="1.2"
            cx="17"
            cy="17"
            strokeWidth="0"
          />
          <ellipse
            className="in-circle-down circle"
            rx="1.2"
            ry="1.2"
            cx="17"
            cy="17"
            strokeWidth="0"
          />
        </svg>
        <div className="hover-text">
          <p>
            <span>Read the story</span>
          </p>
        </div>
      </div>

      <div
        className="loader-experience"
        data-fixed=""
        data-component="LoaderExperience"
      >
        <div className="center-wrapper">
          <div className="middle-w center">
            <p className="loading-text center">Loading</p>
          </div>
          <p className="enter-description center">
            Rayan: Four Days Beneath the Earth &mdash; the true story of a
            five-year-old boy in Ighran, northern Morocco, and a nation holding
            its breath
          </p>
        </div>
      </div>

      <canvas className="xp-canvas" />

      <div
        className="xp-assets"
        style={{
          visibility: "hidden",
          position: "absolute",
          opacity: 0,
          pointerEvents: "none",
        }}
      >
        <video
          className="xp-videoTexture-base"
          muted
          loop
          crossOrigin="anonymous"
          playsInline
          style={{ visibility: "hidden", position: "absolute" }}
        />
        <video
          className="xp-videoTexture-over"
          muted
          loop
          crossOrigin="anonymous"
          playsInline
          style={{ visibility: "hidden", position: "absolute" }}
        />

        <audio className="loop-main" preload="none" controls loop>
          <source
            src="wp-content/themes/davidwhyte/resources/assets/xp/sounds/loop-main.mp3"
            type="audio/mpeg"
          />
        </audio>
        <audio className="loop-poem" preload="none" controls loop>
          <source
            src="wp-content/themes/davidwhyte/resources/assets/xp/sounds/loop-poem.mp3"
            type="audio/mpeg"
          />
        </audio>
        <audio className="loop-painting" preload="none" controls loop>
          <source
            src="wp-content/themes/davidwhyte/resources/assets/xp/sounds/loop-painting.mp3"
            type="audio/mpeg"
          />
        </audio>
        <audio className="over-cta-back" preload="none" controls>
          <source
            src="wp-content/themes/davidwhyte/resources/assets/xp/sounds/over-cta-back.mp3"
            type="audio/mpeg"
          />
        </audio>
        <audio className="over-cta-painting" preload="none" controls>
          <source
            src="wp-content/themes/davidwhyte/resources/assets/xp/sounds/over-cta-painting.mp3"
            type="audio/mpeg"
          />
        </audio>
      </div>

      <section className="xp-section" data-component="Experience" data-hover="2">
        <button className="xp-btn xp-fullpaint-btn">
          <span>Back</span>
        </button>
        <button className="xp-btn xp-poem-btn">
          <span>Back</span>
        </button>
        {currentCaption && (
          <div
            className={`xp-scene-caption${activeScene.open ? " is-visible" : ""}`}
            aria-hidden={!activeScene.open}
          >
            <p className="xp-scene-caption__eyebrow">{currentCaption.eyebrow}</p>
            <h2 className="xp-scene-caption__title">{currentCaption.title}</h2>
            <p className="xp-scene-caption__text">{currentCaption.text}</p>
          </div>
        )}
        <div className="xp-text-w">
          <div className="xp-text-sizer">
            <StoryBlocks />
          </div>
          <div className="xp-text-w-inside">
            <StoryBlocks />
          </div>
        </div>
        <button className="xp-scrollToExplore hidden">
          <span>Scroll to explore</span>
        </button>
        <div className="xp-fulltext" />
        <div className="sound hidden is-off">
          <div className="sound__container">
            <svg viewBox="0 0 921.5 41.9">
              <path
                stroke="#000"
                fill="none"
                d="
                  M0,0.5
                  c19.1,0,19.1,40.9,37.7,40.9
                  c19.1,0,19.1,-40.9,37.7,-40.9,
                  c19.1,0,19.1,40.9,37.7,40.9,
                "
              />
              <path
                stroke="#000"
                fill="none"
                d="
                  M0,0.5
                  c19.1,0,19.1,40.9,37.7,40.9
                  c19.1,0,19.1,-40.9,37.7,-40.9,
                  c19.1,0,19.1,40.9,37.7,40.9,
                "
              />
              <path
                stroke="#000"
                fill="none"
                d="
                  M113,40.9
                  c19.1,0,19.1-38.1,37.7-38.1
                  c19.1,0,19.1,33.1,37.7,33.1
                  c19.1,0,19.1-27.7,37.7-27.7
                  c19.1,0,19.1,22.7,37.7,22.7
                  c19.1,0,19.1-17.7,37.7-17.7
                  c19.1,0,19.1,12.7,37.7,12.7
                  c19.1,0,19.1-7.7,37.7-7.7
                  c19.1,0,19.1,5,37.7,5
                  c19.1,0,19.1-1.8,37.7-1.8
                  c19.1,0,17.7,0,36.3,0
                  c19.1,0,13.6,0,32.2,0
                  c19.1,0,23.6,0,42.7,0
                  c19.1,0,264.2,0,283.3,0
                "
              />
            </svg>
          </div>
        </div>
      </section>

      <AdvantagesSection />
    </section>
  );
}
