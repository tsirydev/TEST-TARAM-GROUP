import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Créer un site web vraiment unique",
  description: "Design moderne, SEO solide, Suivi complet",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
