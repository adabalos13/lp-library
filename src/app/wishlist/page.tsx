import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function WishlistPage() {
  return (
    <section className="mx-auto w-full max-w-4xl">
      <Card className="bg-white/90">
        <CardHeader>
          <CardTitle>Wishlist</CardTitle>
          <CardDescription>
            Tady budou alba, která chceš koupit. V mobilu i desktopu.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Další krok: napojit data z databáze a akce Přidat/Odebrat.
        </CardContent>
      </Card>
    </section>
  );
}
