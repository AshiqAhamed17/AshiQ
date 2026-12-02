import { redirect } from "next/navigation";
import { aocYears } from "@/content/aoc";

/** /aoc opens the latest year. */
export default function AocIndex() {
  redirect(`/aoc/${Math.max(...aocYears.map((y) => y.year))}`);
}
