import { getContent } from "@/data";

// A pinned stage: as you scroll, the app card spins from the page's language to the other one.
// The motion itself is driven by ScrollScenes.
const BARS = [40, 62, 48, 80, 56, 92];

function Face({ ar, back }) {
  return (
    <div className={back ? "face back" : "face"} lang={ar ? "ar" : "en"} dir={ar ? "rtl" : "ltr"}>
      <div className="hdr">
        <span>☰</span>
        <b>{ar ? "الطاقة" : "Energy"}</b>
        <span>◐</span>
      </div>
      <div className="kpi">
        <small>{ar ? "الاستهلاك اليوم" : "Used today"}</small>
        <b>{ar ? "٤٢ ك.و.س" : "42 kWh"}</b>
        <small>{ar ? "▼ ٨٪ عن الأمس" : "▼ 8% vs yesterday"}</small>
      </div>
      <div className="bars">
        {BARS.map((h, i) => (
          <i key={i} style={{ height: `${h}%`, ...(i === BARS.length - 1 ? { background: "var(--acc)" } : {}) }} />
        ))}
      </div>
      <div className="rowx">
        <span>{ar ? "هذا الأسبوع" : "This week"}</span>
        <b>{ar ? "← التفاصيل" : "Details →"}</b>
      </div>
    </div>
  );
}

export default function Mirror({ lang }) {
  const t = getContent(lang).ui.mirror;
  const ar = lang === "ar";
  return (
    <section className="mirror" id="mirror" aria-label={t.aria}>
      <div className={ar ? "stage rtl" : "stage"}>
        <div className="axis" />
        <div className="big l" aria-hidden="true" lang="en" dir="ltr">LEFT → RIGHT</div>
        <div className="big r ar" aria-hidden="true" lang="ar" dir="rtl">من اليمين ← لليسار</div>
        <div className="flip" id="flip">
          <Face ar={ar} />
          <Face ar={!ar} back />
        </div>
        <div className="cap mono" id="cap">{t.caps[0]}</div>
      </div>
    </section>
  );
}
