import { getContent } from "@/data";
import { latin } from "@/lib/lang";

// A hand of cards: ScrollScenes deals them out as you scroll; on phones they sit in a grid.
export default function Certificates({ lang }) {
  const { certificates, ui } = getContent(lang);
  const t = ui.certs;
  return (
    <section className="ce" id="certs">
      <div className="cpin">
        <div className="ceh">
          <h2>{t.title[0]}<br /><em>{t.title[1]}</em></h2>
          <p>{t.intro}</p>
        </div>
        <div className="deck" id="deck">
          {certificates.map((c, i) => (
            <article className={`cert ${c.tone || ""}`} style={{ "--z": i + 1 }} key={c.title}>
              <div className="top">
                <div className="iss"><span>{c.kind}</span><span>0{i + 1}</span></div>
                <div>
                  <h3 {...latin(c.title)}>{c.title}</h3>
                  <div className="k" {...latin(c.issuer)}>{c.issuer}</div>
                </div>
              </div>
              <div className="bot">
                <span className="mono">{c.meta}</span>
                <span style={{ fontSize: 13.5, color: "var(--mute)" }}>{c.desc}</span>
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noopener noreferrer">{c.label || t.verify}</a>
                ) : c.status ? (
                  <span className="st2">{c.status}</span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
