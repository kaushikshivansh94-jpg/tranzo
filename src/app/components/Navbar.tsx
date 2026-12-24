"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { aboutLinks, serviceLinks, PHONE_DISPLAY, PHONE_HREF } from "../site";

const groups = [
  { name: "About Us", links: aboutLinks },
  { name: "Services", links: serviceLinks },
];
const pages = [
  { name: "Our Branches", href: "/branches" },
  { name: "Fleet With Us", href: "/fleet-with-us" },
  { name: "Contact", href: "/contact" },
];
const item = "text-sm font-medium text-navy hover:text-saffron-dark";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-white shadow-md">
      <div className="truck-stripe" />
      <div className="mx-auto flex h-[74px] max-w-[1500px] items-center justify-between px-5 lg:px-8">
        <Link href="/" onClick={close}>
          <Image src="/logo.png" width={180} height={49} alt="Tranzo" priority />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          <Link href="/" className={item}>Home</Link>
          {groups.map((group) => (
            <div key={group.name} className="group relative flex h-[74px] items-center">
              <button type="button" className={`flex items-center gap-1 ${item}`}>
                {group.name} <ChevronDown size={15} />
              </button>
              <div className="invisible absolute left-0 top-full w-72 rounded-b-2xl border-t-4 border-saffron bg-white p-2 opacity-0 shadow-xl group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                {group.links.map((link) => (
                  <Link key={link.href} href={link.href} className={`block rounded-lg px-3 py-2 hover:bg-cream ${item}`}>
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          {pages.map((page) => (
            <Link key={page.href} href={page.href} className={item}>{page.name}</Link>
          ))}
          <a href={PHONE_HREF} className="flex items-center gap-2 rounded-full bg-saffron px-5 py-2.5 text-sm font-semibold text-white hover:bg-saffron-dark">
            <Phone size={15} /> {PHONE_DISPLAY}
          </a>
        </nav>

        <button type="button" className="p-2 text-navy lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="max-h-[calc(100dvh-80px)] overflow-y-auto border-t border-navy/10 bg-white px-5 py-4 lg:hidden">
          <Link href="/" onClick={close} className="block py-2 font-semibold text-navy">Home</Link>
          {groups.map((group) => (
            <details key={group.name} className="py-2">
              <summary className="cursor-pointer font-semibold text-navy">{group.name}</summary>
              {group.links.map((link) => (
                <Link key={link.href} href={link.href} onClick={close} className="block py-2 pl-4 text-sm text-navy">
                  {link.name}
                </Link>
              ))}
            </details>
          ))}
          {pages.map((page) => (
            <Link key={page.href} href={page.href} onClick={close} className="block py-2 font-semibold text-navy">
              {page.name}
            </Link>
          ))}
          <a href={PHONE_HREF} className="mt-3 block rounded-full bg-saffron py-3 text-center font-semibold text-white">
            Call {PHONE_DISPLAY}
          </a>
        </nav>
      )}
    </header>
  );
}
