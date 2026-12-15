export const Container = ({ className = "", children }) => (
  <div className={`mx-auto max-w-6xl px-5 ${className}`}>{children}</div>
);

export function Heading({ eyebrow, title, intro }) {
  return (
    <div className="mb-2">
      {eyebrow && <div className="mb-2 text-sm font-medium tracking-[0.18em] text-bronze-dark uppercase">{eyebrow}</div>}
      <h2 className="mb-3 text-4xl md:text-5xl">{title}</h2>
      {intro && <p className="max-w-2xl text-lg text-muted">{intro}</p>}
    </div>
  );
}

export const Note = ({ children }) => (
  <div className="mt-8 rounded-xl border-l-4 border-bronze bg-sand px-5 py-4 text-[15px] text-muted">{children}</div>
);
