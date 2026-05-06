import { Reveal } from "@/components/Reveal";
import { Picture } from "@/components/Picture";
import * as content from "@/lib/content";

// ── Hand-crafted SVG icons (1.25 stroke, walnut) ────────────────────────
function PaletteIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="text-walnut"
    >
      <path d="M14 3.5c-5.8 0-10.5 4.3-10.5 9.7 0 4 3.1 7.3 6.9 7.3 1.4 0 2.3-.8 2.3-2 0-.7-.3-1.1-.3-1.7 0-1.1.9-1.9 2.1-1.9h2.4c3.7 0 6.6-2.7 6.6-6 0-3-2.7-5.4-9.5-5.4Z" />
      <circle cx="8.4" cy="11.5" r="1.1" />
      <circle cx="11.6" cy="7.7" r="1.1" />
      <circle cx="16.4" cy="7.4" r="1.1" />
      <circle cx="19.8" cy="11" r="1.1" />
    </svg>
  );
}

function MusicNoteIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="text-walnut"
    >
      <path d="M11 19.5V6.5l11-2.5v12" />
      <ellipse cx="8.5" cy="19.5" rx="2.5" ry="2" />
      <ellipse cx="19.5" cy="16.5" rx="2.5" ry="2" />
      <path d="M11 9.5l11-2.5" />
    </svg>
  );
}

function PlateIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="text-walnut"
    >
      <circle cx="14" cy="14" r="9.5" />
      <circle cx="14" cy="14" r="6" />
      <path d="M6.5 4.5v6c0 1.1.9 2 2 2" />
      <path d="M21.5 4.5l-1 7c-.1.7-.7 1.2-1.4 1.2" />
    </svg>
  );
}

export function QueOfrecemos() {
  const { metodologia, bilinguismo, actividades, familyWorkshops } = content;

  const cards = [
    {
      icon: <PaletteIcon />,
      eyebrow: "Arte · cultura · vida",
      title: "Actividades complementarias",
      items: actividades.complementarias,
      bg: "rgb(244 201 176 / 0.35)",
    },
    {
      icon: <MusicNoteIcon />,
      eyebrow: "Movimiento · expresión",
      title: "Talleres extraescolares",
      items: actividades.extraescolares,
      bg: "rgb(240 221 168 / 0.4)",
    },
    {
      icon: <PlateIcon />,
      eyebrow: "Cuidado · día a día",
      title: "Servicios incluidos",
      items: actividades.servicios,
      bg: "rgb(200 221 208 / 0.55)",
    },
  ];

  return (
    <section id="vida" className="bg-cream-50 py-32 md:py-40">
      <div className="container-page">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="max-w-3xl">
          <Reveal>
            <p className="eyebrow">Qué ofrecemos · 04</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ink mt-6 leading-[1.05] tracking-[-0.02em]">
              El día a día, pensado al{" "}
              <span className="italic">detalle</span>.
            </h2>
          </Reveal>
        </div>

        {/* ── (A) METODOLOGÍA ──────────────────────────────────────── */}
        <div className="mt-24 md:mt-32 grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <Reveal>
              <p className="eyebrow">Metodología</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-ink mt-6 leading-[1.08] tracking-[-0.02em]">
                El niño,{" "}
                <span className="italic">protagonista</span> activo.
              </h3>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-ink-soft mt-8 text-base md:text-lg leading-relaxed max-w-prose">
                {metodologia.intro}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-0">
              {metodologia.pilares.map((pilar, idx) => (
                <li
                  key={pilar}
                  className="group flex items-start gap-4 border-b border-ink/10 py-4"
                >
                  <span className="font-display text-xs text-walnut/50 w-8 pt-1.5 transition-colors duration-300 group-hover:text-walnut">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm text-ink leading-relaxed transition-transform duration-300 group-hover:translate-x-1">
                    {pilar}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* ── (B) BILINGÜISMO ──────────────────────────────────────── */}
        <div className="mt-24 md:mt-32 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Reveal>
            <div className="relative">
              <Picture
                name="classroom"
                alt="Aula bilingüe de Pequeños Gigantes con materiales de juego e inglés natural"
                aspect="aspect-[3/4]"
                className="rounded-soft"
                sizes="(min-width: 1024px) 40vw, (min-width: 768px) 45vw, 90vw"
                imgClassName="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-[1.02]"
              />
              <span className="absolute -bottom-4 left-4 md:left-8 bg-cream-50 px-5 py-2.5 rounded-full shadow-soft text-sm font-display italic text-ink">
                we play, we learn, we grow.
              </span>
            </div>
          </Reveal>

          <div>
            <Reveal delay={0.05}>
              <span className="inline-flex bg-sage-200 text-ink px-3 py-1 rounded-full text-xs font-medium tracking-wide">
                EN ⇄ ES
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow mt-5">Bilingüismo natural</p>
            </Reveal>
            <Reveal delay={0.15}>
              <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-ink mt-6 leading-[1.08] tracking-[-0.02em]">
                Bilingüismo, no{" "}
                <span className="italic">asignatura</span>.
              </h3>
            </Reveal>
            <div className="mt-8 space-y-5 max-w-prose">
              {bilinguismo.body.map((paragraph, idx) => (
                <Reveal key={idx} delay={0.2 + idx * 0.05}>
                  <p className="text-ink-soft text-base md:text-lg leading-relaxed">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* ── (C) ACTIVIDADES + EXTRAESCOLARES + SERVICIOS ────────── */}
        <div className="mt-24 md:mt-32">
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {cards.map((card, idx) => (
              <Reveal key={card.title} delay={idx * 0.08}>
                <article
                  className="rounded-soft p-8 md:p-10 h-full transition-transform duration-300 hover:-translate-y-0.5"
                  style={{ background: card.bg }}
                >
                  <div className="mb-6">{card.icon}</div>
                  <p className="eyebrow">{card.eyebrow}</p>
                  <h4 className="font-display text-2xl md:text-[1.65rem] text-ink mt-3 leading-snug tracking-[-0.01em]">
                    {card.title}
                  </h4>
                  <ul className="mt-6 space-y-0">
                    {card.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 py-1.5 text-sm text-ink-soft leading-relaxed"
                      >
                        <span
                          className="text-walnut/60 select-none flex-shrink-0"
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* ── (D) FAMILY WORKSHOPS ─────────────────────────────────── */}
        <div className="mt-32">
          <Reveal>
            <div className="bg-lavender rounded-soft p-8 md:p-16">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="overflow-hidden rounded-soft">
                  <Picture
                    name="garden"
                    alt="Jardín y huerto donde familias comparten talleres con sus hijos"
                    aspect="aspect-[4/3]"
                    className="rounded-soft transition-transform duration-700 rotate-[-1deg] hover:rotate-0"
                    sizes="(min-width: 768px) 45vw, 90vw"
                    imgClassName="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <p className="eyebrow text-walnut">
                    Family Workshops · Acompañamiento a familias
                  </p>
                  <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-ink mt-6 leading-[1.08] tracking-[-0.02em]">
                    <span className="italic">Family</span> Workshops
                  </h3>
                  <div className="mt-8 space-y-5 max-w-prose">
                    {familyWorkshops.body.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-ink-soft text-base md:text-lg leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <div className="mt-10">
                    <a
                      href="#contacto"
                      className="group inline-flex items-center gap-2 text-ink underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-walnut/40 focus-visible:ring-offset-2 rounded-sm"
                    >
                      <span>Solicitar información</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default QueOfrecemos;
