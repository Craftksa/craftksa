import CraftHome from "../../components/craft/CraftHome";
import { homeMetadata } from "../../lib/siteLocale";

export const viewport = { viewportFit: "cover" };

export const metadata = homeMetadata("en");

export default function EnglishHomePage() {
  return <CraftHome locale="en" />;
}
