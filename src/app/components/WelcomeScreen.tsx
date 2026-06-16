"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function WelcomeScreen() {

const [show,setShow]=useState(true);

useEffect(()=>{

const timer=setTimeout(()=>{

setShow(false);

},3000);

return()=>clearTimeout(timer);

},[]);

if(!show) return null;

return(

<div
className="
fixed
inset-0
z-[9999]
bg-black
flex
items-center
justify-center
overflow-hidden
"
>

{/* Glow */}

<div
className="
absolute
w-[800px]
h-[800px]
rounded-full
bg-orange-500/20
blur-[180px]
animate-pulse
"
/>

<div
className="
relative
text-center
"
>

<div
className="
text-orange-500
tracking-[8px]
"
>

WELCOME TO

</div>

<Image
            src="/logo.png"
            alt="TRANZO"
            width={500}
            height={700}
            priority
            className="object-contain"
          />

<p
className="
mt-6
text-gray-400
"
>

Premium Logistics Experience

</p>

<div
className="
mt-10
w-72
h-1
bg-white/10
rounded-full
overflow-hidden
mx-auto
"
>

<div
className="
h-full
bg-orange-500
animate-[welcome_3s_linear]
"
/>

</div>

</div>

</div>

);

}