import Link from "next/link";
import {
Truck,
Route,
Clock3,
Shield,
Package,
MoveRight
} from "lucide-react";

export default function RoadTransportation(){

const services=[

{
title:"FTL Transportation",

desc:
"Full Truck Load transportation is designed for businesses requiring dedicated vehicle capacity and direct movement. FTL improves transit consistency, shipment handling and operational control while supporting high volume logistics requirements."
},

{
title:"PTL Transportation",

desc:
"Part Truck Load transportation creates flexibility by consolidating shipments while maintaining dependable delivery performance and cost efficiency across business operations."
},

{
title:"Express Delivery",

desc:
"Express logistics supports time-sensitive cargo movement with optimized routing and responsive operational execution for improved delivery speed."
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

bg-[url('/services/road.jpg')]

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

px-8

h-full

flex

items-center
"
>

<div>

<div
className="
text-orange-500
text-6xl
font-bold

tracking-[3px]

uppercase

mb-6
"
>

ROAD TRANSPORTATION

</div>


<h1
className="
text-orange-500

text-4xl

font-bold

mb-8
"
>

Reliable Movement Across Every Route

</h1>


<p
className="
text-white

max-w-[800px]

leading-9
"
>

Flexible transportation designed for
business continuity faster movement
and dependable execution.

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
max-w-[1000px]

mx-auto

px-8

grid

lg:grid-cols-[1fr_2fr]

gap-20

items-center
"
>

{/* FLOATING BLOB */}

<div>

<div
className="
rounded-full

aspect-square

bg-orange-500

text-white

shadow-2xl

flex

items-center

justify-center

p-12

hover:scale-105

transition
"
>

<div className="text-center">

<Truck
size={70}
className="mx-auto mb-8"
/>

<div
className="
text-5xl
font-bold
mb-4
"
>

150+

</div>

<div
className="
text-2xl
font-semibold
mb-6
"
>

Fleet Capability

</div>

<div>

Connected movement and scalable transport execution.

</div>

</div>

</div>

</div>



{/* RIGHT */}

<div>

<h2
className="
text-5xl

font-bold

text-orange-500

mb-8
"
>

Road Transportation Excellence

</h2>


<p
className="
leading-10

text-white
"
>

Road transportation remains one of the
most flexible logistics solutions for
modern business operations.

TRANZO supports transportation
requirements through route planning
shipment coordination and operational
visibility.

By combining structured execution
with responsive support we create
dependable movement experiences
that support operational continuity.

</p>

</div>

</div>

</section>




{/* WHAT WE OFFER */}

<section
className="
bg-transparent

py-32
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

md:grid-cols-3

gap-8
"
>

{

services.map((item)=>(

<div

key={item.title}

className="
bg-orange-200

rounded-[35px]

p-10

shadow

hover:-translate-y-3

transition
"
>

<Package
size={50}
className="
text-orange-500

mb-8
"
/>


<h3
className="
text-3xl
text-orange-500

font-bold

mb-8
"
>

{item.title}

</h3>


<p
className="
leading-9

text-white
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




{/* SPECIFICATIONS */}

<section
className="
py-32
"
>

<div
className="
max-w-[1300px]

mx-auto

px-8
"
>

<h2
className="
text-5xl

font-bold

text-center

mb-20

text-orange-500
"
>

Fleet Specifications

</h2>


<div
className="
grid

md:grid-cols-2

gap-8
"
>

{[
[
"Nationwide Coverage",
Route
],

[
"Fast Dispatch",
Clock3
],

[
"Shipment Security",
Shield
],

[
"Flexible Capacity",
Truck
]

].map(([title,Icon]:any)=>(

<div

key={title}

className="
bg-orange-200

rounded-[35px]

p-10

shadow

hover:bg-orange-500

group

transition
"
>

<Icon
size={50}
className="
text-orange-500

group-hover:text-white

mb-8
"
/>


<h3
className="
text-3xl
text-orange-500

font-bold

group-hover:text-white
"
>

{title}

</h3>

</div>

))

}

</div>

</div>

</section>




{/* CONTACT */}

<section
className="
pb-32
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

text-gray-500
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


<Link

href="/contact"

className="
inline-flex

items-center

gap-4

bg-orange-200
text-orange-500
text-3xl
font-bold

px-8

py-5

rounded-full
"
>

Contact Team

<MoveRight/>

</Link>

</div>

</div>

</section>

</main>

)

}