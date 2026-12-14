import * as en from "./content";
import * as ar from "./content.ar";

// Every component asks for the words of the page's language here.
export const getContent = (lang) => (lang === "ar" ? ar : en);
