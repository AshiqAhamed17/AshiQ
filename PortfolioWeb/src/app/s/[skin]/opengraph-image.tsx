import { OG_SIZE, renderOgCard } from "@/lib/og-card";
import { SKINS, skinFromSlug } from "@/lib/skins";

export const alt = "Ashiq Ahamed · Blockchain & ZK Engineer";
export const size = OG_SIZE;
export const contentType = "image/png";
export const revalidate = 3600;

export function generateStaticParams() {
  return SKINS.map((s) => ({ skin: s.label }));
}

export default async function SkinOpengraphImage({ params }: { params: Promise<{ skin: string }> }) {
  const { skin } = await params;
  return renderOgCard(skinFromSlug(skin) ?? "dark");
}
