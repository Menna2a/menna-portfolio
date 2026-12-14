"use client";
import { useEffect, useRef } from "react";
import { getContent } from "@/data";
import { latin, dirOf } from "@/lib/lang";

// Case study in a native <dialog>: focus is trapped, Esc closes it, the page behind can't scroll.
export default function CaseStudy({ project: p, onClose, lang }) {
  const t = getContent(lang).ui.caseStudy;
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (p && !d.open) d.showModal();
    if (!p && d.open) d.close();
  }, [p]);

  return (
    <dialog
      ref={ref}
      className="cs"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="cs-title"
    >
      {p && (
        <div className="cs-in">
          <button className="cs-x" type="button" aria-label={t.close} onClick={onClose}>×</button>
          <small>{p.tag} · <bdi dir={dirOf(p.year)}>{p.year}</bdi></small>
          <h3 id="cs-title" {...latin(p.title)}>{p.title}</h3>
          {p.img && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="cs-img" src={`/images/${p.img}.jpg`} alt={`${p.title} — ${t.design}`} />
          )}
          <h4>{t.problem}</h4>
          <p>{p.problem}</p>
          <h4>{t.role}</h4>
          <p>{p.role}</p>
          <h4>{t.process}</h4>
          <ul>{p.process.map((x) => <li key={x}>{x}</li>)}</ul>
          <h4>{t.result}</h4>
          <p>{p.result}</p>
          {p.more?.length > 0 && (
            <>
              <h4>{t.more}</h4>
              {p.more.map((m, j) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={m} className="cs-img" src={`/images/${m}.jpg`} alt={`${p.title} — ${t.screen} ${j + 2}`} loading="lazy" />
              ))}
            </>
          )}
          {p.links.length > 0 && (
            <div className="cs-l">
              {p.links.map(([k, u]) => (
                <a key={k} href={u} target="_blank" rel="noopener noreferrer">{k} ↗</a>
              ))}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
