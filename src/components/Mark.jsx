// Small version of the Luna sun-and-moon logo, drawn in code so it stays sharp.
export default function Mark({ className = "h-11 w-11" }) {
  const rays = Array.from({ length: 24 }, (_, i) => {
    const a = (i * 15 * Math.PI) / 180;
    return (
      <line key={i} x1={50 + 22 * Math.cos(a)} y1={50 + 22 * Math.sin(a)} x2={50 + 40 * Math.cos(a)} y2={50 + 40 * Math.sin(a)} />
    );
  });
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="50" className="fill-bronze" />
      <g className="stroke-cream" strokeWidth="1.4" strokeLinecap="round">{rays}</g>
      <path d="M56 34a17 17 0 1 0 0 32a13 13 0 0 1 0-32z" fill="none" className="stroke-cream" strokeWidth="1.8" />
    </svg>
  );
}
