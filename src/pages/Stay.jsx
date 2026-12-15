import { MEDIA } from "../data/media.js";
import { AMENITIES } from "../data/content.js";
import { usePageTitle } from "../hooks.js";
import Media from "../components/Media.jsx";
import Gallery from "../components/Gallery.jsx";
import Reveal from "../components/Reveal.jsx";
import Button from "../components/Button.jsx";
import { Container, Heading, Note } from "../components/Section.jsx";

export default function Stay() {
  usePageTitle("Our Stay");
  return (
    <Container className="py-14">
      <Heading eyebrow="Our stay" title="Majestic Residence, Kuala Lumpur" intro="Our first apartment has one bedroom and is made for a comfortable, private stay. More apartments will join us in the future." />
      <Reveal className="mt-8 aspect-[16/10] overflow-hidden rounded-3xl md:aspect-[21/8]">
        <Media src={MEDIA.stay} label="Majestic Residence" icon="🏙️" variant={2} />
      </Reveal>
      <h3 className="mt-12 text-3xl">What you get</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {AMENITIES.map(([i, t]) => (
          <Reveal key={t} className="flex items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3.5">
            <span className="text-2xl">{i}</span>{t}
          </Reveal>
        ))}
      </div>
      <h3 className="mt-12 text-3xl">Photo gallery</h3>
      <Gallery />
      <Note>*Building facilities and house rules are confirmed before your booking.</Note>
      <div className="mt-8"><Button to="/booking">Book your stay →</Button></div>
    </Container>
  );
}
