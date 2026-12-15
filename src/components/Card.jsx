import Reveal from "./Reveal.jsx";

// A simple card. Pass `media` (a <Media/>) to show a picture on top.
export default function Card({ title, text, tag, media, icon, children }) {
  return (
    <Reveal className={`overflow-hidden rounded-3xl border border-line bg-card transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-bronze/15 ${media ? "" : "p-7"}`}>
      {media && <div className="aspect-[4/3]">{media}</div>}
      <div className={media ? "p-6" : ""}>
        {icon && <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-sand text-2xl">{icon}</div>}
        {tag && <span className="mb-1 block text-sm font-medium text-bronze-dark">{tag}</span>}
        <h3 className="mb-1 text-2xl">{title}</h3>
        {text && <p className="text-muted">{text}</p>}
        {children}
      </div>
    </Reveal>
  );
}

export const CardGrid = ({ children }) => (
  <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
);
