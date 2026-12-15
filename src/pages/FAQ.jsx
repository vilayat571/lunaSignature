import { FAQ as items } from "../data/content.js";
import { waLink } from "../data/site.js";
import { usePageTitle } from "../hooks.js";
import Button from "../components/Button.jsx";
import { Container, Heading } from "../components/Section.jsx";

export default function FAQ() {
  usePageTitle("FAQ");
  return (
    <Container className="py-14">
      <Heading eyebrow="FAQ" title="Frequently asked questions" intro="Quick answers about booking and your stay." />
      <div className="mt-8 max-w-3xl space-y-3">
        {items.map(([q, a]) => (
          <details key={q} className="group rounded-2xl border border-line bg-card px-5 open:shadow-md">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium">
              {q}
              <span className="text-xl text-bronze transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pb-4 text-muted">{a}</p>
          </details>
        ))}
      </div>
      <div className="mt-8"><Button href={waLink()}>Ask us on WhatsApp</Button></div>
    </Container>
  );
}
