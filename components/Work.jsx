"use client";
import { useState } from "react";
import { getContent } from "@/data";
import CaseStudy from "./CaseStudy";
import { latin, dirOf } from "@/lib/lang";

// Shown for the confidential Enercap project, which has no screenshots.
function Placeholder() {
  return (
    <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="600" height="600" style={{ fill: "var(--ink)" }} />
      <rect x="60" y="90" width="480" height="420" rx="24" style={{ fill: "var(--bg)" }} opacity=".1" />
      <rect x="90" y="120" width="170" height="110" rx="16" style={{ fill: "var(--acc)" }} />
      <rect x="280" y="120" width="230" height="110" rx="16" style={{ fill: "var(--bg)" }} opacity=".18" />
      <polyline points="100,440 180,380 250,400 330,300 410,330 500,240" fill="none" style={{ stroke: "var(--acc)" }} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Work({ lang }) {
  const { projects, ui } = getContent(lang);
  const t = ui.work;
  const [open, setOpen] = useState(null);
  const total = String(projects.length).padStart(2, "0");

  return (
    <section className="hs" id="work">
      <div className="pin">
        <div className="hs-h">
          <h2>{t.title[0]}{t.title[1] && <><br />{t.title[1]}</>}</h2>
          <div className="hs-meta">
            <div className="mono" id="hsCount" dir="ltr">01 / {total}</div>
            {/* The gallery holds the page for a while: this lets people jump past it. */}
            <a className="dl mono" href="#skills">{t.skip}</a>
          </div>
          <div className="hs-prog" aria-hidden="true"><i id="hsBar" /></div>
        </div>
        <div className="track" id="track">
          {projects.map((p, i) => {
            const dribbble = p.links.find(([k]) => /Dribbble/.test(k));
            // "Live demo" / "Live site", and their Arabic labels.
            const live = p.links.find(([k]) => /Live|حيّ|مباشر/.test(k));
            return (
              <article className="panel" key={p.title}>
                <div className="pt">
                  <div className="mono">{p.tag} · <bdi dir={dirOf(p.year)}>{p.year}</bdi></div>
                  <div className="n">{String(i + 1).padStart(2, "0")}</div>
                  <div>
                    <h3 {...latin(p.title)}>{p.title}</h3>
                    <p>{p.short}</p>
                  </div>
                  <div className="pa">
                    <button className="go" type="button" onClick={() => setOpen(p)}>{t.open}</button>
                    {dribbble && (
                      <a className="dl mono" href={dribbble[1]} target="_blank" rel="noopener noreferrer">Dribbble ↗</a>
                    )}
                    {live && (
                      <a className="dl mono" href={live[1]} target="_blank" rel="noopener noreferrer">{t.live}</a>
                    )}
                  </div>
                </div>
                <div className="pv">
                  {p.img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`/images/${p.img}.jpg`} alt={lang === "ar" ? `${t.preview}: ${p.title}` : `${p.title} ${t.preview}`} loading="lazy" decoding="async" />
                  ) : (
                    <Placeholder />
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <CaseStudy project={open} onClose={() => setOpen(null)} lang={lang} />
    </section>
  );
}
