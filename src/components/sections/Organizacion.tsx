import { Reveal } from "@/components/Reveal";
import * as content from "@/lib/content";

type NodeData = {
  id: string;
  title: string;
  body: string;
  color: string;
};

function getNode(nodes: readonly NodeData[], id: string): NodeData {
  const node = nodes.find((n) => n.id === id);
  if (!node) {
    return { id, title: id, body: "", color: "cream-200" };
  }
  return node;
}

function NodeCard({
  node,
  delay = 0,
}: {
  node: NodeData;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} y={16}>
      <div className="bg-white rounded-2xl shadow-soft p-5 max-w-[220px]">
        <div
          className="h-1.5 rounded-full mb-3"
          style={{ backgroundColor: `var(--color-${node.color})` }}
          aria-hidden
        />
        <h4 className="font-display text-sm md:text-base font-medium text-ink leading-snug">
          {node.title}
        </h4>
        <p className="text-xs text-ink-soft mt-1.5 leading-relaxed">
          {node.body}
        </p>
      </div>
    </Reveal>
  );
}

export function Organizacion() {
  const { organizacion } = content;
  const nodes = organizacion.nodes;

  const direccion = getNode(nodes, "direccion");
  const coordinacion = getNode(nodes, "coordinacion");
  const familias = getNode(nodes, "familias");
  const ciclo1 = getNode(nodes, "ciclo-1");
  const ciclo2 = getNode(nodes, "ciclo-2");
  const apoyo = getNode(nodes, "apoyo");
  const servicios = getNode(nodes, "servicios");

  // Mobile-ordered list (top to bottom hierarchy) with tier for indentation.
  // Tier 1 = top of hierarchy (Dirección).
  // Tier 2 = peers under Dirección (Coordinación, Familias).
  // Tier 3 = under Coordinación (ciclos, apoyo, servicios).
  const mobileOrder: { node: NodeData; tier: 1 | 2 | 3 }[] = [
    { node: direccion, tier: 1 },
    { node: coordinacion, tier: 2 },
    { node: familias, tier: 2 },
    { node: ciclo1, tier: 3 },
    { node: ciclo2, tier: 3 },
    { node: apoyo, tier: 3 },
    { node: servicios, tier: 3 },
  ];

  const tierPadding: Record<1 | 2 | 3, string> = {
    1: "pl-0",
    2: "pl-4",
    3: "pl-8",
  };

  return (
    <section id="organizacion" className="bg-cream-50 py-24 md:py-32">
      <div className="container-page">
        {/* Header */}
        <div className="max-w-3xl">
          <Reveal>
            <p className="eyebrow">Cómo nos organizamos</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ink mt-6 leading-[1.05] tracking-[-0.02em]">
              Una estructura al <span className="italic">servicio</span> del
              niño.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-ink-soft max-w-3xl mt-8 text-base md:text-lg leading-relaxed">
              {organizacion.intro}
            </p>
          </Reveal>
        </div>

        {/* Organigram — Desktop */}
        <div
          className="mt-20 hidden md:block"
          role="group"
          aria-label="Organigrama del centro: Dirección coordina con Coordinación Pedagógica y Familias. Coordinación Pedagógica supervisa Primer ciclo (0-3), Segundo ciclo (3-6), Personal de apoyo y Servicios del centro."
        >
          <div className="relative max-w-5xl mx-auto">
            {/* SVG connectors overlay */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 1000 640"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden
            >
              {/* Tier 1 (Dirección, ~y=60) → Tier 2 left (Coordinación ~y=220) */}
              <path
                d="M 500,80 C 500,150 280,150 280,220"
                stroke="rgb(94 71 49 / 0.3)"
                strokeWidth="1"
                fill="none"
              />
              {/* Tier 1 → Tier 2 right (Familias ~y=220) */}
              <path
                d="M 500,80 C 500,150 720,150 720,220"
                stroke="rgb(94 71 49 / 0.3)"
                strokeWidth="1"
                fill="none"
              />
              {/* Tier 2 left (Coordinación) → Tier 3 left (Ciclo 1) */}
              <path
                d="M 280,260 C 280,330 160,330 160,400"
                stroke="rgb(94 71 49 / 0.3)"
                strokeWidth="1"
                fill="none"
              />
              {/* Tier 2 left → Tier 3 right (Ciclo 2) */}
              <path
                d="M 280,260 C 280,330 400,330 400,400"
                stroke="rgb(94 71 49 / 0.3)"
                strokeWidth="1"
                fill="none"
              />
              {/* Tier 2 left (Coordinación) → Tier 4 left (Apoyo) */}
              <path
                d="M 280,260 C 280,420 600,420 600,560"
                stroke="rgb(94 71 49 / 0.3)"
                strokeWidth="1"
                fill="none"
                strokeDasharray="3 4"
              />
              {/* Tier 2 left → Tier 4 right (Servicios) */}
              <path
                d="M 280,260 C 280,420 840,420 840,560"
                stroke="rgb(94 71 49 / 0.3)"
                strokeWidth="1"
                fill="none"
                strokeDasharray="3 4"
              />
            </svg>

            {/* Tier 1 — Dirección */}
            <div className="relative z-10 flex justify-center">
              <div className="w-[220px]">
                <NodeCard node={direccion} />
              </div>
            </div>

            {/* Tier 2 — Coordinación + Familias */}
            <div className="relative z-10 grid grid-cols-2 gap-12 lg:gap-24 mt-16">
              <div className="flex justify-center">
                <NodeCard node={coordinacion} delay={0.1} />
              </div>
              <div className="flex justify-center">
                <NodeCard node={familias} delay={0.15} />
              </div>
            </div>

            {/* Tier 3 — Ciclo 1 + Ciclo 2 (under Coordinación, left half) */}
            <div className="relative z-10 grid grid-cols-2 mt-16">
              <div className="grid grid-cols-2 gap-6">
                <div className="flex justify-center">
                  <NodeCard node={ciclo1} delay={0.2} />
                </div>
                <div className="flex justify-center">
                  <NodeCard node={ciclo2} delay={0.25} />
                </div>
              </div>
              {/* Empty right column to preserve alignment */}
              <div />
            </div>

            {/* Tier 4 — Apoyo + Servicios (under Coordinación umbrella, full width) */}
            <div className="relative z-10 grid grid-cols-2 gap-12 lg:gap-24 mt-16">
              <div className="flex justify-end">
                <NodeCard node={apoyo} delay={0.3} />
              </div>
              <div className="flex justify-start">
                <NodeCard node={servicios} delay={0.35} />
              </div>
            </div>
          </div>
        </div>

        {/* Organigram — Mobile (vertical stack) */}
        <div
          className="mt-16 md:hidden relative pl-6"
          role="group"
          aria-label="Organigrama del centro en vista vertical."
        >
          <div
            className="absolute left-2 top-3 bottom-3 border-l-2 border-walnut/15"
            aria-hidden
          />
          <ul className="space-y-6">
            {mobileOrder.map(({ node, tier }, idx) => (
              <li
                key={node.id}
                className={`relative ${tierPadding[tier]}`}
              >
                <span
                  className="absolute -left-4 top-6 h-px w-3 bg-walnut/30"
                  aria-hidden
                />
                <NodeCard node={node} delay={idx * 0.06} />
              </li>
            ))}
          </ul>
        </div>

        {/* Caption */}
        <Reveal delay={0.2}>
          <p className="font-display italic text-walnut text-base text-center max-w-2xl mx-auto mt-20 leading-relaxed">
            Una organización clara que facilita la coordinación, el trabajo
            conjunto y la atención individualizada de cada niño.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default Organizacion;
