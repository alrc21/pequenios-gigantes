import { Reveal } from "@/components/Reveal";
import * as content from "@/lib/content";

// ── Hand-crafted SVG icons ─────────────────────────────────────────────
type IconProps = { className?: string };

function PinIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 21s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12Z" />
      <circle cx="12" cy="9" r="2.4" />
    </svg>
  );
}

function LeafIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14Z" />
      <path d="M5 19c2.5-3.2 5.5-5.6 9-7.4" />
    </svg>
  );
}

function ArrowsIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 9h12" />
      <path d="M13 6l3 3-3 3" />
      <path d="M20 15H8" />
      <path d="M11 18l-3-3 3-3" />
    </svg>
  );
}

function HomeIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 11l8-7 8 7" />
      <path d="M6 10v9.5h12V10" />
      <path d="M10 19.5v-5h4v5" />
    </svg>
  );
}

const highlightIcons = [PinIcon, LeafIcon, ArrowsIcon, HomeIcon];

// ── Hand-drawn neighborhood sketch (artisanal, not a real map) ─────────
function NeighborhoodSketch() {
  return (
    <div className="relative bg-cream-50 rounded-soft p-6 shadow-soft">
      <svg
        viewBox="0 0 400 500"
        className="w-full h-auto block"
        role="img"
        aria-label="Ilustración del barrio de Quatre Carreres con el Jardín del Turia y la ubicación de Pequeños Gigantes"
      >
        {/* Subtle grain background tone */}
        <rect
          x="0"
          y="0"
          width="400"
          height="500"
          fill="var(--color-cream-100)"
          opacity="0.35"
          rx="14"
        />

        {/* Jardín del Turia — curved sage band, hand-drawn feel */}
        <path
          d="M -10 90 C 80 70, 150 160, 220 145 S 360 110, 420 165 L 420 215 C 360 170, 270 215, 200 205 S 80 130, -10 150 Z"
          fill="var(--color-sage-200)"
          opacity="0.85"
        />
        <path
          d="M -10 90 C 80 70, 150 160, 220 145 S 360 110, 420 165"
          fill="none"
          stroke="var(--color-sage-400)"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.4"
        />
        {/* River label */}
        <text
          x="62"
          y="118"
          fontFamily="var(--font-display)"
          fontStyle="italic"
          fontSize="13"
          fill="var(--color-walnut)"
          opacity="0.75"
        >
          Jardín del Turia
        </text>

        {/* Small leaf sprigs along the river */}
        <g
          stroke="var(--color-sage-500)"
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        >
          <path d="M 95 165 q 4 -6 9 -4" />
          <path d="M 175 175 q 5 -5 10 -3" />
          <path d="M 270 158 q 4 -6 10 -4" />
          <path d="M 340 175 q 5 -5 10 -3" />
        </g>

        {/* Building blocks — abstract, varied, slightly imperfect */}
        {/* Block 1 — top right corner */}
        <rect
          x="305"
          y="38"
          width="62"
          height="44"
          rx="6"
          fill="var(--color-cream-200)"
          transform="rotate(-2 336 60)"
        />
        {/* Block 2 — peach, mid-left below river */}
        <rect
          x="38"
          y="248"
          width="78"
          height="58"
          rx="6"
          fill="var(--color-peach)"
          transform="rotate(1.5 77 277)"
        />
        {/* Block 3 — butter, center-right */}
        <rect
          x="240"
          y="270"
          width="92"
          height="46"
          rx="6"
          fill="var(--color-butter)"
          transform="rotate(-1 286 293)"
        />
        {/* Block 4 — small cream */}
        <rect
          x="135"
          y="295"
          width="48"
          height="38"
          rx="6"
          fill="var(--color-cream-200)"
          transform="rotate(2 159 314)"
        />
        {/* Block 5 — large peach lower-left */}
        <rect
          x="55"
          y="380"
          width="110"
          height="58"
          rx="6"
          fill="var(--color-peach)"
          opacity="0.8"
          transform="rotate(-1.5 110 409)"
        />
        {/* Block 6 — butter lower-right */}
        <rect
          x="248"
          y="395"
          width="80"
          height="50"
          rx="6"
          fill="var(--color-butter)"
          opacity="0.85"
          transform="rotate(2 288 420)"
        />
        {/* Block 7 — tiny cream accent */}
        <rect
          x="195"
          y="415"
          width="36"
          height="30"
          rx="5"
          fill="var(--color-cream-300)"
          transform="rotate(-3 213 430)"
        />

        {/* Dotted winding street */}
        <path
          d="M 30 470 Q 110 430 175 380 T 290 320 T 360 240"
          fill="none"
          stroke="var(--color-walnut)"
          strokeOpacity="0.4"
          strokeWidth="1.25"
          strokeDasharray="2 4"
          strokeLinecap="round"
        />

        {/* Connector line to pin */}
        <path
          d="M 220 230 L 200 285"
          stroke="var(--color-ink)"
          strokeOpacity="0.5"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* School pin */}
        <g>
          <circle cx="200" cy="285" r="11" fill="var(--color-ink)" />
          <circle cx="200" cy="285" r="11" fill="none" stroke="var(--color-cream-50)" strokeWidth="2" />
          {/* Tiny star inside */}
          <path
            d="M 200 280 L 201.5 283.5 L 205 284 L 202.4 286.3 L 203 290 L 200 288 L 197 290 L 197.6 286.3 L 195 284 L 198.5 283.5 Z"
            fill="var(--color-cream-50)"
          />
        </g>

        {/* Callout label */}
        <g transform="translate(225, 222)">
          <rect
            x="-4"
            y="-12"
            width="148"
            height="20"
            rx="10"
            fill="var(--color-cream-50)"
            stroke="var(--color-ink)"
            strokeOpacity="0.15"
            strokeWidth="1"
          />
          <text
            x="68"
            y="2"
            textAnchor="middle"
            fontFamily="var(--font-display)"
            fontSize="12"
            fill="var(--color-ink)"
          >
            Pequeños Gigantes
          </text>
        </g>

        {/* Tiny compass mark — top-left corner */}
        <g
          transform="translate(28, 30)"
          stroke="var(--color-walnut)"
          strokeOpacity="0.5"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        >
          <circle cx="0" cy="0" r="9" />
          <path d="M 0 -9 L 0 9 M -9 0 L 9 0" />
          <text
            x="0"
            y="-12"
            textAnchor="middle"
            fontFamily="var(--font-sans)"
            fontSize="7"
            fill="var(--color-walnut)"
            stroke="none"
            opacity="0.7"
          >
            N
          </text>
        </g>

        {/* "Ciutat de les Arts" tiny annotation */}
        <text
          x="320"
          y="370"
          fontFamily="var(--font-display)"
          fontStyle="italic"
          fontSize="10"
          fill="var(--color-walnut)"
          opacity="0.6"
          textAnchor="middle"
        >
          Ciutat de les Arts
        </text>
      </svg>
    </div>
  );
}

export function Ubicacion() {
  const { ubicacion, cierre, school } = content;

  // Strip spaces from phone for tel: href
  const phoneHref = `tel:+34${school.phone.replace(/\s+/g, "")}`;
  const emailHref = `mailto:${school.email}`;

  return (
    <section id="contacto" className="bg-sage-100 py-32 md:py-40">
      <div className="container-page">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="max-w-3xl">
          <Reveal>
            <p className="eyebrow">Dónde estamos · 06</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ink mt-6 leading-[1.05] tracking-[-0.02em]">
              <span className="italic">Valencia</span>, junto al Jardín del Turia.
            </h2>
          </Reveal>
        </div>

        {/* ── Two-column layout ────────────────────────────────────── */}
        <div className="mt-16 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT — content */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-ink-soft text-base md:text-lg leading-relaxed max-w-prose">
                {ubicacion.intro}
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <ul className="mt-10">
                {ubicacion.highlights.map((item, idx) => {
                  const Icon = highlightIcons[idx] ?? PinIcon;
                  const isLast = idx === ubicacion.highlights.length - 1;
                  return (
                    <li
                      key={item}
                      className={`flex gap-4 items-start py-3 ${
                        isLast ? "" : "border-b border-ink/10"
                      }`}
                    >
                      <span className="flex-shrink-0 mt-0.5 text-walnut">
                        <Icon />
                      </span>
                      <span className="text-ink leading-relaxed">{item}</span>
                    </li>
                  );
                })}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="font-display italic text-walnut text-base mt-10 leading-relaxed max-w-prose">
                {ubicacion.contexto}
              </p>
            </Reveal>

            {/* Contact block */}
            <Reveal delay={0.15}>
              <div className="mt-12 space-y-6">
                <div>
                  <p className="eyebrow">Dirección</p>
                  <p className="text-base text-ink mt-2">{school.address}</p>
                </div>
                <div>
                  <p className="eyebrow">Teléfono</p>
                  <a
                    href={phoneHref}
                    className="text-base text-ink mt-2 inline-block hover:text-walnut transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-walnut/40 focus-visible:ring-offset-2 rounded-sm"
                  >
                    {school.phone}
                  </a>
                </div>
                <div>
                  <p className="eyebrow">Correo</p>
                  <a
                    href={emailHref}
                    className="text-base text-ink mt-2 inline-block hover:text-walnut transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-walnut/40 focus-visible:ring-offset-2 rounded-sm"
                  >
                    {school.email}
                  </a>
                </div>
              </div>
            </Reveal>

            {/* CTAs */}
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center gap-y-4">
                <a
                  href={emailHref}
                  className="bg-ink text-cream-50 rounded-full px-7 py-4 text-sm hover:bg-walnut transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-walnut/40 focus-visible:ring-offset-2"
                >
                  Reserva una visita
                </a>
                <a
                  href="#"
                  className="text-ink underline underline-offset-4 hover:no-underline ml-6 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-walnut/40 focus-visible:ring-offset-2 rounded-sm"
                >
                  Descargar dossier
                </a>
              </div>
            </Reveal>
          </div>

          {/* RIGHT — sketch map */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <NeighborhoodSketch />
              <p className="mt-4 text-xs text-ink-mute italic text-center">
                Avenida de Francia, 46 · Quatre Carreres
              </p>
            </Reveal>
          </div>
        </div>

        {/* ── CIERRE band ──────────────────────────────────────────── */}
        <div className="mt-32 md:mt-40 max-w-3xl mx-auto text-center">
          <div className="divider-soft max-w-xs mx-auto" aria-hidden="true" />

          <Reveal delay={0.05}>
            <h2 className="font-display text-3xl md:text-5xl text-ink mt-12 leading-[1.1] tracking-[-0.02em]">
              Una infancia respetada,{" "}
              <span className="italic">escuchada</span> y acompañada.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-ink-soft text-base md:text-lg leading-relaxed mt-8">
              {cierre.body[1]}
            </p>
          </Reveal>

          <div className="divider-soft max-w-xs mx-auto mt-12" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

export default Ubicacion;
