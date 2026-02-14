import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AddPage() {
  return (
    <section className="mx-auto w-full max-w-2xl">
      <Card className="bg-white/90">
        <CardHeader>
          <CardTitle>Přidat album</CardTitle>
          <CardDescription>
            Zde bude formulář pro ruční přidání alba a později i napojení na Discogs.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Další krok: implementace AlbumForm + uložení do Supabase.
        </CardContent>
      </Card>
    </section>
  );
}
