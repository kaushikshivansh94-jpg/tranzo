import Link from "next/link";
import {
Plane,
Train,
Truck,
Ship,
Globe,
Shield,
Clock,
Phone
} from "lucide-react";

export default function Multimodal(){

const offers=[

{
icon:Plane,
title:"Air Transportation",

desc:
"Air transportation enables rapid movement for time sensitive shipments and global business requirements. Our logistics planning focuses on schedule efficiency, shipment visibility and reliable coordination. Through integrated operational management and responsive execution we support urgent transportation needs while maintaining consistency and business continuity across locations."
},

{
icon:Train,
title:"Rail Transportation",

desc:
"Rail logistics provides dependable large scale cargo movement with cost efficiency and structured execution. We support businesses through coordinated transportation planning and improved movement reliability. Rail services remain an important element in creating scalable and sustainable logistics experiences."
},

{
icon:Truck,
title:"Road Transportation",

desc:
"Road transportation creates flexibility and direct connectivity between locations. Through optimized routing and execution planning we provide responsive logistics movement designed for operational continuity and delivery confidence across changing requirements."
},

{
icon:Ship,
title:"Ocean Transportation",

desc:
"Ocean freight supports international trade and high volume cargo movement. Our coordinated planning and shipment visibility create dependable international transportation experiences while supporting cost control and scalable business growth."
}

]

return(

<main className="pt-[96px]">

{/* HERO */}

<section
className="
relative
h-[70vh]
overflow-hidden
"
>

<div
className="
absolute
inset-0
bg-[url('/services/multimodal.jpg')]
bg-cover
bg-center
"
/>

<div
className="
absolute
inset-0
bg-black/60
"
/>

<div
className="
relative
max-w-[1400px]
mx-auto
h-full
px-8
flex
items-center
"
>

<div>

<div
className="
text-6xl
font-bold
text-orange-500
tracking-[4px]
uppercase
mb-6
"
>

SERVICES
</div>

<h1
className="
text-orange-500
text-6xl
font-bold
mb-8
"
>

Multimodal Transportation

</h1>

<p
className="
text-white/90
max-w-[800px]
leading-9
"
>

Integrated transportation designed to connect movement
through multiple transport systems with reliability
and operational excellence.

</p>

</div>

</div>

</section>



{/* DESCRIPTION */}

<section
className="
py-28
bg-transparent
"
>

<div
className="
max-w-[1200px]
mx-auto
px-8
text-center
"
>

<h2
className="
text-5xl
font-bold
text-orange-500
mb-8
"
>

Seamless Movement Across Every Route

</h2>

<p
className="
text-white
leading-10
text-lg
"
>

Multimodal transportation combines multiple transportation
methods into one connected logistics experience.
Through integrated planning and coordinated execution
we improve flexibility reduce operational complexity
and create dependable movement across changing
business environments.

</p>

</div>

</section>




{/* FEATURE BLOBS */}

<section
className="
pb-32
bg-transparent
"
>

<div
className="
max-w-[1400px]
mx-auto
px-8
"
>

<div
className="
grid
md:grid-cols-2
xl:grid-cols-4
gap-8
"
>

{[
["Global Reach",Globe],
["Shipment Safety",Shield],
["Fast Execution",Clock],
["24×7 Support",Phone]

].map(([title,Icon]:any)=>(

<div

key={title}

className="
group

rounded-full

aspect-square

bg-orange-200

shadow

flex

items-center

justify-center

text-center

hover:bg-orange-500

transition
"
>

<div>

<Icon
size={60}
className="
mx-auto
mb-6
text-orange-500
group-hover:text-white
"
/>

<div
className="
text-2xl
font-bold
group-hover:text-white
"
>

{title}

</div>

</div>

</div>

))

}

</div>

</div>

</section>




{/* CONTACT */}

<section
className="
py-24
"
>

<div
className="
max-w-[1100px]
mx-auto
px-8
"
>

<div
className="
bg-orange-200

rounded-[40px]

p-12

text-center

text-orange-500
"
>

<h2
className="
text-5xl
font-bold
mb-8
"
>

Need Transportation Support?

</h2>

<p
className="
mb-10
text-black
"
>

Connect with our team and discover
integrated logistics solutions.

</p>

<Link

href="/contact"

className="
inline-block

bg-orange-200

px-8

py-5

rounded-full
"
>

Contact Team

</Link>

</div>

</div>

</section>




{/* WHAT WE OFFER */}

<section
className="
pb-32
"
>

<div
className="
max-w-[1400px]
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

<h2
className="
text-6xl
font-bold
text-orange-500
"
>

What We Offer

</h2>

</div>


<div
className="
grid
md:grid-cols-2
gap-8
"
>

{

offers.map((item)=>(

<div

key={item.title}

className="
bg-orange-200

rounded-[40px]

p-10

shadow

hover:-translate-y-2

transition
"
>

<item.icon
size={50}
className="
text-orange-500
mb-8
"
/>


<h3
className="
text-orange-500
text-3xl
font-bold
mb-6
"
>

{item.title}

</h3>


<p
className="
leading-10
text-black
"
>

{item.desc}

</p>

</div>

))

}

</div>

</div>

</section>

</main>

)

}