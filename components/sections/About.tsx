"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { RevealText } from "@/components/ui/RevealText";
import { CheckCircle } from "@phosphor-icons/react";

const stats = [
  { num: "+50",  label: "Proyectos entregados" },
  { num: "8+",   label: "Años en el rubro" },
  { num: "+200", label: "Familias beneficiadas" },
];

const values = [
  "Materiales certificados y durables",
  "Diseño adaptado a cada cliente",
  "Tiempos de entrega cumplidos",
  "Acompañamiento post-obra",
];

function StatCounter({ num, label, delay }: { num: string; label: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col"
    >
      <span className="font-display text-4xl md:text-5xl font-extrabold text-muted leading-none">
        {num}
      </span>
      <span className="text-xs tracking-widest uppercase text-muted/70 mt-1.5">{label}</span>
    </motion.div>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-120px" });

  return (
    <section
      ref={sectionRef}
      id="nosotros"
      className="relative bg-ink overflow-hidden section-pad"
    >
      {/* Subtle background accent */}
      <div
        aria-hidden="true"
        className="absolute -right-40 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.04]"
        style={{ background: "radial-gradient(circle, #6393C1 0%, transparent 70%)" }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-16 lg:gap-24 items-center">

          {/* ── Image column ───────────────────────────── */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative overflow-hidden aspect-[4/5]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://picsum.photos/seed/ac-about-build/720/900"
                alt="Construcción modular AC TuCasa"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            </div>

            {/* Floating tag */}
            <div className="absolute -bottom-5 -right-5 md:-right-8 bg-primary px-6 py-5">
              <p className="font-display text-3xl font-bold text-white leading-none">8+</p>
              <p className="text-[11px] tracking-widest uppercase text-muted/80 mt-1">años</p>
            </div>
          </motion.div>

          {/* ── Text column ────────────────────────────── */}
          <div className="order-1 lg:order-2">
            {/* Eyebrow */}
            <motion.div
              className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="h-px w-6 bg-accent" />
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-accent">
                Sobre nosotros
              </span>
            </motion.div>

            <RevealText
              tag="h2"
              delay={0.15}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.0] tracking-tight mb-7"
            >
              Construimos con criterio, entregamos con orgullo
            </RevealText>

            <motion.p
              className="text-muted/80 leading-relaxed text-base mb-8 max-w-[52ch]"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              AC TuCasa nació para hacer accesible la construcción de calidad. Trabajamos con
              módulos habitables transportables y estructuras de hierro a medida, combinando
              precisión técnica con atención personalizada en cada proyecto.
            </motion.p>

            {/* Values list */}
            <motion.ul
              className="space-y-3 mb-10"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {values.map((v) => (
                <li key={v} className="flex items-center gap-3 text-sm text-muted/70">
                  <CheckCircle size={16} weight="duotone" className="text-accent shrink-0" />
                  {v}
                </li>
              ))}
            </motion.ul>

            {/* Stats */}
            <div className="flex flex-wrap gap-10 pt-8 border-t border-white/10">
              {stats.map((s, i) => (
                <StatCounter key={s.label} {...s} delay={0.55 + i * 0.1} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
