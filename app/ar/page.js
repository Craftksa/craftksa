import CraftHome from "../../components/craft/CraftHome";
import { homeMetadata } from "../../lib/siteLocale";

export const viewport = { viewportFit: "cover" };
export const metadata = homeMetadata("ar");

export default function ArabicHomePage() {
  return <CraftHome locale="ar" />;
}
