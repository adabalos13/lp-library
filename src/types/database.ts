export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      albums: {
        Row: {
          id: string;
          title: string;
          artist: string;
          year: number | null;
          genre: string | null;
          format: "vinyl" | "cd";
          condition: "new" | "used" | null;
          cover_image: string | null;
          barcode: string | null;
          discogs_id: string | null;
          location_shelf: string | null;
          location_room: string | null;
          tracklist: Json;
          notes: string | null;
          purchase_price: string | null;
          purchase_source: string | null;
          rating: number | null;
          estimated_value: string | null;
          estimated_value_updated_at: string | null;
          is_wishlist: boolean | null;
          created_at: string | null;
          updated_at: string | null;
        };
      };
      tags: {
        Row: {
          id: string;
          name: string;
          color: string | null;
          created_at: string | null;
        };
      };
      album_tags: {
        Row: {
          album_id: string;
          tag_id: string;
        };
      };
    };
  };
};
