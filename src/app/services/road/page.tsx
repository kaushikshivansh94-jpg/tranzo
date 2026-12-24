import { Clock3, Package, Route, Shield, Truck } from "lucide-react";
import PageBanner from "../../components/PageBanner";
import { CallToAction, CardGrid, Section, Stats } from "../../components/Sections";

export const metadata = { title: "Road Transportation | Tranzo Global Logistics" };

export default function RoadTransportation() {
  return (
    <main>
      <PageBanner
        hindi="हर सड़क, हर शहर"
        title="Reliable Movement Across Every Route"
        text="Flexible transportation designed for business continuity, faster movement and dependable execution."
        image="/services/road.jpg"
      >
        <Stats items={[["150+", "Fleet Capability"]]} />
      </PageBanner>
      <Section title="Road Transportation Excellence" intro="Road transportation remains one of the most flexible logistics solutions for modern business operations. TRANZO supports transportation requirements through route planning, shipment coordination and operational visibility. By combining structured execution with responsive support we create dependable movement experiences that support operational continuity." />
      <Section title="What We Offer" tone="white">
        <CardGrid items={[
            { icon: Package, title: "FTL Transportation", text: "Full Truck Load transportation is designed for businesses requiring dedicated vehicle capacity and direct movement. FTL improves transit consistency, shipment handling and operational control while supporting high volume logistics requirements." },
            { icon: Package, title: "PTL Transportation", text: "Part Truck Load transportation creates flexibility by consolidating shipments while maintaining dependable delivery performance and cost efficiency across business operations." },
            { icon: Package, title: "Express Delivery", text: "Express logistics supports time-sensitive cargo movement with optimized routing and responsive operational execution for improved delivery speed." },
          ]} />
      </Section>
      <Section title="Fleet Specifications" intro="Connected movement and scalable transport execution.">
        <CardGrid items={[
            { icon: Route, title: "Nationwide Coverage" },
            { icon: Clock3, title: "Fast Dispatch" },
            { icon: Shield, title: "Shipment Security" },
            { icon: Truck, title: "Flexible Capacity" },
          ]} />
      </Section>
      <CallToAction title="Need Transportation Support?" />
    </main>
  );
}
