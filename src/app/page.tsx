import { Approach } from "@/components/sections/approach";
import { Campus } from "@/components/sections/campus";
import { Careers } from "@/components/sections/careers";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Mission } from "@/components/sections/mission";
import { Services } from "@/components/sections/services";
import { Staffing } from "@/components/sections/staffing";
import { Stats } from "@/components/sections/stats";
import { TechStrip } from "@/components/sections/tech-strip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechStrip />
      <Services />
      <Stats />
      <Staffing />
      <Campus />
      <Approach />
      <Mission />
      <Careers />
      <Contact />
    </>
  );
}
