import { SITE, waLink } from "../data/site.js";
import { usePageTitle } from "../hooks.js";
import Button from "../components/Button.jsx";
import { Container, Heading } from "../components/Section.jsx";

export default function Contact() {
  usePageTitle("Contact");
  const rows = [
    ["WhatsApp", SITE.phoneDisplay],
    ["Email", SITE.email],
    ["Address", SITE.address],
    ["Reply time", SITE.hours],
    ["Instagram / TikTok", SITE.social],
  ];
  return (
    <Container className="py-14">
      <Heading eyebrow="Contact" title="Contact us" intro="Questions about the apartment, tours or your trip? We are happy to help." />
      <div className="mt-8 grid max-w-2xl gap-3">
        {rows.map(([a, b]) => (
          <div key={a} className="rounded-2xl border border-line bg-card px-5 py-4">
            <b className="block text-sm font-medium tracking-wide text-bronze-dark">{a}</b>{b}
          </div>
        ))}
      </div>
      <div className="mt-8"><Button href={waLink()}>Chat on WhatsApp</Button></div>
    </Container>
  );
}
