import { ChartColumn, Factory, Warehouse, Workflow } from "lucide-react";
import PageBanner from "../../components/PageBanner";
import { CallToAction, CardGrid, Section, Stats, Steps } from "../../components/Sections";

export const metadata = { title: "4PL & In-plant Logistics | Tranzo Global Logistics" };

export default function FourthPartyLogistics() {
  return (
    <main>
      <PageBanner
        hindi="एक साझेदार, पूरी ज़िम्मेदारी"
        title="Managing Complexity. Delivering Coordination."
        text="TRANZO 4PL solutions create one connected operational ecosystem. We combine transportation planning, warehouse alignment, inventory visibility and execution management into a centralized operating model. By coordinating multiple logistics functions we simplify complexity and strengthen operational performance."
        image="/services/4pl.jpg"
      >
        <Stats items={[["98%", "Execution Accuracy"], ["24×7", "Control Support"]]} />
      </PageBanner>
      <Section title="Operational Capabilities" intro="Connected execution for modern supply chains.">
        <CardGrid items={[
            { icon: Workflow, title: "Supply Chain Integration", text: "Connect procurement, transportation, inventory and execution into one coordinated ecosystem." },
            { icon: Factory, title: "In-plant Logistics", text: "Optimize internal movement, receiving, dispatch and operational coordination." },
            { icon: ChartColumn, title: "Control Tower Visibility", text: "Centralized reporting and operational monitoring for faster decisions." },
            { icon: Warehouse, title: "Warehouse Synchronization", text: "Align storage movement and planning for smoother execution." },
          ]} />
      </Section>
      <Section title="How Our 4PL Model Works" intro="Structured execution designed for scalable growth." tone="white">
        <Steps items={[{ title: "Analyze Operations" }, { title: "Integrate Systems" }, { title: "Coordinate Execution" }, { title: "Improve Performance" }]} />
      </Section>
      <CallToAction title="Need Integrated Logistics?" text="Connect with TRANZO specialists." />
    </main>
  );
}
