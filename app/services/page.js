import { redirect } from "next/navigation";
import { homePath, resolveLocale } from "../../lib/siteLocale";
import { servicesHash } from "../../lib/siteTranslations";

export default async function ServicesPage({ searchParams }) {
  const { lang } = await searchParams;
  redirect(homePath(resolveLocale(lang)) + servicesHash);
}
