import { Truck, Clock3, Boxes, Globe2, ShieldCheck, ChartColumn, Check } from "lucide-react";
import Heading from "./Heading";

const highlights = [
  { icon: Truck, value: "98%", title: "On-time Execution" },
  { icon: Clock3, value: "24×7", title: "Operational Support" },
  { icon: Boxes, value: "99%", title: "Inventory Accuracy" },
  { icon: Globe2, value: "120+", title: "Connected Destinations" },
  { icon: ShieldCheck, value: "100%", title: "Secure Movement Process" },
  { icon: ChartColumn, value: "94%", title: "Client Retention" },
];

const points = [
  "Integrated transportation planning",
  "Scalable warehousing systems",
  "Real-time operational visibility",
  "Dedicated support structure",
  "Flexible logistics execution",
  "Inventory coordination",
];

export default function WhyChooseUs() {
  return (
    <section className="bg-navy py-24">
      <div className="mx-auto max-w-[1300px] px-5 lg:px-8">
        <Heading light hindi="भरोसे की वजह" title="Logistics Built Around Reliability" text="Reliable execution, smart movement, warehouse excellence and scalable logistics." />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-6">
          {highlights.map((h) => (
            <div key={h.title} className="rounded-2xl border border-white/15 bg-white/5 p-5 text-center">
              <h.icon className="mx-auto text-saffron" size={30} />
              <div className="mt-3 text-3xl font-extrabold text-white">{h.value}</div>
              <div className="mt-1 text-sm text-white/75">{h.title}</div>
            </div>
          ))}
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-3 text-white">
              <span className="rounded-full bg-leaf p-1"><Check size={16} /></span> {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
