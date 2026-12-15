import { useState } from "react";
import { CATEGORIES, HOME, PLACES } from "../data/places.js";
import { usePageTitle } from "../hooks.js";
import { Container, Heading } from "../components/Section.jsx";

// Simple map drawing area (not to scale). Change the bounds to zoom in or out.
const W = 520, H = 686;
const BOUNDS = { south: 3.1415, north: 3.1725, west: 101.69, east: 101.7135 };
const X = (lng) => ((lng - BOUNDS.west) / (BOUNDS.east - BOUNDS.west)) * W;
const Y = (lat) => ((BOUNDS.north - lat) / (BOUNDS.north - BOUNDS.south)) * H;

// Straight-line distance in km
const km = (a, b, c, d) => {
  const r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r;
  const q = Math.sin(x / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(q));
};
const dist = (p) => km(HOME[0], HOME[1], p.lat, p.lng);
const fmt = (p) => {
  const d = dist(p);
  return d < 1 ? `${Math.max(50, Math.round(d * 20) * 50)} m` : `${d.toFixed(1)} km`;
};
const icon = (cat) => CATEGORIES.find((c) => c.id === cat).icon;
const mapsUrl = (p) => `https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`;

export default function Nearby() {
  usePageTitle("Nearby Map");
  const [cat, setCat] = useState("all");
  const [sel, setSel] = useState(null);

  const list = PLACES.filter((p) => cat === "all" || p.cat === cat).sort((a, b) => dist(a) - dist(b));
  const hx = X(HOME[1]), hy = Y(HOME[0]);
  const [x1, y1, x2, y2] = [X(101.6941), Y(3.1612), X(101.7112), Y(3.1475)];
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const chips = [{ id: "all", icon: "✨", label: "All" }, ...CATEGORIES];

  return (
    <Container className="py-14">
      <Heading eyebrow="Nearby map" title="What is near the apartment" intro="Pick a type of place, then tap a pin or a name to see details. Distances are straight lines from Majestic Residence, so real walking is a little longer." />

      <div className="my-6 flex flex-wrap gap-2">
        {chips.map((c) => (
          <button
            key={c.id}
            aria-pressed={cat === c.id}
            onClick={() => { setCat(c.id); setSel(null); }}
            className={`rounded-full border px-4 py-2 text-[15px] transition-colors ${cat === c.id ? "border-bronze bg-bronze text-white" : "border-line bg-card hover:bg-sand"}`}
          >
            {c.icon} {c.label}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,520px)_1fr]">
        <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Simple map of places near Majestic Residence" className="block h-auto w-full rounded-3xl border border-line">
          <rect width={W} height={H} className="fill-sand" />
          <circle cx={hx} cy={hy} r="100" className="stroke-bronze" fill="none" strokeDasharray="5 6" opacity=".6" />
          <circle cx={hx} cy={hy} r="200" className="stroke-bronze" fill="none" strokeDasharray="5 6" opacity=".4" />
          <text x={hx + 72} y={hy - 74} fontSize="12" className="fill-muted">500 m</text>
          <text x={hx + 142} y={hy - 148} fontSize="12" className="fill-muted">1 km</text>
          <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-card" strokeWidth="12" strokeLinecap="round" />
          <text x={mx} y={my - 12} fontSize="13" textAnchor="middle" transform={`rotate(${ang} ${mx} ${my})`} className="fill-muted">Jalan Sultan Ismail</text>

          {list.map((p) => {
            const on = sel === p;
            return (
              <g
                key={p.name}
                transform={`translate(${X(p.lng)} ${Y(p.lat)})`}
                tabIndex={0}
                role="button"
                aria-label={p.name}
                className="cursor-pointer"
                onClick={() => setSel(p)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSel(p); } }}
              >
                <circle r={on ? 18 : 14} className={`fill-card ${on ? "stroke-bronze" : "stroke-line"}`} strokeWidth={on ? 4 : 2} />
                <text textAnchor="middle" dy=".35em" fontSize={on ? 19 : 15}>{icon(p.cat)}</text>
              </g>
            );
          })}

          <g transform={`translate(${hx} ${hy})`}>
            <circle r="22" className="fill-bronze stroke-card" strokeWidth="4" />
            <text textAnchor="middle" dy=".35em" fontSize="20">🏠</text>
            <text y="40" textAnchor="middle" fontSize="14" fontWeight="600" className="fill-ink">Your Luna stay</text>
          </g>
          <text x="12" y={H - 12} fontSize="12" className="fill-muted">Simple guide map, not to scale. North is up.</text>
        </svg>

        <div>
          {sel ? (
            <div className="mb-4 rounded-2xl border-2 border-bronze bg-card p-5">
              <h3 className="mb-1 text-2xl">{icon(sel.cat)} {sel.name}</h3>
              <p className="text-muted">About {fmt(sel)} from the apartment</p>
              <p className="mb-3 text-muted">{sel.note}</p>
              <a href={mapsUrl(sel)} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-bronze px-5 py-2.5 text-white hover:bg-bronze-dark">
                Open in Google Maps
              </a>
            </div>
          ) : (
            <div className="mb-4 rounded-xl border-l-4 border-bronze bg-sand px-5 py-4 text-[15px] text-muted">
              Tap any pin to see what it is, when it is open and how to get there.
            </div>
          )}
          <div className="grid max-h-[430px] gap-2 overflow-auto pr-1">
            {list.map((p) => (
              <button
                key={p.name}
                onClick={() => setSel(p)}
                className={`flex justify-between gap-3 rounded-xl border px-4 py-3 text-left ${sel === p ? "border-bronze bg-sand" : "border-line bg-card hover:bg-sand/60"}`}
              >
                <span>{icon(p.cat)} {p.name}</span>
                <i className="whitespace-nowrap text-muted not-italic">{fmt(p)}</i>
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-5 text-sm text-muted">Opening times can change, so please check before you go. Ask us on WhatsApp if you want a personal tip.</p>
    </Container>
  );
}
