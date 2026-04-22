"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, InstagramLogo } from "@phosphor-icons/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] },
});

const headingLines = ["Construimos", "espacios", "que perduran."];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.to(imgWrapRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative min-h-[100dvh] flex overflow-hidden bg-canvas"
    >
      {/* ── Left content ───────────────────────────────── */}
      <div className="relative z-10 flex flex-col justify-end pb-20 px-6 md:px-16 lg:px-24 pt-36 w-full lg:w-[57%]">
        {/* Eyebrow */}
        <motion.div {...fadeUp(0.1)} className="mb-7 flex items-center gap-3">
          <span className="h-px w-8 bg-primary" />
          <span className="text-xs font-semibold tracking-[0.22em] uppercase text-primary">
            Construcción · Argentina
          </span>
        </motion.div>

        {/* Heading — word-by-word stagger */}
        <div className="mb-8 overflow-hidden">
          {headingLines.map((line, li) => (
            <div key={li} className="overflow-hidden">
              <motion.p
                className={`font-display leading-[0.9] tracking-tight block ${
                  li === 2
                    ? "text-5xl md:text-7xl lg:text-8xl font-extrabold text-primary"
                    : "text-5xl md:text-7xl lg:text-8xl font-extrabold text-ink"
                }`}
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.8,
                  delay: 0.25 + li * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {line}
              </motion.p>
            </div>
          ))}
        </div>

        {/* Description */}
        <motion.p
          {...fadeUp(0.72)}
          className="text-base md:text-lg text-content leading-relaxed max-w-[46ch] mb-10"
        >
          Módulos habitables y transportables, estructuras de hierro y ampliaciones.
          Soluciones para quienes quieren construir su propio espacio sin complicaciones.
        </motion.p>

        {/* CTAs */}
        <motion.div {...fadeUp(0.9)} className="flex flex-col sm:flex-row gap-3.5">
          <a
            href="#servicios"
            className="inline-flex items-center justify-center gap-2 bg-primary text-white text-sm font-semibold px-9 py-4 hover:bg-secondary transition-colors duration-200 active:scale-[0.97]"
          >
            Ver servicios
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center justify-center gap-2 border border-content/30 text-content text-sm font-semibold px-9 py-4 hover:border-primary hover:text-primary transition-colors duration-200"
          >
            Contactanos
          </a>
        </motion.div>

        {/* Social proof */}
        <motion.div
          {...fadeUp(1.05)}
          className="mt-10 flex items-center gap-4 text-content/60"
        >
          <a
            href="https://instagram.com/ac.tucasa"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs tracking-widest uppercase hover:text-primary transition-colors"
          >
            <InstagramLogo size={14} />
            @ac.tucasa
          </a>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-8 left-6 md:left-16 lg:left-24 flex items-center gap-2.5 text-content/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <motion.span
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={14} />
          </motion.span>
          <span className="text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        </motion.div>
      </div>

      {/* ── Right image ────────────────────────────────── */}
      <div className="hidden lg:block absolute right-0 top-0 w-[46%] h-full overflow-hidden">
        <div ref={imgWrapRef} className="w-full h-[125%] -translate-y-[12%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://picsum.photos/seed/ac-hero-construction/860/1200"
            alt="Módulo habitable AC TuCasa"
            className="w-full h-full object-cover"
          />
          {/* Edge blend */}
          <div className="absolute inset-0 bg-gradient-to-r from-canvas via-canvas/15 to-transparent pointer-events-none" />
          {/* Bottom fade */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-canvas/60 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* ── Stats strip ────────────────────────────────── */}
      <motion.div
        className="absolute bottom-0 right-0 hidden lg:flex divide-x divide-ink/10 border-t border-l border-ink/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        {[
          { num: "+50",  label: "Proyectos" },
          { num: "8+",   label: "Años" },
          { num: "+200", label: "Clientes" },
        ].map((s) => (
          <div key={s.label} className="px-8 py-5 bg-canvas/90 backdrop-blur-sm">
            <p className="font-display text-2xl font-bold text-primary">{s.num}</p>
            <p className="text-[11px] tracking-widest uppercase text-content/60 mt-0.5">{s.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
