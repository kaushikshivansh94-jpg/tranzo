import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { serviceLinks, PHONE_DISPLAY, PHONE_HREF, EMAIL, ADDRESS } from "../site";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about/who-we-are" },
  { name: "Our Branches", href: "/branches" },
  { name: "Fleet With Us", href: "/fleet-with-us" },
  { name: "Contact", href: "/contact" },
];
const title = "mb-5 text-lg font-bold text-saffron";

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white/80">
      <div className="truck-stripe" />
      <div className="mx-auto grid max-w-[1300px] gap-10 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Image src="/logo.png" width={220} height={60} alt="Tranzo" className="rounded-xl bg-white p-3" />
          <p className="mt-5 text-sm leading-7">Logistics solutions built for efficient transportation, warehousing and business growth.</p>
          <p lang="hi" className="mt-3 font-semibold text-[#ffc53d]">साथ चलें, साथ बढ़ें</p>
        </div>
        <div>
          <h3 className={title}>Quick Navigation</h3>
          <ul className="space-y-3 text-sm">
            {quickLinks.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-saffron">{l.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className={title}>Services</h3>
          <ul className="space-y-3 text-sm">
            {serviceLinks.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-saffron">{l.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className={title}>Contact</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3"><Phone size={18} className="shrink-0 text-saffron" /><a href={PHONE_HREF}>{PHONE_DISPLAY}</a></li>
            <li className="flex gap-3"><Mail size={18} className="shrink-0 text-saffron" /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li className="flex gap-3"><MapPin size={18} className="shrink-0 text-saffron" /><span>{ADDRESS}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-6 text-center text-sm text-white/60">
        <p>© 2026 TRANZO GLOBAL LOGISTICS. All Rights Reserved</p>
        <p className="mt-2">Developed and Maintained by CyBeR WoRlD</p>
      </div>
    </footer>
  );
}
