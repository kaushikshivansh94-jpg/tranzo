import Link from "next/link";
import { Check, Phone, MessageCircle, type LucideIcon } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "../site";

export type Card = { icon: LucideIcon; title: string; text?: string };

export function Section({ title, intro, tone = "cream", children }: {
  title: string; intro?: string; tone?: "cream" | "white" | "navy"; children?: React.ReactNode;
}) {
  const navy = tone === "navy";
  const bg = { cream: "bg-cream", white: "bg-white", navy: "bg-navy" }[tone];
  return (
    <section className={`${bg} py-16 md:py-20`}>
      <div className="mx-auto max-w-[1200px] px-5 lg:px-8">
        <h2 className={`text-center text-3xl font-extrabold md:text-4xl ${navy ? "text-white" : "text-navy"}`}>{title}</h2>
        <div className="road-line mx-auto mt-4" />
        {intro && <p className={`mx-auto mt-6 max-w-3xl text-center leading-8 ${navy ? "text-white/80" : "text-slate-600"}`}>{intro}</p>}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}

export function CardGrid({ items }: { items: Card[] }) {
  return (
    <div className="flex flex-wrap justify-center gap-5">
      {items.map((c) => (
        <div key={c.title} className="w-full rounded-2xl border-t-4 border-saffron bg-white p-7 shadow-lg sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]">
          <c.icon className="text-saffron" size={36} />
          <h3 className="mt-4 text-lg font-bold text-navy">{c.title}</h3>
          {c.text && <p className="mt-2 text-sm leading-7 text-slate-600">{c.text}</p>}
        </div>
      ))}
    </div>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-3 rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm font-medium text-navy">
          <span className="rounded-full bg-leaf p-1 text-white"><Check size={14} /></span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Steps({ items }: { items: { title: string; text?: string }[] }) {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((step, i) => (
        <li key={step.title} className="rounded-2xl bg-white p-6 shadow-lg">
          <span className="text-3xl font-extrabold text-saffron">0{i + 1}</span>
          <h3 className="mt-3 font-bold text-navy">{step.title}</h3>
          {step.text && <p className="mt-2 text-sm leading-7 text-slate-600">{step.text}</p>}
        </li>
      ))}
    </ol>
  );
}

export function Stats({ items }: { items: [string, string][] }) {
  return (
    <dl className="mt-8 flex flex-wrap gap-4">
      {items.map(([value, label]) => (
        <div key={label} className="rounded-2xl border border-white/20 bg-white/10 px-6 py-4">
          <dt className="text-sm text-white/80">{label}</dt>
          <dd className="text-3xl font-extrabold text-white">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CallToAction({ title, text }: { title: string; text?: string }) {
  return (
    <section className="bg-saffron py-14 text-center text-white">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="text-3xl font-extrabold">{title}</h2>
        {text && <p className="mt-3">{text}</p>}
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="rounded-full bg-navy px-8 py-3.5 font-semibold hover:bg-navy-deep">Contact Team</Link>
          <a href={PHONE_HREF} className="flex items-center gap-2 rounded-full bg-white px-8 py-3.5 font-semibold text-navy">
            <Phone size={17} /> {PHONE_DISPLAY}
          </a>
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border-2 border-white px-8 py-3 font-semibold">
            <MessageCircle size={17} /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
