"use client";

import Image from "next/image";
import Link from "next/link";

import {
Phone,
Mail,
MapPin
} from "lucide-react";

const quickLinks=[

{
name:"Home",
link:"/"
},

{
name:"About Us",
link:"/about/who-we-are"
},

{
name:"Services",
link:"/services/multimodal"
},

{
name:"Our Branches",
link:"/branches"
},

{
name:"Fleet With Us",
link:"/fleet-with-us"
},

{
name:"Contact",
link:"/contact"
}

]

const serviceLinks=[

{
name:"Multimodal Transportation",
link:"/services/multimodal"
},

{
name:"Road Transportation",
link:"/services/road"
},

{
name:"Warehousing Solution",
link:"/services/warehouse"
},

{
name:"3PL & Inventory",
link:"/services/3pl"
},

{
name:"4PL Logistics",
link:"/services/4pl"
},

{
name:"Project Cargo",
link:"/services/project"
}

]

export default function Footer(){

return(

<footer
className="
bg-black
text-white
"
>

<div
className="
max-w-[1500px]

mx-auto

px-8

py-24
"
>

<div
className="
grid

lg:grid-cols-4

gap-14
"
>

{/* LOGO */}

<div>

<Image

src="/logo.png"

width={220}

height={68}

alt="Tranzo"

className="
mb-8
rounded-xl
bg-white
p-3
"
/>


<p
className="
text-gray-300

leading-8
"
>

Premium logistics solutions built for
efficient transportation warehousing
and business growth.

</p>


<div
className="
flex

gap-4

mt-8
"
>
</div>
</div>



{/* QUICK MENU */}

<div>

<h3
className="
text-2xl

font-bold

mb-8

text-orange-500
"
>

Quick Navigation

</h3>


<div
className="
space-y-5
"
>

{

quickLinks.map((item)=>(

<Link

key={item.name}

href={item.link}

className="
block

hover:text-orange-400
"
>

{item.name}

</Link>

))

}

</div>

</div>




{/* SERVICES */}

<div>

<h3
className="
text-2xl

font-bold

mb-8

text-orange-500
"
>

Services

</h3>


<div
className="
space-y-5
"
>

{

serviceLinks.map((item)=>(

<Link

key={item.name}

href={item.link}

className="
block

hover:text-orange-400
"
>

{item.name}

</Link>

))

}

</div>

</div>




{/* CONTACT */}

<div>

<h3
className="
text-2xl

font-bold

mb-8

text-orange-500
"
>

Contact

</h3>


<div
className="
space-y-6
"
>

<div
className="
flex
gap-4
"
>

<Phone/>

<div>

+91 7060234005

</div>

</div>



<div
className="
flex
gap-4
"
>

<Mail/>

<div>

info@tranzoglobal.com

</div>

</div>



<div
className="
flex
gap-4
"
>

<MapPin/>

<div>

OFFICE NO.959, BUILDING NO.4, B.L SURI CHAMBER, CHAWRI BAZAR, DELHI-110006

</div>

</div>

</div>

</div>

</div>

</div>



<div
className="
border-t

border-white/10
"
>

<div
className="
max-w-[1500px]

mx-auto

px-8

py-8

text-center

text-gray-400
"
>

© 2026 TRANZO GLOBAL LOGISTICS. All Rights Reserved

</div>

<div 
className="
max-w-[1500px]

mx-auto

px-8

py-8

text-center

text-gray-400
"
>

Developed and Maintained by CyBeR WoRlD

</div>

</div>

</footer>

)

}