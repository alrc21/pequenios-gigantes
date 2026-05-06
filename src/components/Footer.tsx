import { school, nav } from "@/lib/content";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative bg-ink text-cream-100 overflow-hidden">
      <div className="container-page py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <Logo className="h-10 w-10 text-cream-100" />
              <div>
                <p className="font-display text-2xl tracking-tight text-cream-50">
                  {school.name}
                </p>
                <p className="text-xs tracking-[0.18em] uppercase text-cream-300/70 mt-1">
                  Escuela Infantil
                </p>
              </div>
            </div>
            <p className="font-display italic text-xl text-cream-200 mb-8 max-w-sm leading-snug">
              {school.tagline}
            </p>
            <p className="text-sm text-cream-300/80 max-w-sm leading-relaxed">
              Acompañamos a niños y niñas de 0 a 6 años desde el respeto, la
              curiosidad y la diversidad.
            </p>
          </div>

          {/* Nav */}
          <div className="md:col-span-3">
            <p className="eyebrow !text-cream-200/70 mb-5">Explora</p>
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-cream-200 hover:text-cream-50 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <p className="eyebrow !text-cream-200/70 mb-5">Visítanos</p>
            <address className="not-italic space-y-3 text-sm text-cream-200">
              <p>{school.address}</p>
              <p>{school.zone}</p>
              {school.phone && (
                <p>
                  <a href={`tel:${school.phone.replace(/\s/g, "")}`} className="hover:text-cream-50 transition-colors">
                    {school.phone}
                  </a>
                </p>
              )}
              <p>
                <a href={`mailto:${school.email}`} className="hover:text-cream-50 transition-colors">
                  {school.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-cream-300/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-xs text-cream-200/80">
            © {new Date().getFullYear()} {school.full}. Todos los derechos reservados.
          </p>
          <p className="text-xs text-cream-200/85">
            Diseñada y donada por{" "}
            <a
              href="https://aliastudio.cc"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display italic text-cream-50 underline-offset-4 hover:underline hover:text-cream-200 transition-colors"
            >
              Alia Studio
            </a>
          </p>
        </div>
      </div>

      {/* Decorative bottom glow */}
      <div
        aria-hidden
        className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[120%] h-64 rounded-[100%] opacity-20"
        style={{ background: "radial-gradient(closest-side, var(--color-sage-300), transparent)" }}
      />
    </footer>
  );
}
