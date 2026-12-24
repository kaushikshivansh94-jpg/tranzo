import HeroSlider from "./components/HeroSlider";
import WhatWeDo from "./components/WhatWeDo";
import Network from "./components/Network";
import WhyChooseUs from "./components/WhyChooseUs";
import ContactConnect from "./components/ContactConnect";

export default function Home() {
  return (
    <main>
      <HeroSlider />
      <WhatWeDo />
      <Network />
      <WhyChooseUs />
      <ContactConnect />
    </main>
  );
}
