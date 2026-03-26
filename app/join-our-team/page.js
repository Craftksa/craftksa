import fs from "node:fs";
import path from "node:path";
import InfoPageClient from "../../components/InfoPageClient";

export const metadata = {
  title: "Craft | Join Our Team",
};

const pageStyles = fs.readFileSync(path.join(process.cwd(), "app", "info-page.css"), "utf8");

export default function JoinOurTeamPage() {
  return (
    <>
      <style>{pageStyles}</style>
      <InfoPageClient
        kicker="Craft Careers"
        title="Join Our Team"
        copy="We are building this page to share future opportunities, team culture, and the kind of project leadership we value at Craft."
      />
    </>
  );
}
