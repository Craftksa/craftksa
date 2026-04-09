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
        width={logoImage.width}
        height={logoImage.height}
        sizes="(max-width: 768px) 150px, 220px"
        priority
      />
    </Link>
  );
}
