import { Rocket, Shield, Sparkles, Target } from "lucide-react";
import PageBanner from "../../components/PageBanner";
import Prose from "../../components/Prose";
import { CallToAction, CardGrid, Section } from "../../components/Sections";

export const metadata = { title: "Who We Are | Tranzo Global Logistics" };

export default function WhoWeAre() {
  return (
    <main>
      <PageBanner
        hindi="हमारे बारे में"
        title="Creating Intelligent Movement Through Modern Logistics"
        text="Deliver consistently. Improve continuously. Grow together."
        image="/services/port.jpg"
      />
      <Section title="Who We Are">
        <Prose paragraphs={[
            "TRANZO was established with the objective of creating dependable logistics experiences that support long-term business growth and operational confidence. Our approach is centered around structured movement, customer responsiveness and execution excellence. Logistics is no longer limited to transportation—it has become a connected ecosystem where planning, warehousing, coordination and visibility define success.",
            "We believe every shipment represents trust. Every delivery reflects accountability. Every partnership creates opportunity. Through integrated transportation models and operational discipline, we simplify complexity and enable businesses to move efficiently across changing markets. Our teams focus on maintaining service quality while creating scalable systems that adapt to business requirements.",
            "At TRANZO we prioritize reliability, transparency and continuous improvement. We work to create experiences that reduce friction and increase business confidence. As industries evolve, our mission remains unchanged—to support organizations through efficient movement, responsive service and logistics strategies designed for measurable growth.",
            "By combining execution capability with long-term partnership thinking, TRANZO continues building solutions that create stronger operational outcomes. We move more than cargo. We move confidence, relationships and future growth. Our commitment remains simple: Deliver consistently. Improve continuously. Grow together. That philosophy continues shaping every decision and every journey.",
          ]} />
      </Section>
      <Section title="What Defines Our Direction" tone="white" intro="Our operational philosophy balances service quality, responsiveness and scalability. By focusing on execution discipline and customer confidence, we continue creating logistics systems that improve efficiency while supporting sustainable growth.">
        <CardGrid items={[
          { icon: Target, title: "Vision", text: "Creating dependable logistics experiences through innovation." },
          { icon: Rocket, title: "Growth", text: "Building scalable logistics ecosystems." },
          { icon: Shield, title: "Trust", text: "Delivering confidence through reliable execution." },
          { icon: Sparkles, title: "Innovation", text: "Adapting movement for future business needs." },
        ]} />
      </Section>
      <CallToAction title="Let's Move Together" />
    </main>
  );
}
