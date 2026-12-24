import PageBanner from "../../components/PageBanner";
import { CallToAction, CheckList, Section } from "../../components/Sections";

export const metadata = { title: "Warehousing Solution | Tranzo Global Logistics" };

export default function Warehousing() {
  return (
    <main>
      <PageBanner
        hindi="सुरक्षित भंडारण"
        title="Storage & Warehousing Solution"
        text="TRANZO warehousing solutions are designed to create structured storage environments that improve inventory efficiency and operational continuity. Our systems support receiving, storage, dispatch, inventory coordination and shipment visibility under one connected operation. Through responsive execution and organized processes we reduce movement complexity and strengthen supply chain performance. Our objective is not only storing inventory but creating warehouse ecosystems that improve business agility and support scalable growth. Every storage process focuses on visibility, reliability and customer confidence."
        image="/services/warehouse.jpg"
      />
      <Section title="Our Warehousing Services">
        <CheckList items={["General Storage", "Bulk Storage", "Inventory Control", "Cross Docking", "Fast Dispatch", "Distribution"]} />
      </Section>
      <Section title="Advanced Warehouse Features" tone="white">
        <CheckList items={["Climate Controlled", "Real Time Tracking", "Insurance Support", "Fire Protection", "Inventory Visibility", "24×7 Monitoring"]} />
      </Section>
      <Section title="FTL Storage Excellence" intro="TRANZO Full Truck Load storage operations create improved handling consistency, reduced inventory disturbance and stronger operational control. Compared to conventional facilities we focus on organized movement, visibility and scalable capacity planning.">
        <CheckList items={["Dedicated handling", "Faster movement", "Controlled loading", "Structured inventory", "Reduced delays", "Flexible dispatch", "Inventory Precision", "Reduced Handling", "Operational Control"]} />
      </Section>
      <Section title="ODC Storage Capability" tone="white">
        <CheckList items={["Heavy Capacity", "Secure Handling", "Project Planning", "Safe Storage"]} />
      </Section>
      <Section title="Value Added Services">
        <CheckList items={["Climate Control", "Security Monitoring", "Fire Safety", "Insurance", "Tracking", "Inventory Reports"]} />
      </Section>
      <CallToAction title="Need Storage Support?" />
    </main>
  );
}
