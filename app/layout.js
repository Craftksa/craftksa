import { Poppins, Readex_Pro } from "next/font/google";
import "./globals.css";

const craftEnglish = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-en",
  fallback: ["Segoe UI", "Tahoma", "Arial", "sans-serif"],
});

const craftArabic = Readex_Pro({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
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
      <body>{children}</body>
    </html>
  );
}
