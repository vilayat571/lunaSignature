import { GUIDE } from "../data/content.js";
import { usePageTitle } from "../hooks.js";
import Card, { CardGrid } from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import { Container, Heading } from "../components/Section.jsx";

export default function Guide() {
  usePageTitle("KL Guide");
  return (
    <Container className="py-14">
      <Heading eyebrow="KL Guide" title="Kuala Lumpur tips for visitors" intro="Simple advice for your first trip, so you do not need to search for hours." />
      <CardGrid>
        {GUIDE.map((g) => <Card key={g.title} title={g.title} text={g.text} tag={g.tag} />)}
      </CardGrid>
      <div className="mt-10"><Button to="/nearby">See places near the apartment →</Button></div>
    </Container>
  );
}
