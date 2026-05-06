"use client";

import * as motion from "motion/react-client";
import { Reveal } from "@/components/Reveal";
import { Picture } from "@/components/Picture";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] md:h-[100svh] w-full overflow-hidden bg-cream-100"
    >
      {/* Hero image full-bleed — wrapped in absolute div so Picture's
          internal `relative` doesn't fight with the absolute positioning */}
      <div className="absolute inset-0">
        <Picture
          name="hero"
          alt="Recibidor de la escuela infantil Pequeños Gigantes con olivo y vigas verde salvia"
          priority
          sizes="100vw"
          className="h-full w-full"
          imgClassName="h-full w-full object-cover object-center"
        />
      </div>

      {/* Warm overlay stack — strong vignette so cream text reads on cream walls */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/45 to-ink/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-ink/40 via-transparent to-transparent md:from-ink/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/35 to-transparent"
      />

      {/* Top-right tag — clear of hamburger on mobile, anchored further down */}
      <div className="absolute top-20 md:top-24 right-4 md:right-12 z-20 hidden sm:block">
        <motion.div
          initial={{ opacity: 0, y: -8, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: 4 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-full bg-cream-50/95 backdrop-blur-sm px-4 py-1.5 text-xs text-ink shadow-card ring-1 ring-cream-200/60"
        >
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-sage-400"
          />
          Curso 2026/27 · Plazas abiertas
        </motion.div>
      </div>

      {/* Content */}
      <div className="container-page relative z-10 flex h-full min-h-[100svh] md:min-h-0 md:h-[100svh] flex-col justify-end pt-32 md:pt-0 pb-20 md:pb-28">
        <div className="max-w-4xl text-center md:text-left mx-auto md:mx-0 [text-shadow:0_2px_24px_rgba(0,0,0,0.35)]">
          <Reveal as="p" delay={0} y={16} className="!text-cream-50 text-[11px] md:text-xs tracking-[0.22em] uppercase font-medium">
            Escuela Infantil · Valencia · Bilingüe
          </Reveal>

          <Reveal delay={0.15} y={28} className="mt-5 md:mt-8">
            <h1
              className="font-display font-light tracking-[-0.025em] leading-[0.95] text-cream-50"
              style={{
                fontSize: "clamp(2.75rem, 8vw, 7rem)",
                textShadow: "0 2px 24px rgba(0,0,0,0.35)",
              }}
            >
              We play, we{" "}
              <span className="italic font-normal text-cream-50">learn</span>,
              we grow.
            </h1>
          </Reveal>

          <Reveal as="p" delay={0.3} y={20} className="mt-5 md:mt-8">
            <span className="block max-w-xl mx-auto md:mx-0 text-base md:text-lg text-cream-50 leading-relaxed">
              Acompañamos los primeros pasos de niños y niñas de 0 a 6 años
              desde el respeto, la curiosidad y la diversidad.
            </span>
          </Reveal>

          <Reveal delay={0.45} y={16} className="mt-8 md:mt-10">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center justify-center md:justify-start">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center rounded-full bg-cream-50 px-7 py-3.5 text-sm font-medium text-ink transition-all duration-300 ease-out hover:bg-cream-100 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-walnut/40 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50"
              >
                Visítanos
              </a>
              <a
                href="#quienes-somos"
                className="inline-flex items-center justify-center rounded-full border border-cream-50/40 px-7 py-3.5 text-sm text-cream-50 transition-all duration-300 ease-out hover:bg-cream-50/10 hover:border-cream-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream-50/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
              >
                Conoce el centro
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-3"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-cream-50/70">
          Scroll
        </span>
        <div className="relative h-14 w-px bg-cream-50/30 overflow-hidden">
          <motion.span
            className="absolute left-1/2 -translate-x-1/2 top-0 h-2 w-px bg-cream-50"
            animate={{ y: [0, 56], opacity: [0, 1, 0] }}
            transition={{
              duration: 1.8,
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay: 0.2,
            }}
          />
        </div>
      </div>

      {/* Subtle grain texture */}
      <div aria-hidden="true" className="grain absolute inset-0 z-[1] pointer-events-none" />
    </section>
  );
}
