import { EnquirySection } from "@/components/enquiry/EnquirySection";
import {
  Audiences,
  CampsFeature,
  ElevenProgrammes,
  Clients,
  FounderTeaser,
  Hero,
  Highlights,
  HomeFaq,
  Intro,
  Moments,
  ProgrammeAreas,
  Proof,
} from "@/components/home/sections";
import { Upcoming } from "@/components/home/Upcoming";
import { JsonLd } from "@/components/JsonLd";
import { finalCta } from "@/content/home";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `${site.name}: Experiential learning in Chennai`,
  absoluteTitle: true,
  description:
    "Experiential learning and life skills through theatre, games, outbound camps and practical training, for schools, colleges, corporates and business groups. Chennai, India.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <Proof />
      <Intro />
      <ElevenProgrammes />
      <Highlights />
      <Audiences />
      <ProgrammeAreas />
      <CampsFeature />
      <Upcoming />
      <FounderTeaser />
      <Clients />
      <Moments />
      <HomeFaq />
      <EnquirySection heading={finalCta.heading} lead={finalCta.lead} />
      <JsonLd />
    </>
  );
}
