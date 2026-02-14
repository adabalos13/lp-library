import type { Album, CollectionSummary } from "@/types";
import { hasSupabaseConfig, supabaseSelect } from "@/lib/supabase";

export async function getCollectionSummary(): Promise<{
  summary: CollectionSummary;
  ready: boolean;
}> {
  if (!hasSupabaseConfig()) {
    return {
      ready: false,
      summary: { total: 0, vinyl: 0, cd: 0 },
    };
  }

  const rows = await supabaseSelect<Pick<Album, "format" | "is_wishlist">>(
    "albums",
    "format,is_wishlist",
  );

  const inCollection = rows.filter((row) => !row.is_wishlist);

  const vinyl = inCollection.filter((row) => row.format === "vinyl").length;
  const cd = inCollection.filter((row) => row.format === "cd").length;

  return {
    ready: true,
    summary: {
      total: inCollection.length,
      vinyl,
      cd,
    },
  };
}
