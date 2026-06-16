"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const services = [
    "Multimodal Transportation",
    "Road Transportation",
    "Warehousing Solution",
    "3PL & Inventory Management",
    "4PL & In-plant Logistics",
    "ODC / Project Cargo",
    "Port Management",
    "International Freight Forwarding",
  ];

  return (
    <>
      {/* NAVBAR */}

      <header className="fixed top-0 left-0 w-full bg-orange-200 shadow-md z-40">

        <div className="max-w-[1600px] mx-auto">

          <div className="h-[80px] px-6 lg:px-8 flex items-center justify-between">

            {/* LOGO */}

            <Link
              href="/"
              className="flex items-center gap-4"
            >

              <Image
                src="/logo.jpg"
                width={150}
                height={150}
                alt="Tranzo"
                priority
              />

            
            </Link>


            {/* DESKTOP */}

            <nav className="hidden lg:flex items-center gap-10">


              <Link
                href="/"
                className="hover:text-orange-500"
              >
                Home
              </Link>


              {/* ABOUT */}

              <div
                className="
                relative
                group
                h-[96px]
                flex
                items-center
              "
              >

                <button
                  className="
                  flex
                  items-center
                  gap-2
                  hover:text-orange-500
                "
                >

                  About Us

                  <ChevronDown size={16} />

                </button>


                <div
                 className="
absolute
top-full
left-1/2
-translate-x-1/2
mt-4
hidden
group-hover:block
w-[360px]
bg-orange-200
backdrop-blur-xl
rounded-3xl
shadow-2xl
w-[800px]
p-6
z-50
whitespace-nowrap
"
                >

                  <Link
                    href="/about/who-we-are"
                    className="
block
w-full
px-4
py-3
rounded-xl
text-white
hover:bg-orange-500/20
transition
"
                  >
                    Who we are
                  </Link>


                  <Link
                    href="/about/message-management"
                    className="
block
w-full
px-4
py-3
rounded-xl
text-white
hover:bg-orange-500/20
transition
"
                  >
                    Message from Management
                  </Link>

                </div>

              </div>



              {/* SERVICES */}

              <div
                className="
                relative
                group
                h-[96px]
                flex
                items-center
              "
              >

                <button
                  className="
                  flex
                  items-center
                  gap-2
                  hover:text-orange-500
                "
                >

                  Services

                  <ChevronDown size={16} />

                </button>


                <div
                className="
absolute
top-full
left-1/2
-translate-x-1/2
mt-4
hidden
group-hover:block
w-[360px]
bg-orange-200
backdrop-blur-xl
rounded-3xl
shadow-2xl
w-[400px]
p-6
z-50
whitespace-nowrap
"
>

<Link
href="/services/multimodal"
className="
block
w-full
px-4
py-3
rounded-xl
text-white
hover:bg-orange-500/20
transition
">
Multimodal Transportation
</Link>

<Link
href="/services/road"
className="
block
w-full
px-4
py-3
rounded-xl
text-white
hover:bg-orange-500/20
transition
">
Road Transportation
</Link>

<Link
href="/services/warehouse"
className="
block
w-full
px-4
py-3
rounded-xl
text-white
hover:bg-orange-500/20
transition
">
Warehousing Solution
</Link>

<Link
href="/services/3pl"
className="
block
w-full
px-4
py-3
rounded-xl
text-white
hover:bg-orange-500/20
transition
">
3PL & Inventory Management
</Link>

<Link
href="/services/4pl"
className="
block
w-full
px-4
py-3
rounded-xl
text-white
hover:bg-orange-500/20
transition
">
4PL & In-plant Logistics
</Link>

<Link
href="/services/project"
className="
block
w-full
px-4
py-3
rounded-xl
text-white
hover:bg-orange-500/20
transition
">
ODC / Project Cargo
</Link>

<Link
href="/services/port"
className="
block
w-full
px-4
py-3
rounded-xl
text-white
hover:bg-orange-500/20
transition
">
Port Management
</Link>

<Link
href="/services/freight"
className="
block
w-full
px-3
py-3
rounded-xl
text-white
hover:bg-orange-500/20
transition
">
International Freight Forwarding
</Link>

</div>
              </div>


              <Link
                href="/branches"
                className="hover:text-orange-500"
              >
                Our Branches
              </Link>


              <Link
                href="/fleet-with-us"
                className="hover:text-orange-500"
              >
                Fleet With Us
              </Link>


              <Link
                href="/contact"
                className="hover:text-orange-500"
              >
                Contact
              </Link>

            </nav>



            {/* MOBILE */}

            <button
              className="lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >

              {
                mobileOpen
                  ?
                  <X size={20} />
                  :
                  <Menu size={20} />
              }

            </button>

          </div>

        </div>

      </header>



      {/* MOBILE MENU */}

      <div
        className={`
        fixed
        top-[96px]
        left-10
        w-full
        bg-orange-300
        z-20
        overflow-auto
        transition-all
        duration-500

        ${
          mobileOpen
            ? "h-[calc(100vh-96px)]"
            : "h-0"
        }
      `}
      >

        <div className=" text-2xl p-8 space-y-7 font-semibold">

          <Link href="/" >
            Home
          </Link>
</div>

          <div>

            <h3 className="p-8 font-semibold">
              About Us
            </h3>

            <div className="pl-5 pt-4 space-y-4">

              <Link href="/about/who-we-are">
                Who we are
              </Link>
                
                <div className="p-1 space-y-1"></div>

              <Link href="/about/message-management">
                Message from Management
              </Link>

                 
            </div>

          </div>


          <div>

            <h3 className=" p-8 font-semibold">
              Services
            </h3>

              

            <div className="pl-5 pt-4 space-y-4">

              <a href="/services/multimodal">Multimodal Transportation</a>
                <div className="p-1 space-y-1"></div>

<a href="/services/road">
Road Transportation
</a>
                <div className="p-1 space-y-1"></div>

<a href="/services/warehouse">
Warehousing Solution
</a>
                <div className="p-1 space-y-1"></div>

<a href="/services/inventory">
Inventory Management
</a>
                <div className="p-1 space-y-1"></div>

<a href="/services/logistics">
4PL & In-plant Logistics
</a>
                <div className="p-1 space-y-1"></div>

<a href="/services/cargo">
ODC / Project Cargo
</a>
                <div className="p-1 space-y-1"></div>

<a href="/services/freight">
International Freight
</a>
 


              ))

            </div>


          </div>

                <div className="text-2xl p-8 space-y-3 font-semibold">

          <Link href="/branches">
            Our Branches
          </Link>
</div>
                <div className="text-2xl p-8 space-y-3 font-semibold">

          <Link href="/fleet-with-us">
            Fleet With Us
          </Link>
</div>


                <div className="text-2xl p-8 space-y-3 font-semibold">

          <Link href="/contact">
            Contact
          </Link>
</div>
        </div>

      
    </>
  );
}