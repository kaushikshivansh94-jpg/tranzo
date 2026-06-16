import Link from "next/link";
import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import WhatWeDo from "./components/WhatWeDo";
import WhyChooseUs from "./components/WhyChooseUs";
import ContactConnect from "./components/ContactConnect";
export default function Home() {
  const services = [
    {
      title: "Road Freight",
      img: "/services/road.jpg",
      desc: "Reliable transport solutions across countries.",
    },
    {
      title: "Air Cargo",
      img: "/services/air.jpg",
      desc: "Fast and secure global air deliveries.",
    },
    {
      title: "Ocean Freight",
      img: "/services/ocean.jpeg",
      desc: "Affordable worldwide shipping.",
    },
    {
      title: "Warehousing",
      img: "/services/warehouse.jpeg",
      desc: "Safe storage and distribution.",
    },
  ];

    
  
  return (
    <main className="bg-black text-white">
      <Navbar />
      <HeroSlider />
      <WhatWeDo />
      <WhyChooseUs />
      <ContactConnect />

</main>
)
}