import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { initLoaderProgress } from "./engine/loaderProgress.ts";
import { startExperience } from "./engine/index.js";

const mountNode = document.getElementById("app-mount")!;

flushSync(() => {
  createRoot(mountNode).render(<App />);
});

initLoaderProgress();
startExperience();
