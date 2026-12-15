import { MEDIA } from "../data/media.js";
import { TOURS } from "../data/content.js";
import { waLink } from "../data/site.js";
import { usePageTitle } from "../hooks.js";
import Media from "../components/Media.jsx";
import Card, { CardGrid } from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import { Container, Heading, Note } from "../components/Section.jsx";

export default function Tours() {
  usePageTitle("Tours and Transfers");
  return (
    <Container className="py-14">
      <Heading eyebrow="Tours and transfers" title="See more of Malaysia" intro="We work with trusted partners, so you can book trips easily. Tell us where you want to go and we will share the best route and price." />
      <CardGrid>
        {TOURS.map((t, i) => (
          <Card key={t.title} title={t.title} text={t.text} tag={t.tag} media={<Media src={MEDIA.tours[i]} label={t.title} icon={t.icon} variant={i} />} />
        ))}
      </CardGrid>
      <Note>Not sure what to do? Ask us on WhatsApp, for example: “How do I get to KLCC cheaply?”</Note>
      <div className="mt-8"><Button href={waLink("Hello Luna Signature Stays! I would like to ask about a tour.")}>Ask about a tour →</Button></div>
    </Container>
  );
}
