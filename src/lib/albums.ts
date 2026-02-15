import type { Album, CollectionSummary } from "@/types";
import { hasSupabaseConfig, supabaseInsert, supabaseSelect } from "@/lib/supabase";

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

type CreateAlbumInput = {
  title: string;
  artist: string;
  format: "vinyl" | "cd";
  year?: number;
  genre?: string;
  is_wishlist?: boolean;
};

export async function createAlbum(input: CreateAlbumInput): Promise<void> {
  const payload = {
    title: input.title,
    artist: input.artist,
    format: input.format,
    year: input.year ?? null,
    genre: input.genre ?? null,
    is_wishlist: Boolean(input.is_wishlist),
  };

  await supabaseInsert("albums", payload);
}
