import { OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = "Ashiq Ahamed · Blockchain & ZK Engineer";
export const size = OG_SIZE;
export const contentType = "image/png";
export const revalidate = 3600;

/** The default (dark) link-preview card; /s/[skin] has one per skin. */
export default function OpengraphImage() {
  return renderOgCard("dark");
}
