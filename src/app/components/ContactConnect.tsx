import { Phone, Mail, MessageCircle } from "lucide-react";
import Heading from "./Heading";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF, EMAIL } from "../site";

const contacts = [
  { icon: Phone, title: "Call Us", value: PHONE_DISPLAY, href: PHONE_HREF },
  { icon: Mail, title: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: MessageCircle, title: "WhatsApp", value: "Chat instantly", href: WHATSAPP_HREF },
];

export default function ContactConnect() {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-[1100px] px-5 lg:px-8">
        <Heading hindi="हमसे जुड़ें" title="Stay Connected With TRANZO" text="Tell us what needs to move, from where and to where." />
        <div className="grid gap-6 md:grid-cols-3">
          {contacts.map((c) => (
            <a key={c.title} href={c.href} className="rounded-2xl border-b-4 border-saffron bg-white p-8 text-center shadow-lg hover:-translate-y-2 hover:shadow-2xl">
              <c.icon className="mx-auto text-saffron" size={38} />
              <div className="mt-4 text-xl font-bold text-navy">{c.title}</div>
              <div className="mt-2 text-sm text-slate-600">{c.value}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
