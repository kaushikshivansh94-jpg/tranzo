import { FileCheck, Package, Plane, Ship } from "lucide-react";
import PageBanner from "../../components/PageBanner";
import { CallToAction, CardGrid, CheckList, Section, Stats } from "../../components/Sections";

export const metadata = { title: "International Freight Forwarding | Tranzo Global Logistics" };

export default function InternationalFreight() {
  return (
    <main>
      <PageBanner
        hindi="भारत से दुनिया तक"
        title="Global Connections. Borderless Logistics."
        text="TRANZO international freight forwarding creates connected global movement through air, ocean, customs and operational coordination. Our integrated execution model improves visibility, planning and shipment confidence."
        image="/services/frieght.jpg"
      >
        <Stats items={[["150+", "Countries"], ["24×7", "Tracking"]]} />
      </PageBanner>
      <Section title="What We Coordinate">
        <CardGrid items={[
            { icon: Plane, title: "Air Freight", text: "Fast international cargo movement supporting time-sensitive transportation." },
            { icon: Ship, title: "Ocean Freight", text: "Reliable global cargo coordination for scalable international movement." },
            { icon: FileCheck, title: "Custom Clearance", text: "Documentation and compliance support for international trade." },
            { icon: Package, title: "Shipment Visibility", text: "Connected monitoring improving shipment confidence." },
          ]} />
      </Section>
      <Section title="Global Network" tone="white">
        <CheckList items={["Shipment Visibility", "Cross Border", "Fast Processing", "Documentation"]} />
      </Section>
      <CallToAction title="Ready For Global Movement?" text="Connect with our freight specialists." />
    </main>
  );
}
