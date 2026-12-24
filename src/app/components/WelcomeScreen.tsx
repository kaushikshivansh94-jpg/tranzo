"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function WelcomeScreen() {

const [show,setShow]=useState(true);

useEffect(()=>{

const timer=setTimeout(()=>{

setShow(false);

},1600);

return()=>clearTimeout(timer);

},[]);

if(!show) return null;

return(

<div
className="
fixed
inset-0
z-[9999]
bg-cream
flex
items-center
justify-center
overflow-hidden
"
>

<div
className="
relative
text-center
"
>

<div
className="
text-saffron-dark
tracking-[8px]
"
>

WELCOME TO

</div>

<Image
            src="/logo.png"
            alt="TRANZO"
            width={500}
            height={155}
            priority
            className="object-contain"
          />

<p
className="
mt-6
text-navy
"
>

साथ चलें, साथ बढ़ें

</p>

<div
className="
mt-10
w-72
h-1
bg-navy/10
rounded-full
overflow-hidden
mx-auto
"
>

<div
className="
h-full
bg-orange-500
animate-[welcome_1.6s_linear]
"
/>

</div>

</div>

</div>

);

}