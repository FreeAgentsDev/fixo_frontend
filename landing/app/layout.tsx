import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FIXO — El Uber del Mantenimiento Vehicular | Tu mecánico digital 24/7",
  description:
    "IA predictiva que anticipa fallas 6-12 meses. Chat mecánico experto 24/7. Diagnóstico por foto/audio. Red de talleres certificados. 40% ahorro.",
  keywords: ["mantenimiento vehicular", "IA", "mecánico", "Colombia", "Manizales", "predicción fallas"],
  openGraph: {
    title: "FIXO — Simply Smart Car Care",
    description: "El próximo unicornio LatAm. Tu mecánico digital 24/7.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${outfit.variable} ${jetbrains.variable}`}>
      <body className="font-sans min-h-screen">
        {children}
      </body>
    </html>
  );
}
