"use client";
import { useEffect, useState } from "react";
import { getContent } from "@/data";
import { useInView, prefersReducedMotion } from "@/lib/motion";

function CountUp({ value, run }) {
  const m = value.match(/^(\d+)(.*)$/);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (!run || !m || prefersReducedMotion()) return;
    const n = +m[1];
    const t0 = performance.now();
    let raf;
    const f = (t) => {
      const k = Math.min(1, (t - t0) / 1500);
      setShown(Math.round(n * (1 - Math.pow(1 - k, 3))) + m[2]);
      if (k < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [run]); // eslint-disable-line react-hooks/exhaustive-deps
  return <b>{shown}</b>;
}

export default function About({ lang }) {
  const { stats, ui } = getContent(lang);
  const [headRef, headIn] = useInView(0.3);
  const [statsRef, statsIn] = useInView(0.3);
  return (
    <section className="about" id="about">
      <div className="mono" style={{ color: "var(--acc)" }}>{ui.about.label}</div>
      <h2 ref={headRef} className={headIn ? "in" : undefined}>
        {ui.about.lines.map((line, i) => (
          <span className="ln" key={i}>
            <span>{line.map((s, j) => (j % 2 ? <em key={j} lang="en">{s}</em> : s))}</span>
          </span>
        ))}
      </h2>
      <div className="stats" ref={statsRef}>
        {stats.map(([v, label]) => (
          <div key={label}>
            <CountUp value={v} run={statsIn} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
