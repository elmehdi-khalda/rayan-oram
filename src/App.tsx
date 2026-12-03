/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InitialLoader } from "./components/InitialLoader";
import { Header } from "./components/Header";
import { GlobalCursor } from "./components/GlobalCursor";
import { WatercolorExperience } from "./components/WatercolorExperience";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <InitialLoader />
      <Header />
      <GlobalCursor />
      <div id="root" className="constent lang-en_US">
        <WatercolorExperience />
        <Footer />
      </div>
    </>
  );
}
