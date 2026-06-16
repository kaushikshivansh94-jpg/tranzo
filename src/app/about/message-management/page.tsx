import {
Briefcase,
Handshake,
TrendingUp,
Lightbulb
} from "lucide-react";

export default function MessageManagement(){

return(

<main
className="
pt-[96px]
overflow-hidden
bg-transparent
from-white
to-orange-50
"
>

{/* FLOATING BLOBS */}

<div
className="
fixed
top-[10%]
left-[6%]
w-[320px]
h-[320px]
rounded-full
bg-orange-300/20
blur-3xl
animate-pulse
"
/>

<div
className="
fixed
right-[10%]
bottom-[15%]
w-[260px]
h-[260px]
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
max-w-[1300px]
mx-auto
px-8
"
>

<div
className="
uppercase
text-5xl
font-bold
tracking-[4px]
text-orange-500
mb-5
"
>

MESSAGE FROM MANAGEMENT

</div>


<h1
className="
text-6xl
leading-tight
text-orange-500
mb-10
"
>

Leadership That Creates Movement With Purpose

</h1>


<p
className="
text-lg
leading-10
text-white
"
>

At TRANZO, our vision extends beyond logistics execution. We believe meaningful growth begins with trust, operational discipline and the ability to adapt continuously to changing business environments.

From the beginning, our objective has remained clear—to create dependable logistics experiences that help businesses move confidently and operate efficiently.

Modern logistics demands more than transportation. It requires visibility, responsiveness and systems capable of supporting long-term business ambitions. Our management philosophy is built around these principles.

Every shipment handled by our teams reflects responsibility. Every project reflects commitment. Every partnership represents an opportunity to create measurable value.

Our leadership continues investing in service quality, process improvement and operational scalability. Through stronger coordination and execution excellence, we focus on building systems that remain reliable under changing conditions.

We believe sustainable success is achieved through people, disciplined planning and customer confidence.

As markets evolve, our commitment remains consistent.

We will continue creating solutions that simplify movement, improve execution and strengthen operational performance.

We encourage innovation, value accountability and support decisions that create long-term impact.

TRANZO is not only building logistics infrastructure—we are creating connected experiences that support progress and strengthen business relationships.

Our goal is to become a dependable logistics partner recognized for service quality, transparency and consistent delivery.

Thank you for your trust and continued confidence.

Together we move further.
Together we build stronger.
Together we create lasting growth.

Management Team  
TRANZO GLOBAL LOGISTICS

</p>

</div>

</section>




{/* MANAGEMENT VALUES */}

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
icon:Briefcase,
title:"Leadership",
text:"Creating systems designed for long-term operational excellence."
},

{
icon:Handshake,
title:"Partnership",
text:"Building dependable relationships through trust."
},

{
icon:TrendingUp,
title:"Growth",
text:"Supporting scalable logistics and business expansion."
},

{
icon:Lightbulb,
title:"Innovation",
text:"Driving improvement through intelligent execution."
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

text-black-800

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




{/* MANAGEMENT INSIGHT */}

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
uppercase
text-4xl
font-bold
tracking-[4px]

text-orange-500

mb-5
"
>

MANAGEMENT INSIGHT

</div>


<h2
className="
text-5xl

text-orange-500

mb-8
"
>

Our Direction For The Future

</h2>


<p
className="
text-black

leading-9
"
>

Our focus remains centered on creating
responsive logistics systems that support
customer growth while maintaining service quality.

By investing in people processes and
continuous improvement we continue
moving toward stronger operational outcomes.

</p>

</div>

</div>

</section>

</main>

)

}