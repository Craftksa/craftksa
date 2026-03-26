import fs from "node:fs";
import path from "node:path";
import ServicesPageClient from "../../components/ServicesPageClient";

export const metadata = {
  title: "Craft | Services",
};

const pageStyles = fs.readFileSync(
  path.join(process.cwd(), "app", "services-page.css"),
  "utf8"
);

export default function ServicesPage() {
  return (
    <>
      <style>{pageStyles}</style>
      <ServicesPageClient />
    </>
  );
}
