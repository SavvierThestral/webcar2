"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TiltCard } from "@/components/ui/TiltCard";
import { RevealText } from "@/components/ui/RevealText";
import { ArrowUpRight, House, Wrench } from "@phosphor-icons/react";

const services = [
  {
    id: "modulos",
    icon: House,
    label: "01",
    title: "Módulos Habitables",
    description:
      "Diseñamos y construimos módulos habitables y transportables adaptados a cada necesidad. Viviendas residenciales, oficinas modulares y ampliaciones que se instalan rápido y se habitan de inmediato.",
    features: [
      "Viviendas residenciales completas",
      "Módulos para oficinas y comercios",
      "Ampliaciones de espacios existentes",
      "Entrega y montaje incluido",
    ],
    img: "https://picsum.photos/seed/ac-modulo-1/840/640",
    imgAlt: "Módulo habitable residencial AC TuCasa",
    reverse: false,
  },
  {
    id: "estructuras",
    icon: Wrench,
    label: "02",
    title: "Estructuras de Hierro",
    description:
      "Fabricamos estructuras metálicas a medida para que vos construyas tu propio espacio. Armazones livianas, resistentes y adaptables para cualquier tipo de proyecto constructivo.",
    features: [
      "Diseño según planos del cliente",
      "Acero estructural certificado",
      "Fácil montaje sin maquinaria especial",
      "Garantía de fabricación",
    ],
    img: "https://picsum.photos/seed/ac-hierro-2/840/640",
    imgAlt: "Estructura de hierro a medida AC TuCasa",
    reverse: true,
  },
];

function ServiceRow({
  service,
  index,
}: {
  service: typeof services[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = service.icon;

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch ${
        index > 0 ? "border-t border-content/10" : ""
      }`}
    >
      {/* Image */}
      <motion.div
        className={`relative overflow-hidden h-[340px] md:h-[480px] group ${
          service.reverse ? "lg:order-2" : "lg:order-1"
        }`}
        initial={{ opacity: 0, x: service.reverse ? 40 : -40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={service.img}
          alt={service.imgAlt}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
          <p className="text-white font-display text-2xl font-bold tracking-tight px-8 text-center">
            {service.title}
          </p>
        </div>
      </motion.div>

      {/* Content */}
      <TiltCard
        maxAngle={4}
        className={`bg-surface flex flex-col justify-center px-8 md:px-14 py-14 ${
          service.reverse ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Label row */}
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 bg-primary/10 flex items-center justify-center">
              <Icon size={18} weight="duotone" className="text-primary" />
            </div>
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-primary">
              {service.label}
            </span>
          </div>

          <h3 className="font-display text-3xl md:text-4xl font-bold text-ink leading-tight tracking-tight mb-5">
            {service.title}
          </h3>
          <p className="text-content leading-relaxed text-sm md:text-base max-w-[46ch] mb-8">
            {service.description}
          </p>

          {/* Features */}
          <ul className="space-y-2.5 mb-10">
            {service.features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm text-content/80">
                <span className="h-px w-4 bg-primary shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          <a
            href="#contacto"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary border-b border-primary pb-0.5 hover:gap-3 transition-all duration-200 group"
          >
            Consultanos
            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </TiltCard>
    </div>
  );
}

export function Services() {
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, margin: "-60px" });

  return (
    <section id="servicios" className="bg-canvas section-pad">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={titleRef} className="mb-16">
          <motion.div
            className="flex items-center gap-3 mb-5"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="h-px w-6 bg-primary" />
            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-primary">
              Nuestros servicios
            </span>
          </motion.div>
          <RevealText
            tag="h2"
            delay={0.1}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ink leading-[1.0] tracking-tight max-w-[16ch]"
          >
            Dos soluciones, un compromiso
          </RevealText>
        </div>
      </div>

      {/* Service rows — full bleed */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="border border-content/10">
          {services.map((s, i) => (
            <ServiceRow key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
