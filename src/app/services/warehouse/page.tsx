import {
Warehouse,
Shield,
Thermometer,
Package,
Boxes,
Phone,
Clock3,
Truck,
CheckCircle
} from "lucide-react";

export default function WarehousePage(){

const features=[
"Climate Controlled",
"Real Time Tracking",
"Insurance Support",
"Fire Protection",
"Inventory Visibility",
"24×7 Monitoring"
]

return(

<main
className="
pt-[96px]

from-white

to-orange-500

overflow-hidden
"
>

{/* FLOATING BLOBS */}

<div className="fixed left-[5%] top-[20%] w-[280px] h-[280px] rounded-full bg-orange-300/20 blur-3xl animate-pulse"/>

<div className="fixed right-[5%] bottom-[15%] w-[260px] h-[260px] rounded-full bg-yellow-300/20 blur-3xl animate-pulse"/>



{/* HERO */}

<section className="py-32">

<div className="max-w-[1500px] mx-auto px-8">

<div className="grid lg:grid-cols-2 gap-20">

{/* LEFT */}

<div>

<div className="uppercase
font-bold text-6xl tracking-[4px] text-orange-500 mb-5">

WAREHOUSING

</div>

<h1 className="text-4xl font-bold text-orange-500 mb-10">

Storage &
Warehousing Solution

</h1>


<p className="leading-10 text-white">

TRANZO warehousing solutions are designed to create
structured storage environments that improve inventory
efficiency and operational continuity.

Our systems support receiving storage dispatch inventory
coordination and shipment visibility under one connected
operation.

Through responsive execution and organized processes
we reduce movement complexity and strengthen supply
chain performance.

Our objective is not only storing inventory but creating
warehouse ecosystems that improve business agility and
support scalable growth.

Every storage process focuses on visibility reliability and
customer confidence.

</p>

</div>



{/* RIGHT */}

<div>

<div className="grid grid-cols-2 gap-6">

{[
"General Storage",
"Bulk Storage",
"Inventory Control",
"Cross Docking",
"Fast Dispatch",
"Distribution"

].map((item)=>(

<div

key={item}

className="
bg-orange-200

rounded-full

p-10

shadow

text-center

hover:bg-orange-500

hover:text-white

transition
"
>

{item}

</div>

))}

</div>

</div>

</div>

</div>

</section>




{/* FLOATING FEATURES */}

<section className="pb-32">

<div className="max-w-[1400px] mx-auto px-8">

<h2
className="
text-5xl
font-bold
text-center
mb-20
text-orange-500
"
>

Advanced Warehouse Features

</h2>


<div
className="
grid
md:grid-cols-3
gap-8
"
>

{

features.map((item)=>(

<div

key={item}

className="
bg-orange-200
text-4xl
font-bold

rounded-full

aspect-square

shadow-xl

flex

items-center

justify-center

text-center

hover:bg-orange-500

hover:text-white

transition
"
>

<div>

<Warehouse
size={50}
className="mx-auto mb-6"
/>

{item}

</div>

</div>

))

}

</div>

</div>

</section>




{/* FTL STORAGE */}

<section className="pb-32">

<div className="max-w-[1400px] mx-auto px-8">

<div className="grid lg:grid-cols-2 gap-20">

<div>

<h2
className="
text-5xl

font-bold

mb-10

text-orange-500
"
>

FTL Storage Excellence

</h2>


<p
className="
leading-10

text-white
"
>

TRANZO Full Truck Load storage operations
create improved handling consistency reduced
inventory disturbance and stronger operational
control.

Compared to conventional facilities we focus
on organized movement visibility and scalable
capacity planning.

Benefits include:

• Dedicated handling  
• Faster movement  
• Controlled loading  
• Structured inventory  
• Reduced delays  
• Flexible dispatch  

</p>

</div>



<div
className="
grid

grid-cols-2

gap-6
"
>

{[
"Fast Dispatch",
"Inventory Precision",
"Reduced Handling",
"Operational Control"
].map((item)=>(

<div

key={item}

className="
rounded-full

aspect-square

bg-orange-200

text-black

flex

items-center

justify-center

text-center
"
>

{item}

</div>

))}

</div>

</div>

</div>

</section>




{/* ODC */}

<section className="pb-32">

<div className="max-w-[1300px] mx-auto px-8">

<h2
className="
text-5xl

font-bold

mb-12

text-orange-500
"
>

ODC Storage Capability

</h2>


<div className="grid md:grid-cols-4 gap-8">

{[
"Heavy Capacity",
"Secure Handling",
"Project Planning",
"Safe Storage"

].map((item)=>(

<div

key={item}

className="
bg-orange-200
text-3xl
font-bold

rounded-[35px]

p-10

shadow

text-center
"
>

<Boxes
size={50}
className="
mx-auto
mb-6
text-orange-500
"
/>

{item}

</div>

))}

</div>

</div>

</section>




{/* VALUE ADDED */}

<section className="pb-32">

<div className="max-w-[1400px] mx-auto px-8">

<div className="grid lg:grid-cols-[2fr_1fr] gap-16">

<div>

<h2
className="
text-5xl

font-bold

mb-10

text-orange-500
"
>

Value Added Services

</h2>


<div className="space-y-8">

{[
"Climate Control",
"Security Monitoring",
"Fire Safety",
"Insurance",
"Tracking",
"Inventory Reports"

].map((item)=>(

<div
key={item}
className="
bg-orange-200
text-2xl
font-bold

rounded-3xl

p-8

shadow
"
>

<CheckCircle
className="
text-orange-500
text-2xl
font-bold
mb-4
"
/>

{item}

</div>

))}

</div>

</div>



{/* CONTACT */}

<div>

<div
className="
sticky

top-[140px]

bg-orange-200
text-4xl
font-bold

text-black

rounded-full

aspect-square

p-10

flex

items-center

justify-center

text-center
"
>

<div>

<Phone
size={50}
className="
mx-auto
mb-6
"
/>

Need Storage
Support?

</div>

</div>

</div>

</div>

</div>

</section>

</main>

)

}