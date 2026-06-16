import Image from "next/image";
import Link from "next/link";

import {
Globe2,
Plane,
Ship,
FileCheck,
Package,
ArrowRight,
Phone,
TrendingUp
} from "lucide-react";

export default function FreightForwarding(){

const services=[

{
icon:Plane,
title:"Air Freight",
desc:
"Fast international cargo movement supporting time-sensitive transportation."
},

{
icon:Ship,
title:"Ocean Freight",
desc:
"Reliable global cargo coordination for scalable international movement."
},

{
icon:FileCheck,
title:"Custom Clearance",
desc:
"Documentation and compliance support for international trade."
},

{
icon:Package,
title:"Shipment Visibility",
desc:
"Connected monitoring improving shipment confidence."
}

]

return(

<main
className="
pt-[96px]

bg-gradient-to-b

from-orange-999

via-white

to-orange-200

overflow-hidden
"
>

{/* ROUTE GLOWS */}

<div className="
fixed
left-[10%]
top-[20%]

w-[350px]
h-[350px]

rounded-full

bg-blue-300/20

blur-3xl
"/>

<div className="
fixed
right-[10%]
bottom-[20%]

w-[280px]
h-[280px]

rounded-full

bg-orange-300/20

blur-3xl
"/>



{/* HERO */}

<section
className="
min-h-[90vh]
"
>

<div
className="
max-w-[1500px]

mx-auto

px-8

py-20
"
>

<div
className="
grid

lg:grid-cols-[1.2fr_1fr]

gap-16

items-center
"
>

<div>

<div
className="
uppercase

tracking-[2px]
text-5xl
font-bold

text-orange-500

mb-6
"
>

INTERNATIONAL FREIGHT

</div>


<h1
className="
text-2xl

font-bold

leading-tight

text-orange-500

mb-10
"
>

Global Connections.
Borderless Logistics.

</h1>


<p
className="
text-lg

leading-10

text-white

mb-10
"
>

TRANZO international freight forwarding
creates connected global movement through
air ocean customs and operational coordination.

Our integrated execution model improves
visibility planning and shipment confidence.

</p>



<div
className="
flex

gap-5

flex-wrap
"
>

<div
className="
bg-orange-500
text-white
font-bold
rounded-full

px-8

py-5

shadow
"
>

150+
Countries

</div>

<div
className="
bg-white

text-orange-500
font-bold

rounded-full

px-8

py-5
"
>

24×7
Tracking

</div>

</div>

</div>



<div
className="
relative
"
>

<Image

src="/services/frieght.jpg"

width={900}

height={900}

alt="Freight"

className="
rounded-[50px]

shadow-2xl
"
/>



<div
className="
absolute

top-6

right-6

bg-orange-200

backdrop-blur

rounded-[35px]

p-6
"
>

<Globe2
size={100}
className="
text-orange-500
bg-orange-200

mb-4
"
/>

Global
Network

</div>

</div>

</div>

</div>

</section>




{/* SERVICE CORRIDORS */}

<section
className="
py-32
"
>

<div
className="
max-w-[1450px]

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

What We Coordinate

</h2>

</div>



<div
className="
space-y-8
"
>

{

services.map((item)=>(

<div

key={item.title}

className="
bg-orange-200

backdrop-blur

rounded-[45px]

p-10

shadow

hover:translate-x-10

transition

flex

items-center

gap-10
"
>

<item.icon
size={60}
className="
text-orange-500
"
/>


<div>

<h3
className="
text-4xl
text-orange-500
font-bold

mb-4
"
>

{item.title}

</h3>


<p
className="
leading-9
font-bold
text-black
"
>

{item.desc}

</p>

</div>

</div>

))

}

</div>

</div>

</section>




{/* GLOBAL KPI */}

<section
className="
pb-32
"
>

<div
className="
max-w-[1450px]

mx-auto

px-8
"
>

<div
className="
rounded-[55px]

bg-gradient-to-r

from-blue-500

to-orange-500

text-orange-500

p-16
"
>

<div
className="
grid

md:grid-cols-4

gap-8
"
>

{[
"Shipment Visibility",
"Cross Border",
"Fast Processing",
"Documentation"

].map((item)=>(

<div
key={item}
>

<TrendingUp
size={50}
className="
mb-6

text-orange-400
"
/>

<h3
className="
text-2xl

font-bold
"
>

{item}

</h3>

</div>

))}

</div>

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
max-w-[1200px]

mx-auto

px-8
"
>

<div
className="
bg-orange-500

rounded-[45px]

text-white

p-16

flex

justify-between

items-center

flex-wrap

gap-8
"
>

<div>

<h2
className="
text-5xl

font-bold

mb-5
"
>

Ready For Global Movement?

</h2>

<p>

Connect with our freight specialists.

</p>

</div>


<Link

href="/contact"

className="
bg-white

text-black

px-8

py-5

rounded-full

flex

items-center

gap-3
"
>

<Phone/>

Contact

<ArrowRight/>

</Link>

</div>

</div>

</section>

</main>

)

}