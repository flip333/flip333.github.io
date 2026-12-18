import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jet = JetBrains_Mono({ variable: "--font-jet", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Santiago Muñoz — Estrategia, IA y desarrollo",
  description:
    "Pienso la estrategia y también la construyo: sistemas de IA, agentes, contenido a escala y desarrollo web. Casos reales de Santiago Muñoz.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${anton.variable} ${inter.variable} ${jet.variable} antialiased`}
    >
      <body className="min-h-dvh bg-ink text-paper">
        {children}
      </body>
    </html>
  );
}
