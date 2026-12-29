import { Almarai, Michroma, Poppins } from "next/font/google";
import { DEFAULT_LOCALE } from "../lib/siteLocale";
import "./globals.css";

const craftEnglish = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-en",
  fallback: ["Segoe UI", "Tahoma", "Arial", "sans-serif"],
});

const craftArabic = Almarai({
  subsets: ["arabic"],
  weight: ["300", "400", "700", "800"],
  display: "swap",
  variable: "--font-ar",
  fallback: ["Tahoma", "Arial", "sans-serif"],
});

// Display face: Michroma stands in for the brand font Grosseto until a web licence is confirmed.
const craftDisplay = Michroma({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-display",
  fallback: ["Segoe UI", "Arial", "sans-serif"],
});

export const metadata = {
  title: "Craft",
  description: "Craft website",
  icons: {
    icon: [{ url: "/favicon.png?v=20260408", type: "image/png" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang={DEFAULT_LOCALE}
      dir={DEFAULT_LOCALE === "ar" ? "rtl" : "ltr"}
      className={`${craftEnglish.variable} ${craftArabic.variable} ${craftDisplay.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
