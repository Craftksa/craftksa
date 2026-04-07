import { Almarai, Poppins } from "next/font/google";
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

export const metadata = {
  title: "Craft",
  description: "Craft website",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${craftEnglish.variable} ${craftArabic.variable}`}
    >
      <head>
        <link rel="icon" type="image/png" href="/favicon.png?v=3" />
      </head>
      <body>{children}</body>
    </html>
  );
}
