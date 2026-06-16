"use client";

import Link from "next/link";

import {
Phone,
Mail,
MessageCircle,
Globe
} from "lucide-react";

const contacts=[

{
icon:Phone,
title:"Call Us",
value:"+91 70602 34005",
link:"tel:+91706024005"
},

{
icon:Mail,
title:"Email",
value:"info@tranzoglobal.com",
link:"mailto:info@tranzoglobal.com"
},

{
icon:MessageCircle,
title:"WhatsApp",
value:"Chat Instantly",
link:"https://wa.me/917060234005"
}

]

const socials=[

{
icon:Globe,
name:"Website",
link:"www.tranzoglobal.com"
}

]

export default function ContactConnect(){

return(

<section
className="
bg-transparent
from-orange-500
to-white

py-32
"
>

<div
className="
max-w-[1500px]

mx-auto

px-8
"
>

<div
className="
text-center

mb-20
"
>

<div
className="
uppercase

tracking-[16px]

text-orange-500

mb-6
"
>

CONTACT

</div>


<h2
className="
text-6xl

lg:text-8xl

font-bold

text-orange-500

mb-6
"
>

Stay Connected With TRANZO

</h2>


<p
className="
text-white

max-w-[900px]

mx-auto
"
>

Connect instantly through phone email WhatsApp
or follow our latest updates online.

</p>

</div>



<div
className="
grid

lg:grid-cols-3

gap-8

mb-20
"
>

{

contacts.map((item)=>(

<Link

key={item.title}

href={item.link}

className="
group

relative

overflow-hidden

rounded-[35px]

bg-orange-200

p-10

shadow

hover:-translate-y-3

transition
"
>

<div
className="
absolute

inset-0

bg-orange-500

translate-y-full

group-hover:translate-y-0

transition
"
/>


<div className="relative z-10">

<item.icon

size={50}

className="
text-orange-500

group-hover:text-white

mb-8

transition
"
/>


<div
className="
text-4xl

font-bold

mb-4

group-hover:text-white
"
>

{item.title}

</div>


<div
className="
text-orange-500

group-hover:text-white
"
>

{item.value}

</div>

</div>

</Link>

))

}

</div>




<div
className="
bg-orange-200

rounded-[40px]

p-10

shadow-xl
"
>

<div
className="
text-center

mb-10
"
>

<h3
className="
text-4xl

font-bold

text-orange-500

mb-4
"
>

Follow Our Journey

</h3>

<p className="text-orange-600">

Stay updated across all platforms.

</p>

</div>



<div
className="
flex

justify-center

gap-6

flex-wrap
"
>

{

socials.map((item)=>(

<Link

key={item.name}

href={item.link}

className="
w-20

h-20

rounded-full

bg-orange-300

hover:bg-orange-600

transition

flex

items-center

justify-center
"
>

<item.icon
size={40}
/>

</Link>

))

}

</div>

</div>

</div>

</section>

)

}