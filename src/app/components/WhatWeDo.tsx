import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Boxes, Factory, Weight, Globe2 } from "lucide-react";
import Heading from "./Heading";

const featured = [
  { title: "Multimodal Transportation", img: "/services/multimodal.jpg", desc: "Integrated transport systems delivering flexible movement and reliable execution.", href: "/services/multimodal" },
  { title: "Road Transportation", img: "/services/road.jpg", desc: "Efficient road logistics supporting continuity and shipment visibility.", href: "/services/road" },
  { title: "Warehousing Solution", img: "/services/warehouse.jpg", desc: "Modern storage environments improving inventory flow and efficiency.", href: "/services/warehouse" },
  { title: "Port Management", img: "/services/port.jpg", desc: "Optimized cargo operations improving shipment movement and turnaround.", href: "/services/port" },
];

const more = [
  { title: "3PL & Inventory Management", icon: Boxes, desc: "Simplified inventory and fulfilment operations.", href: "/services/3pl" },
  { title: "4PL & In-plant Logistics", icon: Factory, desc: "Logistics management built into your business operations.", href: "/services/4pl" },
  { title: "ODC / Project Cargo", icon: Weight, desc: "Over-dimensional and heavy cargo with controlled execution.", href: "/services/project" },
  { title: "International Freight Forwarding", icon: Globe2, desc: "Cross-border shipment coordination and documentation.", href: "/services/freight" },
];

export default function WhatWeDo() {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-[1300px] px-5 lg:px-8">
        <Heading hindi="हमारी सेवाएँ" title="What We Move, and How" text="Integrated logistics solutions helping businesses move faster with reliable transportation and execution." />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {featured.map((s) => (
            <Link key={s.href} href={s.href} className="group overflow-hidden rounded-2xl bg-white shadow-lg hover:-translate-y-2 hover:shadow-2xl">
              <div className="relative h-48">
                <Image src={s.img} alt="" fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="border-t-4 border-saffron p-6">
                <h3 className="text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{s.desc}</p>
                <span className="mt-4 flex items-center gap-2 text-sm font-semibold text-saffron-dark">Learn more <ArrowRight size={16} /></span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {more.map((s) => (
            <Link key={s.href} href={s.href} className="rounded-2xl border border-navy/10 bg-white p-6 hover:-translate-y-2 hover:border-saffron hover:shadow-xl">
              <s.icon className="text-saffron" size={34} />
              <h3 className="mt-4 font-bold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{s.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
