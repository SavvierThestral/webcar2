"use client";
import { useState, useRef, type FormEvent } from "react";
import { motion, useInView } from "framer-motion";
import { RevealText } from "@/components/ui/RevealText";
import { InstagramLogo, WhatsappLogo, Envelope, MapPin } from "@phosphor-icons/react";

type Status = "idle" | "loading" | "success" | "error";

const services = ["Módulos habitables", "Estructuras de hierro", "Ampliaciones", "Consulta general"];

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", service: "", message: "",
  });

  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, margin: "-60px" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1400));
    setStatus("success");
  };

  const inputCls =
    "w-full bg-white/5 border border-white/10 text-white placeholder:text-muted/40 px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors duration-200";

  return (
    <section id="contacto" className="relative bg-primary section-pad overflow-hidden">
      {/* Background accent */}
      <div
        aria-hidden="true"
        className="absolute -left-60 bottom-0 w-[700px] h-[700px] rounded-full opacity-[0.06] pointer-events-none"
        style={{ background: "radial-gradient(circle, #AAC1E2 0%, transparent 65%)" }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-16 lg:gap-24">

          {/* ── Left ───────────────────────────────────── */}
          <div ref={titleRef}>
            <motion.div
              className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="h-px w-6 bg-muted/60" />
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-muted/60">
                Contacto
              </span>
            </motion.div>

            <RevealText
              tag="h2"
              delay={0.1}
              className="font-display text-4xl md:text-5xl font-bold text-white leading-[1.05] tracking-tight mb-7"
            >
              Hablemos de tu proyecto
            </RevealText>

            <motion.p
              className="text-muted/70 leading-relaxed text-sm mb-10 max-w-[42ch]"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.35 }}
            >
              Contanos qué tenés en mente y te respondemos en menos de 24 horas con
              una propuesta sin compromiso.
            </motion.p>

            {/* Contact links */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.45 }}
            >
              <a
                href="https://wa.me/5491100000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <WhatsappLogo size={18} weight="duotone" className="text-white" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-muted/60">WhatsApp</p>
                  <p className="text-sm text-white font-medium group-hover:text-muted transition-colors">
                    Escribinos directamente
                  </p>
                </div>
              </a>

              <a
                href="https://instagram.com/ac.tucasa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <InstagramLogo size={18} weight="duotone" className="text-white" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-muted/60">Instagram</p>
                  <p className="text-sm text-white font-medium group-hover:text-muted transition-colors">
                    @ac.tucasa
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/10 flex items-center justify-center">
                  <Envelope size={18} weight="duotone" className="text-white" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-muted/60">Email</p>
                  <p className="text-sm text-white font-medium">info@actucasa.com.ar</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/10 flex items-center justify-center">
                  <MapPin size={18} weight="duotone" className="text-white" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-muted/60">Zona de trabajo</p>
                  <p className="text-sm text-white font-medium">Buenos Aires, Argentina</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── Form ───────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {status === "success" ? (
              <motion.div
                className="flex flex-col items-center justify-center h-full min-h-[400px] text-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-16 h-16 bg-white/10 flex items-center justify-center mb-6">
                  <span className="text-2xl text-white font-bold">✓</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-3">
                  Mensaje enviado
                </h3>
                <p className="text-muted/70 text-sm max-w-[32ch]">
                  Gracias por escribirnos. Te respondemos en menos de 24 horas.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold tracking-widest uppercase text-muted/60">
                      Nombre
                    </label>
                    <input
                      type="text"
                      placeholder="Tu nombre"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className={inputCls}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold tracking-widest uppercase text-muted/60">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="tu@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold tracking-widest uppercase text-muted/60">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      placeholder="+54 11 0000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold tracking-widest uppercase text-muted/60">
                      Servicio
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className={`${inputCls} cursor-pointer`}
                    >
                      <option value="" className="bg-ink">Seleccioná un servicio</option>
                      {services.map((s) => (
                        <option key={s} value={s} className="bg-ink">{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold tracking-widest uppercase text-muted/60">
                    Mensaje
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Contanos sobre tu proyecto..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className={`${inputCls} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-white text-primary font-semibold text-sm py-4 hover:bg-muted transition-colors duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                      Enviando...
                    </span>
                  ) : (
                    "Enviar consulta"
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
