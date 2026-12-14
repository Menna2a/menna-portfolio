import Nav from "./Nav";
import Intro from "./Intro";
import Mirror from "./Mirror";
import About from "./About";
import Work from "./Work";
import Toolkit from "./Toolkit";
import Certificates from "./Certificates";
import Process from "./Process";
import Contact from "./Contact";
import ScrollScenes from "./ScrollScenes";
import { getContent } from "@/data";

// The whole page, in either language. `lang` is "en" or "ar".
export default function Site({ lang }) {
  return (
    <>
      <a className="skip" href="#work">{getContent(lang).ui.skip}</a>
      <Nav lang={lang} />
      <main>
        <Intro lang={lang} />
        <Mirror lang={lang} />
        <About lang={lang} />
        <Work lang={lang} />
        <Toolkit lang={lang} />
        <Certificates lang={lang} />
        <Process lang={lang} />
        <Contact lang={lang} />
      </main>
      <ScrollScenes lang={lang} />
    </>
  );
}
