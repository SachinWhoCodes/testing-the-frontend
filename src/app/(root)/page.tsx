import React from "react";
import Hero from "./_components/Hero";
import GrowthAndVision from "./_components/GrowthAndVision";
import OurApproach from "./_components/OurApproach";
import OurCoreValues from "./_components/OurCoreValues";
import FoundersMessage from "./_components/FoundersMessage";
import Faqs from "./_components/Faqs";

const Page = () => {
  return (
    <div>
      <Hero />
      <GrowthAndVision />
      <OurApproach />
      <OurCoreValues />
      <FoundersMessage />
      <Faqs />
    </div>
  );
};

export default Page;
