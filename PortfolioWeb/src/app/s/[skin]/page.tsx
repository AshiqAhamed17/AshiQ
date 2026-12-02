import { notFound } from "next/navigation";
import HomeContent from "@/components/home-content";
import { buildMetadata } from "@/lib/metadata";
import { SKINS, skinFromSlug } from "@/lib/skins";

/*
 * Share links: /s/redbull opens the home page in that skin (the skin boot
 * script reads the path before first paint) and previews in that skin's
 * colours. Canonical stays "/" so search engines see one home page.
 */

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return SKINS.map((s) => ({ skin: s.label }));
}

export async function generateMetadata({ params }: { params: Promise<{ skin: string }> }) {
  const { skin } = await params;
  return buildMetadata({ path: "/", image: `/s/${skin}/opengraph-image` });
}

export default async function SharedSkinHome({ params }: { params: Promise<{ skin: string }> }) {
  const { skin } = await params;
  if (!skinFromSlug(skin)) notFound();
  return <HomeContent />;
}
