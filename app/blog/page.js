import { redirect } from "next/navigation";
import { homePath, resolveLocale } from "../../lib/siteLocale";

export default async function BlogPage({ searchParams }) {
  const { lang } = await searchParams;
  redirect(homePath(resolveLocale(lang)) + "#blog");
}
