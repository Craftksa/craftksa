import fs from "node:fs";
import path from "node:path";
import InfoPageClient from "../../components/InfoPageClient";

export const metadata = {
  title: "Craft | Our Clients",
};

const pageStyles = fs.readFileSync(path.join(process.cwd(), "app", "info-page.css"), "utf8");

export default function OurClientsPage() {
  return (
    <>
      <style>{pageStyles}</style>
      <InfoPageClient
        kicker="Craft Portfolio"
        title="Our Clients"
        copy="This page is ready for the upcoming client list, project sectors, and future highlights that reflect the trust our partners place in Craft."
      />
    </>
  );
}
