import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageBanner from "../components/PageBanner";
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "../site";

export const metadata = { title: "Contact | Tranzo Global Logistics" };

const cards = [
  { icon: Phone, title: "Phone", value: PHONE_DISPLAY, href: PHONE_HREF },
  { icon: Mail, title: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: MessageCircle, title: "WhatsApp", value: "Chat on WhatsApp", href: WHATSAPP_HREF },
  { icon: MapPin, title: "Office", value: ADDRESS, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}` },
];

export default function ContactPage() {
  return (
    <main>
      <PageBanner
        hindi="संपर्क करें"
        title="Let's Connect"
        text="Reach our logistics team for transportation support and business inquiries."
        image="/services/road.jpg"
      />
      <section className="bg-cream py-20">
        <div className="mx-auto grid max-w-[1200px] gap-6 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {cards.map((c) => (
            <a key={c.title} href={c.href} className="rounded-2xl border-b-4 border-saffron bg-white p-7 text-center shadow-lg hover:-translate-y-2 hover:shadow-2xl">
              <c.icon className="mx-auto text-saffron" size={36} />
              <h2 className="mt-4 text-xl font-bold text-navy">{c.title}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-600 [overflow-wrap:anywhere]">{c.value}</p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
