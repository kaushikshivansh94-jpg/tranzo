import { Clock, Globe, Phone, Plane, Shield, Ship, Train, Truck } from "lucide-react";
import PageBanner from "../../components/PageBanner";
import { CallToAction, CardGrid, Section } from "../../components/Sections";

export const metadata = { title: "Multimodal Transportation | Tranzo Global Logistics" };

export default function MultimodalTransportation() {
  return (
    <main>
      <PageBanner
        hindi="रेल, सड़क, हवा और समुद्र"
        title="Multimodal Transportation"
        text="Integrated transportation designed to connect movement through multiple transport systems with reliability and operational excellence."
        image="/services/multimodal.jpg"
      />
      <Section title="Seamless Movement Across Every Route" intro="Multimodal transportation combines multiple transportation methods into one connected logistics experience. Through integrated planning and coordinated execution we improve flexibility, reduce operational complexity and create dependable movement across changing business environments.">
        <CardGrid items={[
            { icon: Globe, title: "Global Reach" },
            { icon: Shield, title: "Shipment Safety" },
            { icon: Clock, title: "Fast Execution" },
            { icon: Phone, title: "24×7 Support" },
          ]} />
      </Section>
      <Section title="What We Offer" tone="white">
        <CardGrid items={[
            { icon: Plane, title: "Air Transportation", text: "Air transportation enables rapid movement for time sensitive shipments and global business requirements. Our logistics planning focuses on schedule efficiency, shipment visibility and reliable coordination. Through integrated operational management and responsive execution we support urgent transportation needs while maintaining consistency and business continuity across locations." },
            { icon: Train, title: "Rail Transportation", text: "Rail logistics provides dependable large scale cargo movement with cost efficiency and structured execution. We support businesses through coordinated transportation planning and improved movement reliability. Rail services remain an important element in creating scalable and sustainable logistics experiences." },
            { icon: Truck, title: "Road Transportation", text: "Road transportation creates flexibility and direct connectivity between locations. Through optimized routing and execution planning we provide responsive logistics movement designed for operational continuity and delivery confidence across changing requirements." },
            { icon: Ship, title: "Ocean Transportation", text: "Ocean freight supports international trade and high volume cargo movement. Our coordinated planning and shipment visibility create dependable international transportation experiences while supporting cost control and scalable business growth." },
          ]} />
      </Section>
      <CallToAction title="Need Transportation Support?" text="Connect with our team and discover integrated logistics solutions." />
    </main>
  );
}
