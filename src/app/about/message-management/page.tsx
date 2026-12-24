import { Briefcase, Handshake, Lightbulb, TrendingUp } from "lucide-react";
import PageBanner from "../../components/PageBanner";
import Prose from "../../components/Prose";
import { CardGrid, Section } from "../../components/Sections";

export const metadata = { title: "Message from Management | Tranzo Global Logistics" };

export default function MessageFromManagement() {
  return (
    <main>
      <PageBanner
        hindi="प्रबंधन का संदेश"
        title="Leadership That Creates Movement With Purpose"
        text="Together we move further. Together we build stronger."
        image="/services/road.jpg"
      />
      <Section title="Message from Management">
        <Prose paragraphs={[
            "At TRANZO, our vision extends beyond logistics execution. We believe meaningful growth begins with trust, operational discipline and the ability to adapt continuously to changing business environments. From the beginning, our objective has remained clear—to create dependable logistics experiences that help businesses move confidently and operate efficiently.",
            "Modern logistics demands more than transportation. It requires visibility, responsiveness and systems capable of supporting long-term business ambitions. Our management philosophy is built around these principles. Every shipment handled by our teams reflects responsibility. Every project reflects commitment. Every partnership represents an opportunity to create measurable value.",
            "Our leadership continues investing in service quality, process improvement and operational scalability. Through stronger coordination and execution excellence, we focus on building systems that remain reliable under changing conditions. We believe sustainable success is achieved through people, disciplined planning and customer confidence.",
            "As markets evolve, our commitment remains consistent. We will continue creating solutions that simplify movement, improve execution and strengthen operational performance. We encourage innovation, value accountability and support decisions that create long-term impact.",
            "TRANZO is not only building logistics infrastructure—we are creating connected experiences that support progress and strengthen business relationships. Our goal is to become a dependable logistics partner recognized for service quality, transparency and consistent delivery.",
            "Thank you for your trust and continued confidence. Together we move further. Together we build stronger. Together we create lasting growth.",
          ]} signature="Management Team, TRANZO GLOBAL LOGISTICS" />
      </Section>
      <Section title="Our Direction For The Future" tone="white" intro="Our focus remains centered on creating responsive logistics systems that support customer growth while maintaining service quality. By investing in people processes and continuous improvement we continue moving toward stronger operational outcomes.">
        <CardGrid items={[
          { icon: Briefcase, title: "Leadership", text: "Creating systems designed for long-term operational excellence." },
          { icon: Handshake, title: "Partnership", text: "Building dependable relationships through trust." },
          { icon: TrendingUp, title: "Growth", text: "Supporting scalable logistics and business expansion." },
          { icon: Lightbulb, title: "Innovation", text: "Driving improvement through intelligent execution." },
        ]} />
      </Section>
    </main>
  );
}
