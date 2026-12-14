import "../../globals.css";
import { fontVars, themeInit, alternates } from "../../fonts";

export const metadata = {
  title: "منة محمد — مصممة UI/UX ومطوّرة واجهات أمامية",
  description:
    "مصممة UI/UX ومطوّرة واجهات أمامية مقيمة بين القاهرة والشارقة، وأبحث عن فرص عمل في الإمارات. واجهات ثنائية اللغة بالعربية والإنجليزية، أصمّمها في Figma وأبنيها بـ React.",
  alternates,
  openGraph: {
    title: "منة محمد — مصممة UI/UX ومطوّرة واجهات أمامية",
    description: "واجهات ثنائية اللغة بالعربية والإنجليزية، أصمّمها في Figma وأبنيها بـ React.",
    images: ["/images/pause.jpg"],
    type: "website",
    locale: "ar_AE",
  },
};

export default function ArabicLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
