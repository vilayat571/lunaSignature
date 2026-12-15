import { MEDIA } from "../data/media.js";
import { GALLERY_LABELS } from "../data/content.js";
import Media from "./Media.jsx";
import Reveal from "./Reveal.jsx";

const span = ["col-span-1 row-span-2 md:col-span-2", "", "", "col-span-2", "col-span-2", "col-span-2"];

export default function Gallery() {
  return (
    <div className="mt-8 grid auto-rows-[150px] grid-cols-2 gap-3.5 md:auto-rows-[170px] md:grid-cols-4">
      {GALLERY_LABELS.map((g, i) => (
        <Reveal key={g.label} className={`relative overflow-hidden rounded-3xl ${span[i]}`}>
          <Media src={MEDIA.gallery[i]} label={g.label} icon={g.icon} variant={i} />
          {MEDIA.gallery[i] && (
            <span className="absolute bottom-3 left-3 rounded-full bg-ink/60 px-3 py-0.5 text-sm text-white">{g.label}</span>
          )}
        </Reveal>
      ))}
    </div>
  );
}
