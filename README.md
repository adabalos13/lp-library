# LP-Library

Web app pro správu sbírky vinylů a CD. Projekt je připravený pro mobilní i desktop použití.

## Lokální spuštění

```bash
npm install
npm run dev
```

Aplikace poběží na `http://localhost:3000`.

## Environment variables

Zkopíruj `.env.example` do `.env.local` a doplň:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `DISCOGS_PERSONAL_TOKEN`

## Deploy na Vercel

1. Pushni repozitář na GitHub.
2. Ve Vercelu klikni na **New Project** a vyber repozitář.
3. V nastavení projektu přidej stejné env proměnné jako v `.env.local`.
4. Deployni projekt.
5. Otevři nasazenou URL v mobilu a připni si ji na plochu.

## Stav

- Základ app shellu je hotový (responzivní header + mobilní menu).
- Stránky `/`, `/add`, `/wishlist`, `/stats` jsou připravené jako skeleton.
- Další krok: napojení CRUD na Supabase.
