import { MEDIA } from "../data/media.js";
import { PACKAGES } from "../data/content.js";
import { usePageTitle } from "../hooks.js";
import Media from "../components/Media.jsx";
import Card, { CardGrid } from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import { Container, Heading } from "../components/Section.jsx";

export default function Packages() {
  usePageTitle("Packages");
  return (
    <Container className="py-14">
      <Heading eyebrow="Packages" title="Stay packages" intro="Pick a package that fits your trip. Ask us on WhatsApp for the price." />
      <CardGrid>
        {PACKAGES.map((p, i) => (
          <Card key={p.title} title={p.title} text={p.text} tag={p.tag} media={<Media src={MEDIA.packages[i]} label={p.title} icon={p.icon} variant={i} />} />
        ))}
      </CardGrid>
      <div className="mt-10"><Button to="/booking">Book your stay →</Button></div>
    </Container>
  );
}
