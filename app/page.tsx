import { EnquiryProvider } from "@/components/enquiry/EnquiryContext";
import { Header } from "@/components/sections/Header";
import { HeroSlider } from "@/components/sections/HeroSlider";
import { Intro } from "@/components/sections/Intro";
import { FiveWaysIn } from "@/components/sections/FiveWaysIn";
import { ProgrammeAreas } from "@/components/sections/ProgrammeAreas";
import { Upcoming } from "@/components/sections/Upcoming";
import { AareBaseCamp } from "@/components/sections/AareBaseCamp";
import { Founder } from "@/components/sections/Founder";
import { Clients } from "@/components/sections/Clients";
import { Faq } from "@/components/sections/Faq";
import { Enquiry } from "@/components/sections/Enquiry";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/JsonLd";

export default function Home() {
  return (
    <EnquiryProvider>
      <Header />
      <main id="main">
        <HeroSlider />
        <Intro />
        <FiveWaysIn />
        <ProgrammeAreas />
        <Upcoming />
        <AareBaseCamp />
        <Founder />
        <Clients />
        <Faq />
        <Enquiry />
      </main>
      <Footer />
      <JsonLd />
    </EnquiryProvider>
  );
}
