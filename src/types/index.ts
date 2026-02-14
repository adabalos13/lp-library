import type { Database } from "./database";

export type Album = Database["public"]["Tables"]["albums"]["Row"];

export type CollectionSummary = {
  total: number;
  vinyl: number;
  cd: number;
};
