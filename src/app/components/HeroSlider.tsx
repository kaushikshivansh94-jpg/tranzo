"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const slides = [

{
video:"/videos/slide2.mp4",

title:"Fast Reliable Logistics",

subtitle:"Move Freight With Confidence",

button:"ABOUT US",

link:"/about/who-we-are",

boxTitle:"Why Choose TRANZO",

boxDesc:
"Professional logistics with fast delivery, secure transportation and customer-first operations."
},

{
video:"/videos/slide2.mp4",

title:"Complete Freight Services",

subtitle:"Air · Road · Ocean",

button:"Our Services",

link:"/services/multimodal",

boxTitle:"Our Services",

boxDesc:
"Domestic and international transport solutions tailored for every business."
},

{
video:"/videos/slide2.mp4",

title:"Smart Warehousing",

subtitle:"Secure Storage Solutions",

button:"Warehousing",

link:"/services/warehouse",

boxTitle:"Warehousing Services",

boxDesc:
"Modern warehousing and inventory operations designed for speed and efficiency."
},

{
video:"/videos/slide2.mp4",

title:"Need Support?",

subtitle:"Let's Move Together",

button:"Contact Us",

link:"/contact",

boxTitle:"Customer Support",

boxDesc:
"Our logistics specialists are available to support your transportation needs."
}

];

export default function HeroSlider(){

const [current,setCurrent]=useState(0);

useEffect(()=>{

const timer=setInterval(()=>{

setCurrent(
(prev)=>
(prev+1)%slides.length
);

},9000);

return()=>clearInterval(timer);

},[]);

const slide=slides[current];

return(

<section
className="
relative
h-screen
overflow-hidden
"
>

<video
autoPlay
muted
loop
playsInline
preload="auto"
className="
absolute
inset-0
w-full
h-full
object-cover
transition-opacity
duration-[1800ms]
ease-in-out
animate-fade
"
>

<source
src={slide.video}
type="video/mp4"
/>

</video>

<div className="absolute inset-0 bg-black/55"/>

<div
className="
relative
z-10
max-w-7xl
mx-auto
h-full
px-8
grid
lg:grid-cols-2
items-center
"
>

{/* LEFT */}

<div>

<div
className="
inline-block
bg-orange-500
text-white
px-6
py-3
rounded-full
"
>
TRANZO GLOBAL LOGISTICS
</div>

<h1
className="
mt-8
text-white
font-black
text-6xl
md:text-8xl
"
>

{slide.title}

</h1>

<p
className="
mt-6
text-xl
text-gray-300
"
>

{slide.subtitle}

</p>

<Link
href={slide.link}
className="
inline-block
mt-10
bg-orange-500
text-white
px-8
py-4
rounded-xl
"
>

{slide.button}

</Link>

</div>


{/* RIGHT CARD */}

<div
className="
justify-self-end
max-w-md
"
>

<div
className="
bg-black/35
backdrop-blur-md
rounded-3xl
p-10
border
border-white/10
"
>

<div
className="
text-orange-500
text-lg
"
>

{slide.boxTitle}

</div>

<p
className="
mt-6
text-white
leading-9
text-lg
"
>

{slide.boxDesc}

</p>

<Link
href={slide.link}
className="
inline-block
mt-8
bg-white
text-black
px-6
py-3
rounded-xl
"
>

Explore

</Link>

</div>

</div>

</div>


{/* DOTS */}

<div
className="
absolute
bottom-8
left-1/2
-translate-x-1/2
flex
gap-4
"
>

{slides.map((_,i)=>(

<button
key={i}
onClick={()=>
setCurrent(i)
}
className={`
w-3
h-3
rounded-full
${
current===i
?
"bg-orange-500"
:
"bg-white"
}
`}
/>

))}

</div>

</section>

);

}