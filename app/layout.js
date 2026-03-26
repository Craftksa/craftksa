import "./globals.css";

export const metadata = {
  title: "Craft",
  description: "Craft website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
