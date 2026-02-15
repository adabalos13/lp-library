import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createAlbum } from "@/lib/albums";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AddPage() {
  async function createAlbumAction(formData: FormData) {
    "use server";

    const title = String(formData.get("title") ?? "").trim();
    const artist = String(formData.get("artist") ?? "").trim();
    const format = String(formData.get("format") ?? "vinyl");
    const genre = String(formData.get("genre") ?? "").trim();
    const yearRaw = String(formData.get("year") ?? "").trim();
    const isWishlist = formData.get("is_wishlist") === "on";

    if (!title || !artist || (format !== "vinyl" && format !== "cd")) {
      redirect("/add?error=validation");
    }

    const parsedYear = yearRaw ? Number(yearRaw) : undefined;
    const year = Number.isFinite(parsedYear) ? parsedYear : undefined;

    await createAlbum({
      title,
      artist,
      format,
      genre: genre || undefined,
      year,
      is_wishlist: isWishlist,
    });

    revalidatePath("/");
    redirect("/");
  }

  return (
    <section className="mx-auto w-full max-w-2xl">
      <Card className="bg-white/90">
        <CardHeader>
          <CardTitle>Přidat album</CardTitle>
          <CardDescription>Ruční přidání alba do sbírky.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={createAlbumAction} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium">
                  Název alba
                </label>
                <Input id="title" name="title" placeholder="Např. Abbey Road" required />
              </div>

              <div className="space-y-2">
                <label htmlFor="artist" className="text-sm font-medium">
                  Interpret
                </label>
                <Input id="artist" name="artist" placeholder="Např. The Beatles" required />
              </div>

              <div className="space-y-2">
                <label htmlFor="format" className="text-sm font-medium">
                  Formát
                </label>
                <Select name="format" defaultValue="vinyl">
                  <SelectTrigger id="format" className="w-full">
                    <SelectValue placeholder="Vyber formát" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vinyl">Vinyl</SelectItem>
                    <SelectItem value="cd">CD</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label htmlFor="year" className="text-sm font-medium">
                  Rok vydání
                </label>
                <Input id="year" name="year" type="number" min="1900" max="2100" />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="genre" className="text-sm font-medium">
                Žánr
              </label>
              <Input id="genre" name="genre" placeholder="Např. Rock" />
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="is_wishlist" className="h-4 w-4 rounded border" />
              Přidat do wishlistu místo hlavní sbírky
            </label>

            <Button type="submit" className="w-full sm:w-auto">
              Uložit album
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
