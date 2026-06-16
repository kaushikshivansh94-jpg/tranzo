import {
Target,
Rocket,
Shield,
Sparkles
} from "lucide-react";

export default function WhoWeAre(){

return(

<main
className="
pt-[96px]

overflow-hidden

bg-transparent

from-transparent

to-orange-50
"
>

{/* FLOATING BLOBS */}

<div
className="
fixed

top-[15%]

left-[8%]

w-[300px]

h-[300px]

rounded-full

bg-white

blur-3xl

animate-pulse
"
/>

<div
className="
fixed

right-[8%]

bottom-[10%]

w-[250px]

h-[250px]

rounded-full

bg-yellow-300/20

blur-3xl

animate-pulse
"
/>



{/* HERO */}

<section
className="
py-32
"
>

<div
className="
max-w-[1800px]

mx-auto

px-8
"
>

<div
className="
text-5xl
uppercase

tracking-[8px]

text-orange-500

mb-5
"
>

WHO WE ARE

</div>


<h1
className="
text-6xl

font-bold

leading-tight

text-orange-500

mb-10
"
>

Creating Intelligent Movement Through Modern Logistics

</h1>


<p
className="
text-lg

leading-10

text-white
"
>

TRANZO was established with the objective of creating dependable logistics experiences that support long-term business growth and operational confidence.

Our approach is centered around structured movement, customer responsiveness and execution excellence. Logistics is no longer limited to transportation—it has become a connected ecosystem where planning, warehousing, coordination and visibility define success.

We believe every shipment represents trust. Every delivery reflects accountability. Every partnership creates opportunity.

Through integrated transportation models and operational discipline, we simplify complexity and enable businesses to move efficiently across changing markets.

Our teams focus on maintaining service quality while creating scalable systems that adapt to business requirements.

At TRANZO we prioritize reliability, transparency and continuous improvement. We work to create experiences that reduce friction and increase business confidence.

As industries evolve, our mission remains unchanged—to support organizations through efficient movement, responsive service and logistics strategies designed for measurable growth.

By combining execution capability with long-term partnership thinking, TRANZO continues building solutions that create stronger operational outcomes.

We move more than cargo.

We move confidence, relationships and future growth.

Our commitment remains simple:

Deliver consistently.
Improve continuously.
Grow together.

That philosophy continues shaping every decision and every journey.

</p>

</div>

</section>




{/* VISIONARY */}

<section
className="
pb-28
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
{
icon:Target,
title:"Vision",
text:"Creating dependable logistics experiences through innovation."
},

{
icon:Rocket,
title:"Growth",
text:"Building scalable logistics ecosystems."
},

{
icon:Shield,
title:"Trust",
text:"Delivering confidence through reliable execution."
},

{
icon:Sparkles,
title:"Innovation",
text:"Adapting movement for future business needs."
}

].map((item)=>(

<div

key={item.title}

className="
group

bg-orange-200

rounded-[35px]

p-10

shadow

hover:-translate-y-3

hover:bg-orange-500

transition
"
>

<item.icon

size={50}

className="
text-orange-500

group-hover:text-white

mb-8
"
/>


<h2
className="
text-3xl

font-bold

mb-5

group-hover:text-white
"
>

{item.title}

</h2>


<p
className="
leading-8

text-black-400

group-hover:text-white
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




{/* INSIGHT */}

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
bg-orange-200

rounded-[40px]

p-12

shadow-xl
"
>

<div
className="
text-4xl
text-orange-500
font-bold
uppercase

tracking-[3px]

mb-5
"
>

VISIONARY INSIGHT

</div>


<h2
className="
text-5xl

font-bold

text-orange-500

mb-8
"
>

What Defines Our Direction

</h2>


<p
className="
text-black

leading-9
"
>

Our operational philosophy balances service quality,
responsiveness and scalability.

By focusing on execution discipline and customer confidence,
we continue creating logistics systems that improve efficiency
while supporting sustainable growth.

</p>

</div>

</div>

</section>

</main>

)

}