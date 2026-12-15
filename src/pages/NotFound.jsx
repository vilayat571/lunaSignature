import Button from "../components/Button.jsx";
import { Container, Heading } from "../components/Section.jsx";

export default function NotFound() {
  return (
    <Container className="py-24">
      <Heading title="Page not found" intro="This page does not exist. Let's take you back home." />
      <div className="mt-8"><Button to="/">Go to home page</Button></div>
    </Container>
  );
}
