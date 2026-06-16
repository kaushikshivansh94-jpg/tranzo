import {
Boxes,
PackageCheck,
BarChart3,
Shield,
Clock3,
ClipboardList,
Phone,
Warehouse,
Truck,
CheckCircle
} from "lucide-react";

export default function Inventory3PL(){

const capabilities=[

"Inventory Visibility",
"Order Fulfillment",
"Warehouse Integration",
"Demand Planning",
"Shipment Tracking",
"Real Time Reporting"

]

return(

<main
className="
pt-[96px]

bg-transparent

from-white

to-orange-500

overflow-hidden
"
>

{/* FLOATING BLOBS */}

<div className="fixed left-[4%] top-[18%] w-[300px] h-[300px] rounded-full bg-orange-300/20 blur-3xl animate-pulse"/>

<div className="fixed right-[6%] bottom-[12%] w-[250px] h-[250px] rounded-full bg-yellow-300/20 blur-3xl animate-pulse"/>



{/* HERO */}

<section className="py-32">

<div className="max-w-[1500px] mx-auto px-8">

<div className="grid lg:grid-cols-2 gap-20">

<div>

<div
className="
uppercase

tracking-[4px]
text-6xl
font-bold

text-orange-500

mb-5
"
>

3PL & INVENTORY

</div>


<h1
className="
text-4xl

font-bold

text-orange-500

mb-10
"
>

3PL &
Inventory Management

</h1>


<p
className="
leading-10

text-white
"
>

TRANZO creates integrated third-party logistics
solutions that improve visibility inventory
performance and operational confidence.

By combining warehousing fulfillment inventory
planning and transportation coordination we
support smoother business movement.

Our inventory systems focus on structured
execution demand responsiveness and
real-time operational control.

We simplify inventory complexity while creating
better visibility and improved fulfillment
performance.

Every operation is designed to increase
accuracy reduce delays and strengthen
business continuity.

</p>

</div>




<div>

<div
className="
grid

grid-cols-2

gap-6
"
>

{

capabilities.map((item)=>(

<div

key={item}

className="
rounded-full

bg-orange-200
text-2xl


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

))

}

</div>

</div>

</div>

</div>

</section>




{/* WHAT WE OFFER */}

<section className="pb-32">

<div className="max-w-[1400px] mx-auto px-8">

<h2
className="
text-center

text-5xl

font-bold

text-orange-500

mb-20
"
>

3PL Services Offered

</h2>


<div
className="
grid

md:grid-cols-3

gap-8
"
>

{

[
{
icon:Warehouse,
title:"Warehouse Management"
},

{
icon:Truck,
title:"Distribution Support"
},

{
icon:PackageCheck,
title:"Order Fulfillment"
}

].map((item)=>(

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

<item.icon
size={50}
className="
text-orange-500

mb-8
"
/>

<h3
className="
text-3xl

font-bold

mb-6
"
>

{item.title}

</h3>


<p
className="
leading-9

text-black
"
>

Designed to improve operational flow,
visibility and execution quality while
supporting business scalability.

</p>

</div>

))

}

</div>

</div>

</section>




{/* INVENTORY */}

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

Inventory Management Excellence

</h2>


<p
className="
leading-10

text-white
"
>

Inventory management at TRANZO combines
visibility coordination and structured control.


Features include:

• Inventory monitoring  
• Demand planning  
• Real time updates  
• Reporting systems  
• Fulfillment support  
• Stock optimization  



This creates faster movement improved
availability and stronger operational control.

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
"Real Time Inventory",
"Stock Accuracy",
"Smart Allocation",
"Order Visibility"

].map((item)=>(

<div

key={item}

className="
rounded-full

aspect-square

bg-orange-200

text-black-200
font-bold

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




{/* ADVANCED */}

<section className="pb-32">

<div className="max-w-[1400px] mx-auto px-8">

<h2
className="
text-5xl

font-bold

mb-20

text-orange-500
"
>

Advanced Features

</h2>


<div
className="
grid

md:grid-cols-3

gap-8
"
>

{

[
{
icon:BarChart3,
title:"Analytics"
},

{
icon:Shield,
title:"Inventory Security"
},

{
icon:Clock3,
title:"Live Monitoring"
},

{
icon:ClipboardList,
title:"Inventory Reports"
},

{
icon:Boxes,
title:"Smart Fulfillment"
},

{
icon:CheckCircle,
title:"Operational Accuracy"
}

].map((item)=>(

<div

key={item.title}

className="
bg-orange-200
text-4xl
font-bold

rounded-full

aspect-square

shadow

hover:bg-orange-500

group

transition

flex

items-center

justify-center

text-center
"
>

<div>

<item.icon
size={100}
className="
mx-auto

mb-6

text-orange-500

group-hover:text-white
"
/>

<div
className="
group-hover:text-white
"
>

{item.title}

</div>

</div>

</div>

))

}

</div>

</div>

</section>




{/* CONTACT */}

<section className="pb-32">

<div className="max-w-[1200px] mx-auto px-8">

<div
className="
bg-orange-500

rounded-full

p-16

text-center

text-white
"
>

<Phone
size={50}
className="
mx-auto
mb-6
"
/>

<h2
className="
text-5xl

font-bold

mb-6
"
>

Need Inventory Support?

</h2>


<p>

Connect with TRANZO
for scalable inventory solutions.

</p>

</div>

</div>

</section>

</main>

)

}