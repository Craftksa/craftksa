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
  icons: {
    icon: [{ url: "/favicon.png?v=20260408", type: "image/png" }],
  },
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
