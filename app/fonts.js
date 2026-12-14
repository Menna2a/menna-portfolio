import { Space_Grotesk, Reem_Kufi, JetBrains_Mono } from "next/font/google";

const sans = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--f-sans", display: "swap" });
const arabic = Reem_Kufi({ subsets: ["arabic", "latin"], weight: ["500", "700"], variable: "--f-ar", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-mono", display: "swap" });

export const fontVars = `${sans.variable} ${arabic.variable} ${mono.variable}`;

// Sets light/dark before the first paint so the page never flashes the wrong theme.
export const themeInit = `try{var m=localStorage.getItem("mode");document.documentElement.dataset.mode=m||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}catch(e){document.documentElement.dataset.mode="dark"}`;

// Both versions point search engines at each other.
export const alternates = { languages: { en: "/", ar: "/ar" } };
