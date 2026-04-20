import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Dimple Gang — Focacceria",
  description: "Horneado fresco cada día. Lievito madre · 48hs de fermentación. Una focacceria con alma de cartoon.",
  keywords: "focaccia, focacceria, artesanal, lievito madre, panadería",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
