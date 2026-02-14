"use client";

import Link from "next/link";
import { Menu, Music2, Plus, ChartColumn, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const navLinks = [
  { href: "/", label: "Sbírka", icon: Music2 },
  { href: "/add", label: "Přidat", icon: Plus },
  { href: "/wishlist", label: "Wishlist", icon: ShoppingBag },
  { href: "/stats", label: "Statistiky", icon: ChartColumn },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link href="/" className="text-base font-semibold tracking-tight sm:text-lg">
          LP-Library
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((item) => (
            <Button key={item.href} asChild variant="ghost" size="sm">
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden" aria-label="Otevřít menu">
              <Menu className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[85vw] max-w-xs">
            <SheetTitle>Navigace</SheetTitle>
            <div className="mt-6 flex flex-col gap-2">
              {navLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Button key={item.href} asChild variant="ghost" className="justify-start">
                    <Link href={item.href}>
                      <Icon className="mr-2 h-4 w-4" />
                      {item.label}
                    </Link>
                  </Button>
                );
              })}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
