"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence, LayoutGroup } from "framer-motion";
import { RevealText } from "@/components/ui/RevealText";
import { X, ArrowLeft, ArrowRight } from "@phosphor-icons/react";

const items = [
  { id: "p1", seed: "ac-obra-residencial",   label: "Residencial",   span: "lg:col-span-2 lg:row-span-1" },
  { id: "p2", seed: "ac-obra-oficina",        label: "Oficina modular", span: "lg:col-span-1 lg:row-span-2" },
  { id: "p3", seed: "ac-estructura-galpon",   label: "Estructura galpón", span: "lg:col-span-1 lg:row-span-1" },
  { id: "p4", seed: "ac-ampliacion-casa",     label: "Ampliación",    span: "lg:col-span-1 lg:row-span-1" },
  { id: "p5", seed: "ac-modulo-campo",        label: "Módulo rural",  span: "lg:col-span-1 lg:row-span-1" },
  { id: "p6", seed: "ac-estructura-comercio", label: "Local comercial", span: "lg:col-span-2 lg:row-span-1" },
];

function imgSrc(seed: string, w: number, h: number) {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}

export function Portfolio() {
  const [selected, setSelected] = useState<number | null>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, margin: "-60px" });

  const prev = () => setSelected((s) => (s === null ? 0 : (s - 1 + items.length) % items.length));
  const next = () => setSelected((s) => (s === null ? 0 : (s + 1) % items.length));

  return (
    <section id="portfolio" className="bg-surface section-pad">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={titleRef} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <motion.div
              className="flex items-center gap-3 mb-5"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="h-px w-6 bg-primary" />
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-primary">
                Portfolio
              </span>
            </motion.div>
            <RevealText
              tag="h2"
              delay={0.1}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ink leading-[1.0] tracking-tight"
            >
              Proyectos realizados
            </RevealText>
          </div>
          <motion.p
            className="text-sm text-content/70 max-w-[36ch] md:text-right leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.3 }}
          >
            Cada obra es única. Una selección de lo que construimos para nuestros clientes.
          </motion.p>
        </div>

        {/* Grid */}
        <LayoutGroup>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-3 gap-3 auto-rows-[240px]">
            {items.map((item, i) => (
              <motion.button
                key={item.id}
                layoutId={item.id}
                className={`relative overflow-hidden group cursor-pointer ${item.span}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelected(i)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imgSrc(item.seed, 800, 600)}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                <div className="absolute inset-0 bg-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-350" />
                <div className="absolute bottom-0 left-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-white text-sm font-semibold tracking-wide">{item.label}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </LayoutGroup>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="fixed inset-0 z-[150] bg-ink/95 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full max-h-[85vh]"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgSrc(items[selected].seed, 1200, 800)}
                alt={items[selected].label}
                className="w-full max-h-[75vh] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-ink/80 to-transparent flex items-end justify-between">
                <span className="text-white font-semibold">{items[selected].label}</span>
                <span className="text-white/40 text-sm">{selected + 1} / {items.length}</span>
              </div>

              {/* Controls */}
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/25 transition-colors flex items-center justify-center text-white"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/25 transition-colors flex items-center justify-center text-white"
              >
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 w-9 h-9 bg-white/10 hover:bg-white/25 transition-colors flex items-center justify-center text-white"
              >
                <X size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
