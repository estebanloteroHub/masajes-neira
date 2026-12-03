import { ChristmasGift } from "@/components/home/ChristmasGift";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { Rituals } from "@/components/home/Rituals";
import { Signature } from "@/components/home/Signature";
import { Visit } from "@/components/home/Visit";
import { christmas } from "@/content/christmas";

export default function HomePage() {
  return (
    <>
      <Hero />
      {christmas.enabled && <ChristmasGift />}
      <Manifesto />
      <Rituals />
      <Signature />
      <Visit />
    </>
  );
}
