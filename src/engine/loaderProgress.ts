declare global {
  interface Window {
    loaderProgress: number;
    loaderTimeout?: ReturnType<typeof setTimeout>;
  }
}

/**
 * Drives the initial black signature preloader bar progress animation
 * until the WebGL WatercolorExperience dismisses #loader.
 */
export function initLoaderProgress() {
  const loaderEl = document.getElementById("loader");
  if (!loaderEl) {
    return;
  }

  const progressEl = loaderEl.querySelector<HTMLElement>(".loader-bar-animated");
  window.loaderProgress = 0;

  const params = new URLSearchParams(window.location.search);
  if (params.has("skipRegister")) {
    document.body.style.opacity = "0";
  }

  if (params.has("skip") || params.has("skipRegister")) {
    loaderEl.style.display = "none";
    return;
  }

  const updateProgress = () => {
    window.loaderProgress += 1;
    if (progressEl) {
      progressEl.style.transform = `scaleX(${window.loaderProgress}%)`;
    }
    if (window.loaderProgress < 100) {
      window.loaderTimeout = setTimeout(updateProgress, 30);
    }
  };

  const initLoad = () => {
    setTimeout(updateProgress, 200);
  };

  setTimeout(initLoad, 1000);
}
