import Link from "next/link";
import { Music2, Plus, ShoppingBag, ChartColumn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCollectionSummary } from "@/lib/albums";

export default async function Home() {
  const { summary, ready } = await getCollectionSummary();

  return (
    <section className="space-y-4 sm:space-y-6">
      <Card className="border-zinc-200/80 bg-white/90">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl tracking-tight sm:text-3xl">
            LP-Library
          </CardTitle>
          <CardDescription className="max-w-2xl text-sm sm:text-base">
            Online sprava sbirky vinylu a CD. Rozhrani je pripravene pro mobil i desktop.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row">
          <Button asChild className="w-full sm:w-auto">
            <Link href="/add">
              <Plus className="mr-2 h-4 w-4" />
              Pridat album
            </Link>
          </Button>
          <Button asChild variant="outline" className="w-full sm:w-auto">
            <Link href="/wishlist">
              <ShoppingBag className="mr-2 h-4 w-4" />
              Otevrit wishlist
            </Link>
          </Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-white/90">
          <CardHeader className="space-y-1">
            <CardDescription>Polozky ve sbirce</CardDescription>
            <CardTitle className="text-3xl">{summary.total}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {ready
              ? "Data se nacitaji ze Supabase. Prvni album pridej pres tlacitko vyse."
              : "Dopln env proměnné Supabase a data se začnou načítat automaticky."}
          </CardContent>
        </Card>

        <Card className="bg-white/90">
          <CardHeader className="space-y-1">
            <CardDescription>Formaty</CardDescription>
            <CardTitle className="text-3xl">
              {summary.vinyl} / {summary.cd}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
            <Music2 className="h-4 w-4" />
            Vinyl / CD v hlavni sbirce.
          </CardContent>
        </Card>

        <Card className="bg-white/90 sm:col-span-2 lg:col-span-1">
          <CardHeader className="space-y-1">
            <CardDescription>Rychla akce</CardDescription>
            <CardTitle className="text-xl">Statistiky</CardTitle>
          </CardHeader>
          <CardContent>
            <Button asChild variant="secondary" className="w-full">
              <Link href="/stats">
                <ChartColumn className="mr-2 h-4 w-4" />
                Otevrit dashboard
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
