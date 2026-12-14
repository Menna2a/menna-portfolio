const ARABIC = /[؀-ۿ]/;

/** Marks Latin-only text (names, tools, emails) as English, so the Arabic page shows it in the English font. */
export const latin = (s) => (ARABIC.test(s) ? {} : { lang: "en" });

/** The reading direction of a short mixed string such as "2024–25" or "Figma + كود". */
export const dirOf = (s) => (ARABIC.test(s) ? "rtl" : "ltr");
