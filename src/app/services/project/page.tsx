import Link from "next/link";

import {
Truck,
Boxes,
Shield,
MoveRight,
Map,
Factory,
Container,
Phone
} from "lucide-react";

export default function ProjectCargo(){

return(

<main
className="
pt-[96px]

bg-transparent

text-white

overflow-hidden
"
>

{/* HERO */}

<section
className="
min-h-[85vh]

relative
"
>

<div
className="
absolute

right-0

top-0

w-[60%]

h-full

bg-orange-500

clip-path-diagonal
"
/>


<div
className="
max-w-[1500px]

mx-auto

px-8

py-28

relative

z-20
"
>

<div
className="
grid

lg:grid-cols-[1.5fr_1fr]

gap-20
"
>

<div>

<div
className="
uppercase

tracking-[4px]
text-5xl
font-bold

text-orange-200


mb-6
"
>

ODC / PROJECT CARGO

</div>


<h1
className="
text-5xl

font-bold
text-orange-800

leading-tight

mb-10
"
>

Moving The
Impossible.

</h1>


<p
className="
leading-10

text-white

max-w-[800px]
"
>

TRANZO supports oversized and project cargo
movement through structured planning,
specialized coordination and controlled execution.

From route analysis and heavy handling
to transportation management and visibility,
every movement is engineered for reliability.

</p>

</div>



<div
className="
space-y-6
"
>

{[
"Heavy Capacity",
"Special Handling",
"Project Planning",
"Nationwide Execution"
].map((item)=>(

<div

key={item}

className="
backdrop-blur

bg-white/90
font-bold
text-2xl
text-orange-500

rounded-[25px]

p-8

border

border-white/10
"
>

{item}

</div>

))}

</div>

</div>

</div>

</section>




{/* CAPABILITIES */}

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

<h2
className="
text-6xl

font-bold
text-orange-500

mb-20

text-center
"
>

Heavy Movement Capabilities

</h2>



<div
className="
grid

md:grid-cols-4

gap-8
"
>

{[
{
icon:Truck,
title:"Heavy Transport"
},

{
icon:Container,
title:"Cargo Handling"
},

{
icon:Map,
title:"Route Planning"
},

{
icon:Factory,
title:"Industrial Support"
}

].map((item)=>(

<div

key={item.title}

className="
group

bg-gradient-to-b

from-white

to-orange

rounded-[40px]

p-10

hover:-translate-y-4

transition
"
>

<item.icon
size={60}
className="
text-orange-400

mb-8
"
/>


<h3
className="
text-4xl
text-orange-500
font-bold

mb-5
"
>

{item.title}

</h3>


<p
className="
text-white

leading-8
"
>

Specialized movement designed for
large scale logistics requirements.

</p>

</div>

))

}

</div>

</div>

</section>




{/* EXECUTION FLOW */}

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
text-6xl

font-bold
text-orange-500

mb-20

text-center
"
>

Project Execution Flow

</h2>



<div
className="
grid

lg:grid-cols-4

gap-8
"
>

{[
"Survey",
"Planning",
"Movement",
"Delivery"

].map((step,index)=>(

<div

key={step}

className="
relative

bg-orange-200
text-orange-500

rounded-[35px]

p-10
"
>

<div
className="
absolute

right-6

top-6

text-orange-500

text-6xl

font-bold
"
>

0{index+1}

</div>


<h3
className="
text-3xl

font-bold

mb-8
"
>

{step}

</h3>


<p
className="
text-orange-500
"
>

Structured execution for
project cargo coordination.

</p>

</div>

))

}

</div>

</div>

</section>




{/* MATRIX */}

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
rounded-[50px]

bg-gradient-to-r

from-orange-500

to-[#17335D]

p-16
"
>

<h2
className="
text-6xl

font-bold

mb-16
"
>

ODC Storage &
Handling Matrix

</h2>


<div
className="
grid

md:grid-cols-3

gap-8
"
>

{[
"Weight Capacity",
"Special Vehicles",
"Cargo Visibility",
"Escort Support",
"Secure Execution",
"Heavy Equipment"

].map((item)=>(

<div

key={item}

className="
bg-white/10

rounded-[30px]

p-8
"
>

<Shield
className="
mb-5
"
/>

{item}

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
rounded-full

bg-orange-500

p-14

text-center
"
>

<Phone
size={60}
className="
mx-auto
mb-8
"
/>


<h2
className="
text-5xl

font-bold

mb-6
"
>

Need Project Cargo Support?

</h2>


<Link

href="/contact"

className="
inline-flex

items-center

gap-3

bg-white

text-black

px-8

py-5

rounded-full
"
>

Connect Now

<MoveRight/>

</Link>

</div>

</div>

</section>

</main>

)

}