import Image from "next/image";
import PageBanner from "../components/PageBanner";
import Network from "../components/Network";
import { CallToAction, Section } from "../components/Sections";

export const metadata = { title: "Our Branches | Tranzo Global Logistics" };

export default function BranchesPage() {
  return (
    <main>
      <PageBanner
        hindi="हमारी शाखाएँ"
        title="Our Branches"
        text="A network connecting India's industrial cities, markets and ports."
        image="/services/port.jpg"
      />
      <Network showMapLink={false} />
      <Section title="Branch Map">
        <Image src="/services/branches.jpg" alt="Map of India showing the Noida corporate office and Tranzo branch cities"
          width={1000} height={1500} sizes="(min-width: 800px) 700px, 100vw" className="mx-auto h-auto w-full max-w-[700px] rounded-2xl shadow-xl" />
      </Section>
      <CallToAction title="Need a Pickup in Your City?" />
    </main>
  );
}
