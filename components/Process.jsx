import { getContent } from "@/data";

// A ring that turns step by step while the section is pinned (driven by ScrollScenes).
export default function Process({ lang }) {
  const { steps, ui } = getContent(lang);
  return (
    <section className="ring" id="process">
      <div className="pin">
        <div className="wheel">
          <svg viewBox="0 0 400 400" aria-hidden="true">
            <circle cx="200" cy="200" r="170" fill="none" stroke="currentColor" strokeOpacity=".15" strokeWidth="2" />
            <circle id="arc" cx="200" cy="200" r="170" fill="none" style={{ stroke: "var(--acc)" }} strokeWidth="3" strokeDasharray="1068" strokeDashoffset="1068" transform="rotate(-90 200 200)" />
            {steps.map((_, i) => {
              const a = (i / 4) * Math.PI * 2 - Math.PI / 2;
              const x = 200 + 170 * Math.cos(a);
              const y = 200 + 170 * Math.sin(a);
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="13" style={{ fill: "var(--bg)", stroke: "var(--acc)" }} strokeWidth="3" />
                  <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fill="currentColor">{i + 1}</text>
                </g>
              );
            })}
          </svg>
          <div className="c"><div><div className="mono">{ui.process.step}</div><b id="stepN">1</b></div></div>
        </div>
        <div>
          <div className="mono" style={{ color: "var(--acc)" }}>{ui.process.label}</div>
          <div className="st" id="steps">
            {steps.map(([t, d], i) => (
              <div key={t} className={i ? undefined : "on"}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <div className="dots" id="dots">
            {steps.map((_, i) => <i key={i} className={i ? undefined : "on"} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
