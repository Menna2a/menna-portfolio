import { getContent } from "@/data";
import { latin, dirOf } from "@/lib/lang";

export default function Contact({ lang }) {
  const { contacts, ui } = getContent(lang);
  const t = ui.contact;
  const other = lang === "ar" ? "en" : "ar";
  return (
    <section className="contact" id="contact">
      {/* The marquees always run left to right, on both pages. */}
      <div dir="ltr">
        {t.marquee.map(([main, alt], i) => (
          // Each phrase twice in both languages, so the loop can wrap seamlessly.
          <div className={`mq m${i + 1}`} aria-hidden="true" key={main}>
            {[0, 1].map((k) => [
              <span key={`a${k}`}>{main}</span>,
              <span key={`b${k}`} className={other === "ar" ? "alt ar" : "alt"} lang={other}>{alt}</span>,
            ])}
          </div>
        ))}
      </div>
      <h2 className="mono" style={{ padding: "40px max(3vw,14px) 0", fontWeight: 500 }}>
        {t.based}
      </h2>
      <div className="cl">
        {contacts.map(([label, href, text]) => {
          const external = href.startsWith("http");
          const isFile = href.endsWith(".pdf");
          return (
            <a key={label} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(isFile ? { download: true } : {})}>
              <span className="mono">{label}</span>
              <br />
              <b {...latin(text)} dir={dirOf(text)}>{text}</b>
            </a>
          );
        })}
      </div>
      <footer className="mono">
        <span>{t.footer[0]}</span>
        <span>{t.footer[1]}</span>
      </footer>
    </section>
  );
}
