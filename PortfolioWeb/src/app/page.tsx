import HomeContent from "@/components/home-content";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({ path: "/" });

// Live numbers are refreshed at most hourly (the GitHub fetch shares this window).
export const revalidate = 3600;

export default function Home() {
  return <HomeContent />;
}
