"use client";
import { useEffect, useState } from "react";
import { getContent } from "@/data";
import { prefersReducedMotion } from "@/lib/motion";

export default function Nav({ lang }) {
  const { profile, ui } = getContent(lang);
  const t = ui.nav;
  const [mode, setMode] = useState(null);

  useEffect(() => {
    setMode(document.documentElement.dataset.mode || "dark");
  }, []);

  function toggle(e) {
    const next = mode === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const r = e.currentTarget.getBoundingClientRect();
    root.style.setProperty("--tx", `${r.left + r.width / 2}px`);
    root.style.setProperty("--ty", `${r.top + r.height / 2}px`);
    const apply = () => {
      root.dataset.mode = next;
      setMode(next);
      try {
        localStorage.setItem("mode", next);
      } catch {}
    };
    // A circle wipes the new theme in from the button, where the browser supports it.
    if (document.startViewTransition && !prefersReducedMotion()) document.startViewTransition(apply);
    else apply();
  }

  return (
    <>
      <div className="bar" id="bar" />
      <nav className="nav" aria-label="Main">
        <a className="logo" href="#top" lang="en">
          <i />
          MENNA
        </a>
        <a className="nb all" href="#work">{t.work}</a>
        <a className="nb all" href="#skills">{t.skills}</a>
        <a className="nb all" href="#certs">{t.certs}</a>
        <a className="nb cv" href={profile.cv} download>{t.cv}</a>
        <a className="nb lg" href={t.other.href} hrefLang={t.other.lang} lang={t.other.lang} aria-label={t.other.aria}>
          {t.other.label}
        </a>
        <button
          className="nb"
          type="button"
          onClick={toggle}
          aria-label={mode === "dark" ? t.toLight : mode === "light" ? t.toDark : t.toTheme}
        >
          {mode === "dark" ? t.light : mode === "light" ? t.dark : t.theme}
        </button>
        <a className="nb acc" href="#contact">{t.hire}</a>
      </nav>
    </>
  );
}
