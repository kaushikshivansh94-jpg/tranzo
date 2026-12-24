"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_HREF } from "../site";

const slides = [
  { hindi: "भारत की रफ़्तार, आपका भरोसा", title: "Moving India's Cargo, City to City", text: "Road and multimodal transport with dependable execution for your business.", cta: "Road Transportation", href: "/services/road" },
  { hindi: "हर माल, सही मंज़िल", title: "Complete Freight Services by Road, Air & Ocean", text: "Domestic and international transport solutions tailored for every business.", cta: "Our Services", href: "/services/multimodal" },
  { hindi: "सुरक्षित भंडारण, समय पर वितरण", title: "Smart Warehousing for Growing Businesses", text: "Modern warehousing and inventory operations designed for speed and efficiency.", cta: "Warehousing", href: "/services/warehouse" },
  { hindi: "साथ चलें, साथ बढ़ें", title: "Moving Together, Growing Together", text: "Our logistics specialists are ready to support your transportation needs.", cta: "Contact Us", href: "/contact" },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setCurrent((current + 1) % slides.length), 7000);
    return () => clearTimeout(timer);
  }, [current]);

  const slide = slides[current];

  return (
    <section className="relative flex min-h-[640px] items-center overflow-hidden pt-20 lg:min-h-screen">
      <video autoPlay muted loop playsInline preload="auto" className="absolute inset-0 h-full w-full object-cover">
        <source src="/videos/slide2.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/80 to-navy-deep/20" />

      <div className="relative mx-auto w-full max-w-[1300px] px-5 py-20 lg:px-8">
        <p lang="hi" className="text-lg font-semibold text-[#ffc53d] md:text-2xl">{slide.hindi}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight text-white md:text-6xl">{slide.title}</h1>
        <p className="mt-5 max-w-xl text-lg text-white/85">{slide.text}</p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link href={slide.href} className="rounded-full bg-saffron px-8 py-4 font-semibold text-white hover:bg-saffron-dark">{slide.cta}</Link>
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border-2 border-white/70 px-8 py-4 font-semibold text-white hover:bg-white hover:text-navy">
            <MessageCircle size={18} /> Get a Quote on WhatsApp
          </a>
        </div>
        <div className="mt-12 flex gap-3">
          {slides.map((s, i) => (
            <button key={s.href} type="button" aria-label={`Slide ${i + 1}`} aria-current={current === i} onClick={() => setCurrent(i)}
              className={`h-2 rounded-full ${current === i ? "w-10 bg-saffron" : "w-5 bg-white/50"}`} />
          ))}
        </div>
      </div>
      <div className="truck-stripe absolute inset-x-0 bottom-0" />
    </section>
  );
}
