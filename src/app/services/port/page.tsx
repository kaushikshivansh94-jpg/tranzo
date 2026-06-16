import Image from "next/image";
import Link from "next/link";

import {
Anchor,
Container,
Ship,
Clock3,
Shield,
Package,
MoveRight,
Phone
} from "lucide-react";

export default function PortManagement(){

return(

<main
className="
pt-[96px]

bg-gradient-to-b

from-transparent

to-orange-500

overflow-hidden
"
>

{/* FLOATING OCEAN */}

<div
className="
fixed

top-[15%]

right-[5%]

w-[350px]

h-[350px]

rounded-full

bg-blue-300/20

blur-3xl
"
/>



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

lg:grid-cols-[1.1fr_1fr]

gap-20

items-center
"
>

{/* LEFT */}

<div>

<div
className="
uppercase
text-6xl
font-bold
tracking-[2px]

text-orange-500

mb-5
"
>

PORT MANAGEMENT

</div>


<h1
className="
text-3xl

font-bold

leading-tight

text-orange-500

mb-10
"
>

Connecting Ports.
Moving Global Trade.

</h1>


<p
className="
leading-10

text-white

text-lg

mb-10
"
>

TRANZO delivers integrated port management
solutions designed to improve cargo visibility
movement efficiency and operational control.

From vessel coordination and terminal support
to cargo handling and dispatch execution,
our systems create reliable maritime movement.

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

shadow

p-8
"
>

<div
className="
text-5xl

font-bold

text-orange-500
"
>

24×7

</div>

Operations

</div>


<div
className="
bg-orange-500

rounded-[30px]

text-orange-200

p-8
"
>

<div
className="
text-5xl

font-bold
"
>

100%

</div>

Cargo Visibility

</div>

</div>

</div>



{/* RIGHT */}

<div
className="
relative
"
>

<Image

src="/services/port.jpg"

width={900}

height={900}

alt="Port"

className="
rounded-[45px]

shadow-2xl
"
/>


<div
className="
absolute

bottom-8

left-8

bg-orange-200
text-orange-500

rounded-[30px]

p-8

shadow
"
>

<Anchor
size={60}
className="
text-orange-500

mb-4
"
/>

Terminal
Operations

</div>

</div>

</div>

</div>

</section>




{/* PORT SERVICES */}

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
text-center

text-6xl

font-bold

text-orange-500

mb-20
"
>

Port Services

</h2>



<div
className="
space-y-8
"
>

{[
{
icon:Container,
title:"Cargo Coordination"
},

{
icon:Ship,
title:"Vessel Management"
},

{
icon:Package,
title:"Terminal Operations"
},

{
icon:Clock3,
title:"Dispatch Planning"
}

].map((item)=>(

<div

key={item.title}

className="
bg-white

rounded-[40px]

p-10

shadow

flex

items-center

gap-10

hover:bg-orange-500

group

transition
"
>

<item.icon
size={60}
className="
text-orange-500

group-hover:text-white
"
/>


<div>

<h3
className="
text-4xl

font-bold

mb-4

group-hover:text-white
"
>

{item.title}

</h3>


<p
className="
text-gray-600

group-hover:text-white
"
>

Structured execution designed to improve
movement and operational visibility.

</p>

</div>

</div>

))

}

</div>

</div>

</section>




{/* FLOW */}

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

<h2
className="
text-center

text-6xl

font-bold

mb-20

text-orange-500
"
>

Operational Flow

</h2>



<div
className="
grid

lg:grid-cols-4

gap-8
"
>

{[
"Arrival",
"Handling",
"Storage",
"Dispatch"

].map((step,index)=>(

<div

key={step}

className="
bg-orange-200

rounded-[40px]

text-white

p-10

text-center
"
>

<div
className="
text-orange-500

text-6xl

font-bold

mb-8
"
>

0{index+1}

</div>


<h3
className="
text-3xl
text-orange-500

font-bold
"
>

{step}

</h3>

</div>

))}

</div>

</div>

</section>




{/* CAPABILITY */}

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
rounded-[50px]

bg-gradient-to-r

from-orange-800

to-orange-500

text-white

p-16
"
>

<h2
className="
text-5xl

font-bold

mb-16
"
>

Port Capability Matrix

</h2>


<div
className="
grid

md:grid-cols-3

gap-8
"
>

{[
"Cargo Monitoring",
"Dock Support",
"Security",
"Live Visibility",
"Shipment Planning",
"Operational Control"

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
"/>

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
bg-orange-500

rounded-[45px]

p-14

text-center

text-white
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

Need Port Support?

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

Contact Team

<MoveRight/>

</Link>

</div>

</div>

</section>

</main>

)
}