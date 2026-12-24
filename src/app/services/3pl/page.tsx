import { BarChart3, Boxes, CheckCircle, ClipboardList, Clock3, PackageCheck, Shield, Truck, Warehouse } from "lucide-react";
import PageBanner from "../../components/PageBanner";
import { CallToAction, CardGrid, CheckList, Section } from "../../components/Sections";

export const metadata = { title: "3PL & Inventory Management | Tranzo Global Logistics" };

export default function ThirdPartyLogistics() {
  return (
    <main>
      <PageBanner
        hindi="हर सामान का पूरा हिसाब"
        title="3PL & Inventory Management"
        text="TRANZO creates integrated third-party logistics solutions that improve visibility, inventory performance and operational confidence. By combining warehousing, fulfillment, inventory planning and transportation coordination we support smoother business movement. Our inventory systems focus on structured execution, demand responsiveness and real-time operational control. We simplify inventory complexity while creating better visibility and improved fulfillment performance. Every operation is designed to increase accuracy, reduce delays and strengthen business continuity."
        image="/services/warehouse.jpg"
      />
      <Section title="3PL Services Offered" intro="Designed to improve operational flow, visibility and execution quality while supporting business scalability.">
        <CardGrid items={[
            { icon: Warehouse, title: "Warehouse Management" },
            { icon: Truck, title: "Distribution Support" },
            { icon: PackageCheck, title: "Order Fulfillment" },
          ]} />
      </Section>
      <Section title="Core Capabilities" tone="white">
        <CheckList items={["Inventory Visibility", "Order Fulfillment", "Warehouse Integration", "Demand Planning", "Shipment Tracking", "Real Time Reporting"]} />
      </Section>
      <Section title="Inventory Management Excellence" intro="Inventory management at TRANZO combines visibility, coordination and structured control. This creates faster movement, improved availability and stronger operational control.">
        <CheckList items={["Inventory monitoring", "Demand planning", "Real time updates", "Reporting systems", "Fulfillment support", "Stock optimization", "Real Time Inventory", "Stock Accuracy", "Smart Allocation", "Order Visibility"]} />
      </Section>
      <Section title="Advanced Features" tone="white">
        <CardGrid items={[
            { icon: BarChart3, title: "Analytics" },
            { icon: Shield, title: "Inventory Security" },
            { icon: Clock3, title: "Live Monitoring" },
            { icon: ClipboardList, title: "Inventory Reports" },
            { icon: Boxes, title: "Smart Fulfillment" },
            { icon: CheckCircle, title: "Operational Accuracy" },
          ]} />
      </Section>
      <CallToAction title="Need Inventory Support?" text="Connect with TRANZO for scalable inventory solutions." />
    </main>
  );
}
