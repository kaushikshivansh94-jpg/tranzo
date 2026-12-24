import PageBanner from "../components/PageBanner";
import Prose from "../components/Prose";
import { CallToAction, Section, Steps } from "../components/Sections";

export const metadata = { title: "Fleet With Us | Tranzo Global Logistics" };

const joining = [
    {
      step: "01",
      title: "Submit Fleet Details",
      desc:
        "Share your vehicle information, operating routes, and transportation capabilities with our onboarding team.",
    },
    {
      step: "02",
      title: "Verification & Approval",
      desc:
        "Our team reviews documents, validates standards, and approves eligible fleet partners.",
    },
    {
      step: "03",
      title: "Contract & Activation",
      desc:
        "After approval, agreements are completed and your fleet becomes operational within our network.",
    },
    {
      step: "04",
      title: "Receive Business Orders",
      desc:
        "Start receiving transport opportunities and expand business through our logistics ecosystem.",
    },
  ];
  const specs = [
    ["Mini Truck", "0.5–2 Ton", "City Delivery"],
    ["LCV", "2–7 Ton", "Regional Transport"],
    ["Container", "20–32 Ton", "Industrial Cargo"],
    ["Trailer", "30–45 Ton", "Heavy Logistics"],
    ["ODC Vehicle", "Custom", "Over Dimensional Cargo"],
  ];

export default function FleetWithUs() {
  return (
    <main>
      <PageBanner
        hindi="हमारे साथ गाड़ी लगाएँ"
        title="Fleet With Us"
        text="Join TRANZO logistics network and scale your fleet operations."
        image="/services/fleet.jpg"
      />
      <Section title="Partner With TRANZO">
        <Prose paragraphs={[
            "TRANZO Global Logistics provides transport partners and fleet owners an opportunity to become part of an expanding logistics ecosystem designed for operational excellence and sustainable growth. We collaborate with individual vehicle owners, transport operators, and established fleet companies to deliver reliable movement across regional, domestic, and international supply chains.",
            "By joining our fleet network, partners gain access to business opportunities, optimized route planning, improved utilization, transparent communication, and long-term collaboration. Our goal is to reduce idle vehicle time while increasing operational efficiency and customer satisfaction.",
            "We support multiple vehicle categories including mini trucks, containers, trailers, ODC movement units, and commercial freight carriers. Every onboarding process is structured to ensure quality, compliance, and service consistency.",
            "Whether you operate a single vehicle or manage an extensive transportation network, TRANZO enables scalable growth through technology-driven logistics support and a professional service environment.",
          ]} />
      </Section>
      <Section title="Fleet Joining Process" tone="white">
        <Steps items={joining.map((s) => ({ title: s.title, text: s.desc }))} />
      </Section>
      <Section title="Vehicle Fleet Specifications">
        <div className="mx-auto max-w-3xl overflow-x-auto rounded-2xl bg-white shadow-lg">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>{["Vehicle Type", "Capacity", "Usage"].map((h) => <th key={h} className="px-5 py-4">{h}</th>)}</tr>
            </thead>
            <tbody>
              {specs.map((row) => (
                <tr key={row[0]} className="border-b border-navy/10 text-navy">
                  {row.map((cell) => <td key={cell} className="px-5 py-3">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <CallToAction title="Own a Truck or a Fleet?" text="Share your vehicle details with our onboarding team." />
    </main>
  );
}
