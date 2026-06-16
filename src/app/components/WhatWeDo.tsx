"use client";

import Link from "next/link";

const services = [

{
title:"Multimodal Transportation",
desc:
"Integrated transport systems delivering flexible movement and reliable execution globally.",
points:[
"Flexible Routing",
"Faster Delivery",
"Scalable Operations"
],
link:"/services/multimodal"
},

{
title:"Road Transportation",
desc:
"Efficient road logistics supporting operational continuity and shipment visibility.",
points:[
"Wide Coverage",
"Rapid Dispatch",
"Safe Movement"
],
link:"/services/road"
},

{
title:"Warehousing Solution",
desc:
"Modern storage environments improving inventory flow and business efficiency.",
points:[
"Secure Storage",
"Inventory Visibility",
"Flexible Capacity"
],
link:"/services/warehouse"
},

{
title:"3PL & Inventory Management",
desc:
"Third party logistics built to simplify inventory and fulfillment operations.",
points:[
"Inventory Control",
"Order Support",
"Smart Coordination"
],
link:"/services/3pl"
},

{
title:"4PL & In-plant Logistics",
desc:
"Complete logistics management integrated directly into business operations.",
points:[
"Process Planning",
"Integrated Execution",
"End To End Support"
],
link:"/services/4pl"
},

{
title:"ODC / Project Cargo",
desc:
"Special cargo transportation with reliable planning and controlled execution.",
points:[
"Heavy Cargo",
"Safe Handling",
"Project Support"
],
link:"/services/project"
},

{
title:"Port Management",
desc:
"Optimized cargo operations improving shipment movement and efficiency.",
points:[
"Cargo Handling",
"Fast Turnaround",
"Port Visibility"
],
link:"/services/port"
},

{
title:"International Freight Forwarding",
desc:
"Global shipment coordination creating dependable international logistics.",
points:[
"Global Reach",
"Documentation",
"Cross Border"
],
link:"/services/freight"
}

];

export default function WhatWeDo(){

return(

<section
className="
bg-black-to-b
from-white
to-orange-50
py-28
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
tracking-[18px]
text-orange-500
mb-5
"
>

WHAT WE DO

</div>

<h2
className="
text-5xl
lg:text-6xl
font-bold
text-orange-600
mb-6
"
>

Solutions Built For Modern Logistics

</h2>

<p
className="
max-w-[850px]
mx-auto
text-white-600
leading-8
"
>

Integrated logistics solutions helping businesses move
faster with reliable transportation and execution.

</p>

</div>



<div
className="
grid
md:grid-cols-2
xl:grid-cols-4
gap-8
"
>

{

services.map((service)=>(

<div

key={service.title}

className="
group

bg-orange-200

rounded-[35px]

p-8

shadow-lg

hover:-translate-y-3

hover:shadow-2xl

transition
"
>

<div
className="
w-16

h-16

rounded-full

bg-orange-100

mb-8

flex

items-center

justify-center

group-hover:bg-orange-500

transition
"
>

<div
className="
w-8

h-8

rounded-full

bg-orange-500

group-hover:bg-white
"
/>

</div>



<h3
className="
text-2xl

font-bold

text-[#17335D]

mb-5
"
>

{service.title}

</h3>



<p
className="
text-gray-600

leading-8

mb-8
"
>

{service.desc}

</p>



<div
className="
text-black
space-y-4

mb-10
"
>

{

service.points.map((point)=>(

<div

key={point}

className="
flex

items-center

gap-3
"
>

<span
className="
w-6
h-6

rounded-full

bg-orange-500

text-white

flex 

items-center

justify-center

text-white
"
>

✓

</span>

{point}

</div>

))

}

</div>



<Link

href={service.link}

className="
inline-flex

items-center

justify-center

px-8

py-4

rounded-full

bg-orange-500

text-white

hover:bg-gray-500

transition
"
>

Learn More

</Link>

</div>

))

}

</div>

</div>

</section>

)

}