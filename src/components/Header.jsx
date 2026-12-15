import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { NAV } from "../data/site.js";
import Mark from "./Mark.jsx";
import Button from "./Button.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);
  const link = ({ isActive }) =>
    `rounded-full px-3 py-1.5 text-[15px] whitespace-nowrap transition-colors ${isActive ? "bg-sand text-ink" : "text-muted hover:text-ink"}`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Mark />
          <span className="leading-none">
            <span className="block font-display text-2xl font-semibold tracking-[0.35em] text-ink">LUNA</span>
            <span className="block pt-1 text-[10px] tracking-[0.32em] text-bronze-dark">SIGNATURE STAYS</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === "/"} className={link}>{n.label}</NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block"><Button to="/booking" className="!px-5 !py-2.5 !text-[15px]">Book now</Button></span>
          <button
            className="grid h-11 w-11 place-items-center rounded-full border border-line xl:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span className="text-xl">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-cream px-5 py-3 xl:hidden" aria-label="Mobile">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-1 sm:grid-cols-3">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === "/"} className={link} onClick={() => setOpen(false)}>{n.label}</NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
