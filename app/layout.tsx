import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/lib/lenis-provider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AC TuCasa — Módulos Habitables y Estructuras de Hierro",
  description:
    "Construcción de módulos habitables y transportables, estructuras de hierro y ampliaciones. Soluciones para vivienda, oficinas y proyectos personalizados.",
  keywords: ["módulos habitables", "estructuras de hierro", "construcción", "ampliaciones", "AC TuCasa"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>
        <LenisProvider>
          {/* Grain texture — fixed, pointer-events-none, never in scroll containers */}
          <div
            aria-hidden="true"
            className="fixed inset-0 z-[200] pointer-events-none opacity-[0.03]"
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundRepeat: "repeat", backgroundSize: "200px" }}
          />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
