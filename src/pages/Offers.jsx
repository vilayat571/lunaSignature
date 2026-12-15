import { OFFERS } from "../data/content.js";
import { waLink } from "../data/site.js";
import { usePageTitle } from "../hooks.js";
import Card, { CardGrid } from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import { Container, Heading, Note } from "../components/Section.jsx";

export default function Offers() {
  usePageTitle("Offers");
  return (
    <Container className="py-14">
      <Heading eyebrow="Offers" title="Offers and discounts" intro="Simple offers that reward longer stays, quiet months and happy guests." />
      <CardGrid>
        {OFFERS.map((o) => <Card key={o.title} title={o.title} text={o.text} tag={o.value} />)}
      </CardGrid>
      <Note>You can combine two offers, and the total discount is never more than 25%. Offers depend on availability. We confirm your final price on WhatsApp.</Note>
      <div className="mt-8"><Button href={waLink("Hello Luna Signature Stays! I would like to ask about your offers.")}>Ask about an offer</Button></div>
    </Container>
  );
}
