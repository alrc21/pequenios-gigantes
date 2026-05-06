import { Reveal } from "@/components/Reveal";
import * as content from "@/lib/content";

// ─────────────────────────────────────────────────────────────────────
// Hand-crafted editorial line-art icons (1.25 stroke, currentColor)
// ─────────────────────────────────────────────────────────────────────

type IconProps = { className?: string };

const sw = 1.25;

function IconHeart({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 20.5s-7.5-4.6-9.2-9.2A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 9.2 4.9C19.5 15.9 12 20.5 12 20.5Z" />
    </svg>
  );
}

function IconSparkle({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />
      <path d="M12 9c0 1.7 1.3 3 3 3-1.7 0-3 1.3-3 3 0-1.7-1.3-3-3-3 1.7 0 3-1.3 3-3Z" />
    </svg>
  );
}

function IconFingerprint({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12a7 7 0 0 1 14 0c0 3-1 5-1 5" />
      <path d="M8 12a4 4 0 0 1 8 0c0 4-1 6-1 6" />
      <path d="M11 12a1 1 0 0 1 2 0c0 5-1 8-1 8" />
      <path d="M5 16c.6-.8 1-2 1-4" />
    </svg>
  );
}

function IconLeaf({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14Z" />
      <path d="M5 19c4-4 8-7 14-14" />
    </svg>
  );
}

function IconPalette({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 21a9 9 0 1 1 9-9c0 2-1.5 3-3.5 3H16a2 2 0 0 0-1.5 3.4c.4.5.6 1 .6 1.6 0 .6-.5 1-1.1 1Z" />
      <circle cx="7.5" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="10.5" cy="7.5" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="15" cy="8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconHands({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="2.4" />
      <path d="M3 18c1.5-2.5 4-4 6-4M21 18c-1.5-2.5-4-4-6-4" />
      <path d="M6 18c2-1 4-1 6-1s4 0 6 1" />
    </svg>
  );
}

function IconMagnifier({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="m15 15 5 5" />
      <path d="M9 10.5h3M10.5 9v3" />
    </svg>
  );
}

function IconPeople({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="8" cy="9" r="2.2" />
      <circle cx="16" cy="9" r="2.2" />
      <path d="M3 19c.8-2.5 2.7-4 5-4s4.2 1.5 5 4" />
      <path d="M11 19c.8-2.5 2.7-4 5-4s4.2 1.5 5 4" />
    </svg>
  );
}

// Hand-drawn underline mark for "feature" valores
function UnderlineMark({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 120 10"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 6 C 22 2, 50 8, 78 4 S 110 7, 118 4" />
    </svg>
  );
}

const icons = [
  IconHeart,
  IconSparkle,
  IconFingerprint,
  IconLeaf,
  IconPalette,
  IconHands,
  IconMagnifier,
  IconPeople,
];

const valoreColors = [
  "bg-peach",
  "bg-butter",
  "bg-mint",
  "bg-blush",
  "bg-sky",
  "bg-lavender",
  "bg-sage-200",
  "bg-cream-300",
];

const aulaColors = [
  "bg-peach",
  "bg-butter",
  "bg-mint",
  "bg-blush",
  "bg-sky",
  "bg-lavender",
];

// Asymmetric editorial layout for the 8 valores.
// Indices 0 and 4 are "feature" valores (philosophical anchors): larger
// type, no pastel circle, hand-drawn underline. The remaining six keep
// the smaller pastel-circle treatment. Mobile collapses to single column.
type ValorLayout = {
  variant: "feature" | "small";
  // grid column span at md+ (12-col grid)
  colSpan: string;
};

const valorLayout: ValorLayout[] = [
  { variant: "feature", colSpan: "md:col-span-7" }, // 0 — Amor por el aprendizaje
  { variant: "small", colSpan: "md:col-span-5" }, // 1 — Juego como lenguaje
  { variant: "small", colSpan: "md:col-span-4" }, // 2 — Respeto a la individualidad
  { variant: "small", colSpan: "md:col-span-4" }, // 3 — Conexión con la naturaleza
  { variant: "feature", colSpan: "md:col-span-4" }, // 4 placeholder — replaced below
  { variant: "small", colSpan: "md:col-span-5" }, // 5 — Afecto y vínculo seguro
  { variant: "small", colSpan: "md:col-span-6" }, // 6 — Exploración activa
  { variant: "small", colSpan: "md:col-span-6" }, // 7 — Comunidad y cooperación
];
// Index 4 (Creatividad) is the second feature, placed on its own row.
valorLayout[4] = { variant: "feature", colSpan: "md:col-span-7 md:col-start-1" };
// Adjust 5 (Afecto) to sit beside feature 4.
valorLayout[5] = { variant: "small", colSpan: "md:col-span-5" };

export default function QuienesSomos() {
  const { mision, vision, valores, tipoCentro } = content;

  return (
    <section
      id="quienes-somos"
      className="bg-cream-50 py-24 md:py-32 relative"
    >
      <div className="container-page">
        {/* Section header */}
        <div className="max-w-3xl">
          <Reveal as="p" className="eyebrow text-ink-mute">
            Quiénes somos
          </Reveal>
          <Reveal delay={0.1}>
            <h2
              className="mt-6 font-display font-light tracking-[-0.02em] text-ink leading-[1.05]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
            >
              Una infancia <span className="italic">respetada</span>, escuchada
              y acompañada.
            </h2>
          </Reveal>
        </div>

        {/* (A) MISIÓN + VISIÓN — asymmetric editorial pairing */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          <Reveal as="article">
            <div className="flex items-baseline gap-3">
              <span
                aria-hidden="true"
                className="font-display italic text-sage-400 text-3xl leading-none"
              >
                i.
              </span>
              <span className="inline-flex items-center rounded-full bg-sage-100 px-3 py-1 text-[11px] tracking-[0.18em] uppercase text-sage-500 font-medium">
                {mision.title}
              </span>
            </div>
            <h3 className="mt-5 font-display font-light text-2xl md:text-3xl text-ink leading-[1.15] tracking-[-0.01em]">
              Acompañar los primeros aprendizajes desde el{" "}
              <span className="italic">respeto</span>.
            </h3>
            <div className="mt-6 space-y-4 max-w-prose">
              {mision.body.map((p, i) => (
                <p
                  key={i}
                  className="text-ink-soft leading-relaxed text-[15px] md:text-base"
                >
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} as="article" className="md:mt-12">
            <div className="flex items-baseline gap-3">
              <span
                aria-hidden="true"
                className="font-display italic text-walnut/60 text-3xl leading-none"
              >
                ii.
              </span>
              <span className="inline-flex items-center rounded-full bg-peach/40 px-3 py-1 text-[11px] tracking-[0.18em] uppercase text-walnut font-medium">
                {vision.title}
              </span>
            </div>
            <h3 className="mt-5 font-display font-light text-2xl md:text-3xl text-ink leading-[1.15] tracking-[-0.01em]">
              Un referente cercano de educación{" "}
              <span className="italic">consciente</span>.
            </h3>
            <div className="mt-6 space-y-4 max-w-prose">
              {vision.body.map((p, i) => (
                <p
                  key={i}
                  className="text-ink-soft leading-relaxed text-[15px] md:text-base"
                >
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>

        {/* (B) VALORES — asymmetric editorial grid */}
        <div className="mt-32">
          <div className="max-w-xl">
            <Reveal as="p" className="eyebrow text-ink-mute">
              Lo que nos guía
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className="mt-5 font-display font-light text-2xl md:text-3xl text-ink leading-[1.15] tracking-[-0.01em]">
                Valores que <span className="italic">orientan</span> el día a
                día.
              </h3>
            </Reveal>
          </div>

          <ul className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12 md:gap-y-16">
            {valores.map((v, idx) => {
              const Icon = icons[idx % icons.length];
              const layout = valorLayout[idx];
              const isFeature = layout.variant === "feature";

              return (
                <Reveal
                  as="li"
                  key={v.title}
                  delay={idx * 0.04}
                  className={layout.colSpan}
                >
                  {isFeature ? (
                    <article className="group transition-all duration-300 ease-out hover:-translate-y-0.5">
                      <div className="flex items-center gap-4 text-walnut">
                        <Icon className="h-8 w-8 shrink-0" />
                        <h4 className="font-display font-light text-2xl md:text-[1.75rem] text-ink tracking-[-0.01em] leading-tight">
                          {v.title}
                        </h4>
                      </div>
                      <UnderlineMark className="mt-2 h-2 w-32 text-sage-300 transition-colors duration-300 group-hover:text-sage-400" />
                      <p className="mt-4 text-[15px] md:text-base text-ink-soft leading-relaxed max-w-[42ch]">
                        {v.body}
                      </p>
                    </article>
                  ) : (
                    <article className="group transition-all duration-300 ease-out hover:-translate-y-0.5">
                      <div
                        className={`h-12 w-12 rounded-full text-walnut ${valoreColors[idx % valoreColors.length]} flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-105`}
                      >
                        <Icon className="h-[22px] w-[22px]" />
                      </div>
                      <h4 className="mt-5 font-display font-normal text-base md:text-lg text-ink tracking-[-0.005em] leading-snug">
                        {v.title}
                      </h4>
                      <p className="mt-2 text-sm text-ink-mute leading-relaxed max-w-[28ch]">
                        {v.body}
                      </p>
                    </article>
                  )}
                </Reveal>
              );
            })}
          </ul>
        </div>

        {/* (C) TIPO DE CENTRO */}
        <Reveal delay={0.05} className="mt-32">
          <div className="bg-cream-100 rounded-soft p-10 md:p-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Left */}
              <div>
                <p className="eyebrow text-ink-mute">El centro</p>
                <h3 className="mt-5 font-display font-light text-2xl md:text-3xl text-ink leading-[1.15] tracking-[-0.01em]">
                  Un centro privado, dos{" "}
                  <span className="italic">ciclos</span> completos.
                </h3>
                <p className="mt-6 text-ink-soft leading-relaxed text-[15px] md:text-base max-w-prose">
                  {tipoCentro.body}
                </p>
              </div>

              {/* Right — 2x3 aulas grid */}
              <div>
                <ul className="grid grid-cols-2 grid-rows-3 gap-3 sm:gap-4">
                  {tipoCentro.aulas.map((aula, i) => (
                    <li key={aula}>
                      <div className="group flex items-center gap-3 rounded-full bg-cream-50 border border-sage-200/40 px-5 py-3 font-display text-sm text-ink transition-all duration-300 ease-out hover:scale-[1.03] hover:border-sage-300">
                        <span
                          aria-hidden="true"
                          className={`inline-block h-2 w-2 rounded-full ${aulaColors[i % aulaColors.length]}`}
                        />
                        <span className="tracking-[-0.005em]">{aula}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <div className="divider-soft" />
                  <p className="mt-4 text-xs text-ink-mute tracking-wide">
                    6 aulas · primer y segundo ciclo · 0–6 años
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
