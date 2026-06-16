"use client";

import {
Truck,
Clock3,
Boxes,
Globe2,
ShieldCheck,
ChartColumn
} from "lucide-react";

const highlights=[

{
icon:Truck,
title:"Fast Transportation",
value:"98%",
desc:"On-time shipment execution"
},

{
icon:Clock3,
title:"Response Time",
value:"24×7",
desc:"Dedicated operational support"
},

{
icon:Boxes,
title:"Inventory Accuracy",
value:"99%",
desc:"Warehouse precision"
},

{
icon:Globe2,
title:"Coverage",
value:"120+",
desc:"Connected destinations"
},

{
icon:ShieldCheck,
title:"Shipment Safety",
value:"100%",
desc:"Secure movement process"
},

{
icon:ChartColumn,
title:"Client Retention",
value:"94%",
desc:"Long-term partnerships"
}

]

export default function WhyChooseUs(){

return(

<section
className="
bg-transparent
py-32
overflow-hidden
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

WHY CHOOSE US

</div>

<h2
className="
text-5xl
lg:text-6xl
font-bold
text-orange-500
mb-6
"
>

Logistics Built Around Reliability

</h2>

<p
className="
max-w-[900px]
mx-auto
text-white-600
leading-8
"
>

Reliable execution, smart movement,
warehouse excellence and scalable logistics.

</p>

</div>



<div
className="
grid
lg:grid-cols-2
gap-20
items-center
"
>

{/* LEFT */}

<div>

<div
className="
grid
grid-cols-2
gap-6
"
>

{

highlights.map((item)=>(

<div

key={item.title}

className="
group

relative

overflow-hidden

rounded-[35px]

bg-orange-200

p-8

shadow

hover:-translate-y-3

transition
"
>

<div
className="
absolute

inset-0

bg-gray-300

translate-y-full

group-hover:translate-y-0

transition

duration-500
"
/>

<div className="relative z-10">

<item.icon
size={44}
className="
text-orange-500
group-hover:text-orange-500
mb-6
transition
"
/>


<div
className="
text-5xl
font-bold
text-[#17335D]
group-hover:text-black
transition
"
>

{item.value}

</div>


<h3
className="
text-2xl
font-bold
text-gray-500
mt-4
mb-4

group-hover:text-blue-500

transition
"
>

{item.title}

</h3>


<p
className="
text-black

group-hover:text-white

transition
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



{/* RIGHT */}

<div>

<div
className="
bg-transparent

rounded-[40px]

p-10

shadow-xl
"
>

<h3
className="
text-4xl

font-bold

text-white-300

mb-8
"
>

Operational Highlights

</h3>


<div
className="
space-y-7
"
>

{[
"Integrated transportation planning",

"Scalable warehousing systems",

"Real-time operational visibility",

"Dedicated support structure",

"Flexible logistics execution",

"Inventory coordination"

].map((point)=>(

<div
key={point}

className="
flex
gap-5
items-start
"
>

<div
className="
w-10
h-10

rounded-full

bg-orange-500

text-white

flex

items-center

justify-center
"
>

✓

</div>


<div>

<div
className="
font-bold
text-white-800
mb-2
"
>

{point}

</div>

<div className="text-orange-300">

Built to improve speed,
visibility and execution quality.

</div>

</div>

</div>

))

}

</div>

</div>

</div>

</div>

</div>

</section>

)

}