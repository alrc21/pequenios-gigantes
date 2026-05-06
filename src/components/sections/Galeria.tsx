import { Reveal } from "@/components/Reveal";
import { Picture } from "@/components/Picture";

type Tile = {
  name: string;
  alt: string;
  caption: string;
  span: string;
  aspect: string;
  sizes: string;
};

const tiles: Tile[] = [
  {
    name: "play-room",
    alt: "Aula de juego para niños de 0 a 3 años con materiales naturales",
    caption: "Aula de juego · 0-3",
    span: "col-span-2 md:col-span-2 md:row-span-2 lg:col-span-2 lg:row-span-2",
    aspect: "aspect-square",
    sizes: "(min-width: 1024px) 50vw, (min-width: 768px) 66vw, 100vw",
  },
  {
    name: "garden",
    alt: "Jardín y huerto del centro abierto al exterior",
    caption: "Jardín y huerto",
    span: "col-span-2 md:col-span-2 lg:col-span-2",
    aspect: "aspect-[16/9]",
    sizes: "(min-width: 1024px) 50vw, (min-width: 768px) 66vw, 100vw",
  },
  {
    name: "img-3",
    alt: "Rincón de lectura con cojines y biblioteca infantil",
    caption: "Rincón de lectura",
    span: "col-span-1",
    aspect: "aspect-[3/4]",
    sizes: "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw",
  },
  {
    name: "img-5",
    alt: "Aula de creatividad con materiales de arte y experimentación",
    caption: "Aula de creatividad",
    span: "col-span-1",
    aspect: "aspect-square",
    sizes: "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw",
  },
  {
    name: "img-6",
    alt: "Rincón de ciencias con materiales para experimentar y explorar",
    caption: "Rincón de ciencias",
    span: "col-span-1",
    aspect: "aspect-[4/5]",
    sizes: "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw",
  },
  {
    name: "img-7",
    alt: "Espacio de talleres con mesas amplias y luz natural",
    caption: "Talleres",
    span: "col-span-2 md:col-span-2 lg:col-span-2",
    aspect: "aspect-[16/9]",
    sizes: "(min-width: 1024px) 50vw, (min-width: 768px) 66vw, 100vw",
  },
  {
    name: "img-9",
    alt: "Aula del segundo ciclo, niños de 3 a 4 años",
    caption: "Aula 3-4",
    span: "col-span-1",
    aspect: "aspect-[3/4]",
    sizes: "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw",
  },
];

export function Galeria() {
  return (
    <section id="galeria" className="bg-cream-50 pt-16 pb-32 md:pt-20 md:pb-44">
      <div className="container-page">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow">Espacios</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ink mt-6 leading-[1.05] tracking-[-0.02em]">
              Lugares hechos a medida del{" "}
              <span className="italic">juego</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-ink-soft mt-8 text-base md:text-lg leading-relaxed max-w-xl">
              Cada rincón está diseñado para invitar al descubrimiento, al
              movimiento y al juego libre.
            </p>
          </Reveal>
        </div>

        {/* ── Editorial masonry ────────────────────────────────────── */}
        <div className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5 auto-rows-[minmax(180px,auto)]">
          {tiles.map((tile, idx) => (
            <Reveal key={tile.name} delay={idx * 0.07} className={tile.span}>
              <figure className="group relative rounded-soft overflow-hidden h-full">
                <Picture
                  name={tile.name}
                  alt={tile.alt}
                  aspect={tile.aspect}
                  sizes={tile.sizes}
                  className="rounded-soft"
                  imgClassName="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />
                {/* warm sage overlay on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-sage-300/15 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                {/* caption */}
                <figcaption
                  className="absolute bottom-0 left-0 right-0 p-4 md:p-5 text-cream-50 text-sm font-display translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                  style={{
                    backgroundImage:
                      "linear-gradient(to top, rgba(0,0,0,0.4), transparent)",
                  }}
                >
                  {tile.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Galeria;
