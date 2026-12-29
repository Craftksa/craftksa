import CraftHome from "../components/craft/CraftHome";
import { DEFAULT_LOCALE, homeMetadata } from "../lib/siteLocale";

export const viewport = { viewportFit: "cover" };

export const metadata = homeMetadata(DEFAULT_LOCALE);

export default function HomePage() {
  return <CraftHome locale={DEFAULT_LOCALE} />;
}
