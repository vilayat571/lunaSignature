import { Link } from "react-router-dom";
import { NAV, SITE } from "../data/site.js";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-sand/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <img src="/logo.png" alt="Luna Signature Stays logo" className="w-52" />
        </div>
        <div>
          <h3 className="mb-3 text-xl">Explore</h3>
          <ul className="grid grid-cols-2 gap-1 text-[15px] text-muted">
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="hover:text-ink">{n.label}</Link></li>
            ))}
            <li><Link to="/booking" className="hover:text-ink">Book Now</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-xl">Contact</h3>
          <p className="text-[15px] text-muted">{SITE.phoneDisplay}<br />{SITE.email}<br />{SITE.address}</p>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-sm text-muted">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
    </footer>
  );
}
