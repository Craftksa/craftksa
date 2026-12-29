import fs from "node:fs";
import path from "node:path";
import InternalServicesLink from "../../components/InternalServicesLink";
import ProjectsPageClient from "../../components/ProjectsPageClient";

export const metadata = {
  title: "المشاريع | كرافت",
  description: "تصفّح مشاريع كرافت السكنية في الرياض والقصيم.",
};

const pageStyles = ["internal-pages.css", "projects-page.css"]
  .map((file) => fs.readFileSync(path.join(process.cwd(), "app", file), "utf8"))
  .join("\n");

export default function ProjectsPage() {
  return (
    <>
      <style>{pageStyles}</style>
      <InternalServicesLink />
      <ProjectsPageClient />
    </>
  );
}
