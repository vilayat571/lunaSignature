import { MEDIA } from "../data/media.js";
import { usePageTitle } from "../hooks.js";
import Media from "../components/Media.jsx";
import Button from "../components/Button.jsx";
import Gallery from "../components/Gallery.jsx";
import Reveal from "../components/Reveal.jsx";
import { Container, Heading } from "../components/Section.jsx";
import { Link } from "react-router-dom";

const facts = [["1 bed", "Cozy apartment"], ["Fast", "Stable Wi-Fi"], ["24h", "Laundries nearby"], ["25%", "Biggest long-stay saving"]];
const why = [
  ["🏡", "Feels like home", "Clean, calm and nicely styled, with everything you need ready for you."],
  ["💬", "Fast help", "Message us on WhatsApp for quick answers and friendly local tips."],
  ["📍", "Great location", "Trains, food, shops and pharmacies are close to the building."],
];

export default function Home() {
  usePageTitle("");
  return (
    <>
      {/* Hero */}
      <Container>
        <div className="relative mt-5 flex min-h-[min(78vh,640px)] items-end overflow-hidden rounded-[2rem] text-white isolate">
          <div className="absolute inset-0 -z-20"><Media src={MEDIA.hero} label="Luna Signature Stays" quiet variant={0} /></div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/10 to-ink/80" />
          <div className="max-w-3xl p-6 md:p-14">
            <h1 className="mb-4 text-5xl md:text-7xl">Your cozy home in the heart of Kuala Lumpur</h1>
            <p className="max-w-xl text-lg text-white/90">
              Luna Signature Stays is a warm, stylish apartment in Majestic Residence. Close to trains, food and shops, and made to feel like home.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/booking" variant="light">Book your stay →</Button>
              <Button to="/offers" variant="ghost">See offers</Button>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 text-sm">
              {["📍 Jalan Sultan Ismail", "📶 Fast Wi-Fi", "🏊 Pool with city view*"].map((t) => (
                <span key={t} className="rounded-full border border-white/40 bg-white/15 px-4 py-1.5">{t}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3.5 md:grid-cols-4">
          {facts.map(([a, b]) => (
            <Reveal key={a} className="rounded-3xl border border-line bg-card p-5 text-center">
              <b className="block font-display text-3xl font-semibold text-bronze-dark">{a}</b>
              <span className="text-[15px] text-muted">{b}</span>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Gallery */}
      <section className="py-20">
        <Container>
          <Heading eyebrow="Gallery" title="Take a look inside" intro="The bedroom, living area, pool and the view." />
          <Gallery />
          <p className="mt-3 text-sm text-muted">*Building facilities are confirmed when you book.</p>
        </Container>
      </section>

      {/* Video */}
      <section className="bg-sand/60 py-20">
        <Container className="grid items-center gap-10 md:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <Heading eyebrow="Video tour" title="Walk through the apartment" intro="See the space, the pool and the city view before you book." />
            <div className="mt-6"><Button to="/booking">Book your stay →</Button></div>
          </Reveal>
          <Reveal className="relative aspect-video overflow-hidden rounded-3xl bg-ink">
            <Media src={MEDIA.video} poster={MEDIA.videoPoster} video label="Video tour" icon="🎬" variant={3} soon="Video coming soon" />
            {!MEDIA.video && (
              <div className="pointer-events-none absolute inset-0 grid place-items-center">
                <span className="grid h-20 w-20 place-items-center rounded-full bg-white/90 pl-1 text-2xl text-bronze-dark">▶</span>
              </div>
            )}
          </Reveal>
        </Container>
      </section>

      {/* Why */}
      <section className="py-20">
        <Container>
          <Heading eyebrow="Why Luna" title="Simple, comfy and easy" />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {why.map(([i, t, d]) => (
              <Reveal key={t} className="rounded-3xl border border-line bg-card p-7">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-sand text-2xl">{i}</div>
                <h3 className="mb-1 text-2xl">{t}</h3>
                <p className="text-muted">{d}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Explore */}
      <section className="pb-20">
        <Container>
          <Heading eyebrow="Explore" title="Enjoy Kuala Lumpur" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              ["/nearby", MEDIA.mapCard, "Nearby map", "🗺️", 2, "Map of nearby places", "Food, bars, pharmacies, hospitals, shops and trains around the apartment."],
              ["/guide", MEDIA.guideCard, "KL guide", "🌆", 4, "KL tips for visitors", "Transport, cheap food, places to see and how to stay safe."],
            ].map(([to, src, label, icon, v, t, d]) => (
              <Reveal key={to}>
                <Link to={to} className="block overflow-hidden rounded-3xl border border-line bg-card transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-bronze/15">
                  <div className="aspect-[16/9]"><Media src={src} label={label} icon={icon} variant={v} /></div>
                  <div className="p-6"><h3 className="mb-1 text-2xl">{t}</h3><p className="text-muted">{d}</p></div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* About the brand */}
      <section className="bg-sand/60 py-20">
        <Container className="grid items-center gap-10 md:grid-cols-2">
          <Reveal className="mx-auto w-full max-w-sm"><img src="/logo.png" alt="Luna Signature Stays logo" className="w-full" /></Reveal>
          <Reveal>
            <Heading eyebrow="About us" title="Meet Luna" />
            <p className="text-muted">
              Luna Signature Stays is a new project that offers a cozy, stylish and personal apartment stay in Kuala Lumpur. We start with one apartment in Majestic Residence, and we want to grow with more apartments and trusted travel partners.
            </p>
            <p className="text-muted">
              Our goal is simple: help you feel comfortable, know the city and find what you need in Malaysia. Not a hotel, but a friendly home for your trip.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Offers band */}
      <Container className="py-20">
        <Reveal className="flex flex-wrap items-center justify-between gap-5 rounded-[2rem] bg-gradient-to-br from-bronze to-bronze-dark p-8 text-white md:p-14">
          <div>
            <h2 className="mb-1 text-4xl md:text-5xl">Stay longer, save more</h2>
            <p className="text-white/90">Up to 25% off for long stays, plus offers for quiet months and returning guests.</p>
          </div>
          <Button to="/offers" variant="light">See all offers →</Button>
        </Reveal>
      </Container>
    </>
  );
}
