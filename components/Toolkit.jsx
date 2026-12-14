"use client";
import { getContent } from "@/data";
import { useInView } from "@/lib/motion";
import { latin } from "@/lib/lang";

// Each skill is a button so keyboard users can reach the "where I've used it" tooltip too.
function Skill({ s, learn }) {
  return (
    <button type="button" className={learn ? "w fw lrn" : "w fw"} data-u={s[1]}>
      <span {...latin(s[0])}>{s[0]}</span>
    </button>
  );
}

export default function Toolkit({ lang }) {
  const { flow, people, learning, ui } = getContent(lang);
  const t = ui.toolkit;
  const [ref, inView] = useInView(0.3);
  return (
    <section className="sk" id="skills">
      <div className="skh">
        <h2>{t.title[0]}<span>{t.title[1]}</span></h2>
        <p>{t.intro}</p>
      </div>
      <div className={inView ? "flow on" : "flow"} ref={ref} style={{ "--fl": inView ? 1 : 0 }}>
        {flow.map((col, i) => (
          <div className="col" key={col.name}>
            <div className="nm">0{i + 1} —</div>
            <h3>{col.name}</h3>
            <p>{col.note}</p>
            <ul>{col.skills.map((s) => <li key={s[0]}><Skill s={s} /></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="strip">
        <div>
          <div className="mono">{t.people}</div>
          <div className="ws">{people.map((s) => <Skill key={s[0]} s={s} />)}</div>
        </div>
        <div>
          <div className="mono">{t.learning}</div>
          <div className="ws">{learning.map((s) => <Skill key={s[0]} s={s} learn />)}</div>
        </div>
      </div>
    </section>
  );
}
