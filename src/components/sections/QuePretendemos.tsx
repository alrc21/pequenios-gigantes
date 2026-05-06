import { Reveal } from "@/components/Reveal";
import * as content from "@/lib/content";

export function QuePretendemos() {
  const { objetivos } = content;

  return (
    <section
      id="pedagogia"
      className="bg-[var(--color-sage-50,#eef1ea)] py-32 md:py-44"
    >
      <div className="container-page">
        {/* Header */}
        <div className="max-w-3xl">
          <Reveal>
            <p className="eyebrow">Qué pretendemos</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ink mt-6 leading-[1.05] tracking-[-0.02em]">
              <span className="italic">Nueve</span> compromisos
              <br className="hidden md:block" /> con la infancia.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-ink-soft max-w-2xl mt-8 text-base md:text-lg leading-relaxed">
              Los objetivos del centro nacen de la importancia de la etapa
              infantil en el desarrollo global del niño — una fase clave para su
              crecimiento personal, emocional y social.
            </p>
          </Reveal>
        </div>

        {/* Grid of objetivos */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {objetivos.map((obj, idx) => {
            const delay = (idx % 3) * 0.08 + Math.floor(idx / 3) * 0.15;
            return (
              <Reveal key={obj.n} delay={delay} y={24}>
                <div className="group">
                  <div
                    className="font-display text-5xl md:text-6xl text-sage-300 transition-colors duration-500 group-hover:text-sage-500"
                    style={{ letterSpacing: "-0.04em" }}
                  >
                    {obj.n}
                  </div>
                  <div className="h-px w-12 bg-walnut/30 my-4" aria-hidden />
                  <h3 className="font-display text-xl text-ink leading-snug">
                    {obj.title}
                  </h3>
                  <p className="text-sm text-ink-soft leading-relaxed mt-2">
                    {obj.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Closing italic line */}
        <Reveal delay={0.2}>
          <div className="mt-24 flex items-center justify-center gap-8 md:gap-12">
            <span
              className="divider-soft hidden sm:block max-w-[8rem] flex-1"
              aria-hidden
            />
            <p className="font-display italic text-walnut text-lg md:text-xl text-center leading-snug">
              Cada niño es único. Por eso, cada acompañamiento también lo es.
            </p>
            <span
              className="divider-soft hidden sm:block max-w-[8rem] flex-1"
              aria-hidden
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default QuePretendemos;
