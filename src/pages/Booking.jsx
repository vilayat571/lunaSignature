import { BOOKING_LINKS, waLink } from "../data/site.js";
import { MONTHS } from "../data/content.js";
import { usePageTitle } from "../hooks.js";
import Button from "../components/Button.jsx";
import Reveal from "../components/Reveal.jsx";
import { Container, Heading, Note } from "../components/Section.jsx";

const steps = [
  "Open Agoda, Booking.com or Trip.com with the buttons below.",
  "Search for “Luna Signature Stays” or “Majestic Residence Kuala Lumpur”.",
  "Choose your dates and number of guests.",
  "Pick our apartment and complete your booking.",
];
const tips = [
  "Best value: March to May and September to November. Fewer tourists, so prices are often lower.",
  "Busy and higher prices: December and January, plus school holidays from June to August.",
  "Chinese New Year, Ramadan and Hari Raya can also change prices. Check your exact dates.",
  "Book 2 to 3 months early for the best choice of dates.",
];
const tone = { "Best value": "border-bronze bg-sand", Average: "border-line bg-card", Busy: "border-dashed border-line bg-card text-muted" };

export default function Booking() {
  usePageTitle("Book Now");
  return (
    <Container className="py-14">
      <Heading eyebrow="Book now" title="Book your stay" intro="You can book us on the websites you already trust. Pick one below." />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {BOOKING_LINKS.map((b) => (
          <Reveal key={b.name} className="rounded-3xl border border-line bg-card p-7">
            <h3 className="mb-1 text-3xl">{b.name}</h3>
            <p className="mb-5 text-muted">Search for Luna Signature Stays.</p>
            <Button href={b.url}>Open {b.name} →</Button>
          </Reveal>
        ))}
      </div>

      <h3 className="mt-14 text-3xl">How to find our page</h3>
      <ol className="mt-4 max-w-2xl list-decimal space-y-2 pl-6 text-muted">
        {steps.map((s) => <li key={s}>{s}</li>)}
      </ol>

      <h3 className="mt-14 text-3xl">When are prices usually lower?</h3>
      <p className="mt-2 text-muted">Prices change every day, but this is the usual pattern in Kuala Lumpur.</p>
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
        {MONTHS.map(([m, l]) => (
          <div key={m} className={`rounded-2xl border px-4 py-3 text-sm text-muted ${tone[l]}`}>
            <b className="block text-base font-medium text-ink">{m}</b>{l}
          </div>
        ))}
      </div>
      <ul className="mt-6 max-w-3xl list-disc space-y-2 pl-6 text-muted">{tips.map((t) => <li key={t}>{t}</li>)}</ul>

      <Note>Want more details, a better price or a long-stay offer? Send us a message and we will help you.</Note>
      <div className="mt-6">
        <Button href={waLink("Hello Luna Signature Stays! I have a question about booking. My dates are: ")}>Message us on WhatsApp</Button>
      </div>
    </Container>
  );
}
