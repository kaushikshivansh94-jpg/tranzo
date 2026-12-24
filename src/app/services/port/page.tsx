import { Clock3, Container, Package, Ship } from "lucide-react";
import PageBanner from "../../components/PageBanner";
import { CallToAction, CardGrid, CheckList, Section, Stats, Steps } from "../../components/Sections";

export const metadata = { title: "Port Management | Tranzo Global Logistics" };

export default function PortManagement() {
  return (
    <main>
      <PageBanner
        hindi="बंदरगाह से मंज़िल तक"
        title="Connecting Ports. Moving Global Trade."
        text="TRANZO delivers integrated port management solutions designed to improve cargo visibility, movement efficiency and operational control. From vessel coordination and terminal support to cargo handling and dispatch execution, our systems create reliable maritime movement."
        image="/services/port.jpg"
      >
        <Stats items={[["24×7", "Operations"], ["100%", "Cargo Visibility"]]} />
      </PageBanner>
      <Section title="Port Services" intro="Structured execution designed to improve movement and operational visibility.">
        <CardGrid items={[
            { icon: Container, title: "Cargo Coordination" },
            { icon: Ship, title: "Vessel Management" },
            { icon: Package, title: "Terminal Operations" },
            { icon: Clock3, title: "Dispatch Planning" },
          ]} />
      </Section>
      <Section title="Operational Flow" tone="white">
        <Steps items={[{ title: "Arrival" }, { title: "Handling" }, { title: "Storage" }, { title: "Dispatch" }]} />
      </Section>
      <Section title="Port Capability Matrix">
        <CheckList items={["Cargo Monitoring", "Dock Support", "Security", "Live Visibility", "Shipment Planning", "Operational Control"]} />
      </Section>
      <CallToAction title="Need Port Support?" />
    </main>
  );
}
