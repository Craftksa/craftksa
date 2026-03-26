import fs from "node:fs";
import path from "node:path";
import ProjectsPageClient from "../../components/ProjectsPageClient";

export const metadata = {
  title: "Craft | Projects",
};

const pageStyles = fs.readFileSync(
  path.join(process.cwd(), "app", "projects-page.css"),
  "utf8"
);

export default function ProjectsPage() {
  return (
    <>
      <style>{pageStyles}</style>
      <ProjectsPageClient />
    </>
  );
}
