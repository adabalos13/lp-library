import type { Metadata } from "next";
import { Footer, Header } from "@/components/layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "LP-Library",
  description: "Sprava online sbirky vinylu a CD",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <body className="min-h-screen antialiased">
        <div className="bg-gradient-to-b from-zinc-50 via-white to-zinc-100">
          <Header />
          <main className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6 sm:py-6">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
