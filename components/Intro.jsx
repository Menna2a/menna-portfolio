"use client";
import { useEffect, useRef } from "react";
import { getContent } from "@/data";
import { prefersReducedMotion } from "@/lib/motion";

const GLYPHS = "ABCDEFGHJKMNPRSTVXYZابتجحدرسصطعفقكلمنهوي#%&";
// Letters cycle through Latin and Arabic glyphs, then settle on the real word.
function scramble(el, finalText, delay) {
  let t0 = null;
  let raf;
  const dur = 900;
  const step = (t) => {
    if (t0 === null) t0 = t;
    const k = (t - t0 - delay) / dur;
    el.textContent = finalText
      .split("")
      .map((c, i) => (c === " " ? " " : k > i / finalText.length ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
      .join("");
    if (k < 1.05) raf = requestAnimationFrame(step);
    else el.textContent = finalText;
  };
  raf = requestAnimationFrame(step);
  return () => cancelAnimationFrame(raf);
}

export default function Intro({ lang }) {
  const t = getContent(lang).ui.intro;
  const LINES = t.lines;
  const refs = useRef([]);
  const header = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const stops = refs.current.map((el, i) => scramble(el, LINES[i][0], i * 180));
    return () => stops.forEach((s) => s());
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function onMove(e) {
    const r = header.current.getBoundingClientRect();
    header.current.style.setProperty("--x", `${e.clientX - r.left}px`);
    header.current.style.setProperty("--y", `${e.clientY - r.top}px`);
  }

  return (
    <header className="intro" id="top" ref={header} onPointerMove={onMove}>
      <h1>
        {LINES.map(([text, cls], i) => (
          <span key={text} className={cls || undefined} ref={(el) => (refs.current[i] = el)}>
            {text}
          </span>
        ))}
      </h1>
      <div className={t.alt.lang === "ar" ? "alt ar" : "alt"} lang={t.alt.lang} dir={t.alt.lang === "ar" ? "rtl" : "ltr"}>
        {t.alt.text}
      </div>
      <div className="irow">
        <p>{t.bio.map((s, i) => (i % 2 ? <em key={i}>{s}</em> : s))}</p>
        <div className="hint mono">
          <b />
          {t.hint}
        </div>
      </div>
    </header>
  );
}
