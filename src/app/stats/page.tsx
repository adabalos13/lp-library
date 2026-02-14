import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function StatsPage() {
  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <Card className="bg-white/90">
        <CardHeader>
          <CardDescription>Celkem položek</CardDescription>
          <CardTitle>0</CardTitle>
        </CardHeader>
      </Card>
      <Card className="bg-white/90">
        <CardHeader>
          <CardDescription>Vinyl</CardDescription>
          <CardTitle>0</CardTitle>
        </CardHeader>
      </Card>
      <Card className="bg-white/90">
        <CardHeader>
          <CardDescription>CD</CardDescription>
          <CardTitle>0</CardTitle>
        </CardHeader>
      </Card>
      <Card className="bg-white/90">
        <CardHeader>
          <CardDescription>Hodnota sbírky</CardDescription>
          <CardTitle>$0</CardTitle>
        </CardHeader>
      </Card>
      <Card className="bg-white/90 sm:col-span-2 lg:col-span-4">
        <CardHeader>
          <CardTitle>Statistiky</CardTitle>
          <CardDescription>
            Dashboard je připravený pro napojení na reálná data ze Supabase.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Další krok: vytvořit hook pro agregace a grafy podle formátu a žánru.
        </CardContent>
      </Card>
    </section>
  );
}
