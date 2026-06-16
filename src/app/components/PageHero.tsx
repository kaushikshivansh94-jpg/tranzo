"use client";

import Link from "next/link";

export default function PageHero({

title,

subtitle,

video,

button,

link,

children,

}:any){

return(

<section
className="
relative
min-h-screen
overflow-hidden
"
>

<video
autoPlay
muted
loop
playsInline
className="
absolute
inset-0
w-full
h-full
object-cover
"
>

<source
src={video}
type="video/mp4"
/>

</video>

<div
className="
absolute
inset-0
bg-black/55
"
/>

<div
className="
relative
z-20
max-w-7xl
mx-auto
px-6
pt-32
"
>

<div
className="
max-w-4xl
"
>

<div
className="
bg-orange-500
inline-block
px-5
py-2
rounded-full
text-white
mb-6
"
>

TRANZO GLOBAL

</div>

<h1
className="
text-white
text-6xl
font-black
"
>

{title}

</h1>

<p
className="
text-white
text-xl
mt-5
"
>

{subtitle}

</p>

{button && (

<Link
href={link}
>

<button
className="
mt-8
bg-orange-500
px-8
py-4
rounded-2xl
text-white
font-bold
"
>

{button}

</button>

</Link>

)}

</div>

<div
className="
mt-16
"
>

{children}

</div>

</div>

</section>

);

}