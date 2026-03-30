import Link from "next/link";

export default function SiteLogo() {
  return (
    <Link href="/" className="logo-frame" aria-label="Go to homepage">
      <img src="/assets/images/logo.png" className="logo" alt="Craft logo" />
    </Link>
  );
}
