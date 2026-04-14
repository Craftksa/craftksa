import { preload } from "react-dom";
import HomePageClient from "../components/HomePageClient";

export const metadata = {
  title: "Craft",
};

const HOME_HERO_DESKTOP_IMAGE = "/assets/images/hero01.webp";
const HOME_HERO_MOBILE_IMAGE = "/assets/images/hero01M.webp";

export default function HomePage() {
  preload(HOME_HERO_DESKTOP_IMAGE, {
    as: "image",
    fetchPriority: "high",
    media: "(min-width: 901px)",
    type: "image/webp",
  });
  preload(HOME_HERO_MOBILE_IMAGE, {
    as: "image",
    fetchPriority: "high",
    media: "(max-width: 900px)",
    type: "image/webp",
  });

  return <HomePageClient />;
}
