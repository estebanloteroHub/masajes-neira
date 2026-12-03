import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { Rituals } from "@/components/home/Rituals";
import { Signature } from "@/components/home/Signature";
import { ShopTeaser } from "@/components/home/ShopTeaser";
import { Visit } from "@/components/home/Visit";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Rituals />
      <Signature />
      <ShopTeaser />
      <Visit />
    </>
  );
}
