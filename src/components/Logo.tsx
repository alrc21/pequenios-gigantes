export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Pequeño + Gigante: dos círculos concéntricos con un brote/sol */}
      <circle cx="20" cy="20" r="18.5" stroke="currentColor" strokeWidth="1" opacity="0.25" />
      <circle cx="20" cy="22" r="9" fill="var(--color-sage-200)" />
      <circle cx="20" cy="16" r="5" fill="var(--color-peach)" />
      <path
        d="M20 8.5 V 5 M14.5 10 L 12 7.5 M25.5 10 L 28 7.5 M11 16 H 8.5 M29 16 H 31.5"
        stroke="var(--color-walnut)"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}
