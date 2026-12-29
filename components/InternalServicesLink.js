import Link from "next/link";
import { homePath } from "../lib/siteLocale";
import { servicesHash } from "../lib/siteTranslations";

export default function InternalServicesLink() {
  return <Link href={homePath("ar") + servicesHash} className="internal-services-link">الخدمات</Link>;
}
