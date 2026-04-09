import Image from "next/image";
import Link from "next/link";
import logoImage from "../public/assets/images/logo.webp";

export default function SiteLogo() {
  return (
    <Link href="/" className="logo-frame" aria-label="Go to homepage">
      <Image
        src={logoImage}
        className="logo"
        alt="Craft logo"
        width={220}
        height={110}
        sizes="(max-width: 768px) 90px, 115px"
        priority
      />
    </Link>
  );
}
