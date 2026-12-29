import Image from "next/image";
import Link from "next/link";
import logoImage from "../public/assets/images/logo.webp";

export default function SiteLogo({ sizes = "(max-width: 768px) 90px, 115px", label = "Go to homepage", href = "/", onNavigate }) {
  return (
    <Link href={href} className="logo-frame" aria-label={label} onNavigate={onNavigate}>
      <Image
        src={logoImage}
        className="logo"
        alt="Craft logo"
        width={220}
        height={110}
        sizes={sizes}
        priority
      />
    </Link>
  );
}
