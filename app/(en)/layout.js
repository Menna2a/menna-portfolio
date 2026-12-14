import "../globals.css";
import { fontVars, themeInit, alternates } from "../fonts";

export const metadata = {
  title: "Menna Mohamed — UI/UX Designer & Frontend Developer",
  description:
    "UI/UX designer and frontend developer based in Cairo and Sharjah, looking for roles in the UAE. Bilingual English/Arabic interfaces, designed in Figma and built in React.",
  alternates,
  openGraph: {
    title: "Menna Mohamed — UI/UX Designer & Frontend Developer",
    description: "Bilingual English/Arabic interfaces, designed in Figma and built in React.",
    images: ["/images/pause.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
