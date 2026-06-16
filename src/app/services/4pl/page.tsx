import Image from "next/image";
import Link from "next/link";

import {
Factory,
Workflow,
Shield,
ChartColumn,
Warehouse,
Truck,
ArrowRight,
Phone,
Boxes
} from "lucide-react";

export default function FourPL(){

const services=[

{
icon:Workflow,
title:"Supply Chain Integration",
text:
"Connect procurement transportation inventory and execution into one coordinated ecosystem."
},

{
icon:Factory,
title:"In-plant Logistics",
text:
"Optimize internal movement receiving dispatch and operational coordination."
},

{
icon:ChartColumn,
title:"Control Tower Visibility",
text:
"Centralized reporting and operational monitoring for faster decisions."
},

{
icon:Warehouse,
title:"Warehouse Synchronization",
text:
"Align storage movement and planning for smoother execution."
}

]

return(

<main
className="
pt-[96px]

bg-transparent

from-orange-500

to-white

overflow-hidden
"
>

{/* HERO */}

<section
className="
min-h-[85vh]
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
gap-14
items-center
"
>

{/* LEFT */}

<div>

<div
className="
uppercase
tracking-[4px]
text-4xl
font-bold
text-orange-500
mb-5
"
>

4PL & IN-PLANT LOGISTICS

</div>


<h1
className="
text-2xl
font-
leading-tight
text-orange-500
mb-10
"
>

Managing Complexity.
Delivering Coordination.

</h1>


<p
className="
text-white
leading-10
text-lg
mb-10
"
>

TRANZO 4PL solutions create one connected operational ecosystem.

We combine transportation planning warehouse alignment inventory visibility and execution management into a centralized operating model.

By coordinating multiple logistics functions we simplify complexity and strengthen operational performance.

</p>



<div
className="
grid
grid-cols-2
gap-6
"
>

<div
className="
bg-orange-200
rounded-[30px]
p-8
shadow
"
>

<div className="text-5xl font-bold text-orange-500">

98%

</div>

Execution Accuracy

</div>



<div
className="
bg-orange-500
rounded-[30px]
text-white
p-8
"
>

<div className="text-5xl font-bold">

24×7

</div>

Control Support

</div>

</div>

</div>



{/* RIGHT IMAGE */}

<div
className="
relative
"
>

<div
className="
absolute
-left-8
-top-8

w-[220px]
h-[220px]

rounded-full

bg-orange-300/30

blur-3xl
"
/>

<Image
src="/services/4pl.jpg"
width={900}
height={900}
alt="4PL"

className="
rounded-[40px]
shadow-2xl
"
/>

<div
className="
absolute
bottom-6
right-6

bg-orange-200
font-bold

rounded-[28px]

p-6

shadow
"
>

<Boxes
size={44}
className="
text-orange-500
mb-4
"
/>

Integrated
Operations

</div>

</div>

</div>

</div>

</section>




{/* WHAT WE DO */}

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
mb-6
"
>

Operational Capabilities

</h2>

<p
className="
text-white
"
>

Connected execution for modern supply chains.

</p>

</div>



<div
className="
grid
md:grid-cols-2
gap-8
"
>

{

services.map((item)=>(

<div

key={item.title}

className="
group

bg-white

rounded-[35px]

p-10

shadow

hover;bg-white

transition
"
>

<item.icon
size={52}
className="
text-orange-500

group-hover:text-orange-500

mb-8
"
/>

<h3
className="
text-3xl
font-bold
mb-6
text-orange-500
group-hover:text-orange-500
"
>

{item.title}

</h3>


<p
className="
leading-9

text-orange-500

group-hover:text-orange-500
"
>

{item.text}

</p>

</div>

))

}

</div>

</div>

</section>




{/* TIMELINE */}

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

<h2
className="
text-5xl
font-bold
text-center
text-orange-500
mb-20
"
>

How Our 4PL Model Works

</h2>


<div
className="
space-y-8
"
>

{[
"Analyze Operations",
"Integrate Systems",
"Coordinate Execution",
"Improve Performance"
].map((step,index)=>(

<div

key={step}

className="
flex
items-center
gap-8

bg-white

rounded-[35px]

p-8

shadow
"
>

<div
className="
w-20
h-20

rounded-full

bg-orange-500

text-white

flex

items-center

justify-center

text-2xl

font-bold
"
>

0{index+1}

</div>

<div>

<h3
className="
text-3xl
font-bold
mb-3
"
>

{step}

</h3>

<p className="text-gray-600">

Structured execution designed for scalable growth.

</p>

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
rounded-[40px]

bg-orange-500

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
mb-4
"
>

Need Integrated Logistics?

</h2>

<p>

Connect with TRANZO specialists.

</p>

</div>


<Link

href="/contact"

className="
bg-orange-500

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