import { Container, Factory, Map, Truck } from "lucide-react";
import PageBanner from "../../components/PageBanner";
import { CallToAction, CardGrid, CheckList, Section, Steps } from "../../components/Sections";

export const metadata = { title: "ODC / Project Cargo | Tranzo Global Logistics" };

export default function ProjectCargo() {
  return (
    <main>
      <PageBanner
        hindi="भारी माल, पक्का इंतज़ाम"
        title="Moving The Impossible."
        text="TRANZO supports oversized and project cargo movement through structured planning, specialized coordination and controlled execution. From route analysis and heavy handling to transportation management and visibility, every movement is engineered for reliability."
        image="/services/road.jpg"
      />
      <Section title="Heavy Movement Capabilities" intro="Specialized movement designed for large scale logistics requirements.">
        <CardGrid items={[
            { icon: Truck, title: "Heavy Transport" },
            { icon: Container, title: "Cargo Handling" },
            { icon: Map, title: "Route Planning" },
            { icon: Factory, title: "Industrial Support" },
          ]} />
      </Section>
      <Section title="Project Execution Flow" intro="Structured execution for project cargo coordination." tone="white">
        <Steps items={[{ title: "Survey" }, { title: "Planning" }, { title: "Movement" }, { title: "Delivery" }]} />
      </Section>
      <Section title="ODC Storage & Handling Matrix">
        <CheckList items={["Heavy Capacity", "Special Handling", "Project Planning", "Nationwide Execution", "Weight Capacity", "Special Vehicles", "Cargo Visibility", "Escort Support", "Secure Execution", "Heavy Equipment"]} />
      </Section>
      <CallToAction title="Need Project Cargo Support?" />
    </main>
  );
}
