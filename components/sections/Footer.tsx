"use client";
import { InstagramLogo, WhatsappLogo } from "@phosphor-icons/react";

const navLinks = [
  { href: "#nosotros",  label: "Nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#contacto",  label: "Contacto" },
];

const marqueePhrases = [
  "MÓDULOS HABITABLES",
  "ESTRUCTURAS DE HIERRO",
  "AMPLIACIONES",
  "AC TUCASA",
  "MÓDULOS HABITABLES",
  "ESTRUCTURAS DE HIERRO",
  "AMPLIACIONES",
  "AC TUCASA",
];

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      {/* Marquee strip */}
      <div className="border-t border-white/5 overflow-hidden py-4 select-none">
        <div className="flex whitespace-nowrap animate-marquee gap-0">
          {marqueePhrases.concat(marqueePhrases).map((p, i) => (
            <span key={i} className="inline-flex items-center gap-5 px-6">
              <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted/50">
                {p}
              </span>
              <span className="w-1 h-1 bg-primary rounded-full opacity-60" />
            </span>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-12">

          {/* Brand column */}
          <div>
            <div className="flex items-baseline gap-1.5 mb-4">
              <span className="font-display text-2xl font-bold text-primary tracking-tight">AC</span>
              <span className="font-display text-2xl font-semibold text-white tracking-tight">TuCasa</span>
            </div>
            <p className="text-muted/60 text-sm leading-relaxed max-w-[38ch]">
              Construimos módulos habitables y estructuras de hierro a medida.
              Soluciones de construcción accesibles, de calidad, para toda Argentina.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://instagram.com/ac.tucasa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/8 hover:bg-white/15 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <InstagramLogo size={16} weight="duotone" />
              </a>
              <a
                href="https://wa.me/5491100000000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/8 hover:bg-white/15 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsappLogo size={16} weight="duotone" />
              </a>
            </div>
          </div>

          {/* Links column */}
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-muted/40 mb-5">
              Navegación
            </p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-muted/60 hover:text-white transition-colors duration-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-muted/40 mb-5">
              Contacto
            </p>
            <ul className="space-y-3">
              <li className="text-sm text-muted/60">info@actucasa.com.ar</li>
              <li className="text-sm text-muted/60">Buenos Aires, Argentina</li>
              <li>
                <a
                  href="https://instagram.com/ac.tucasa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted/60 hover:text-white transition-colors"
                >
                  @ac.tucasa
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-16 pt-6 border-t border-white/5">
          <p className="text-[11px] text-muted/30 tracking-wide">
            © {new Date().getFullYear()} AC TuCasa. Todos los derechos reservados.
          </p>
          <p className="text-[11px] text-muted/20 tracking-wide">
            Construcción modular · Argentina
          </p>
        </div>
      </div>
    </footer>
  );
}
