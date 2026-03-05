import HeroBanner from "@/components/shared/HeroBanner";
import React from "react";
import EventsList from "./_components/EventsList";

const Page = () => {
  return (
    <div>
      <HeroBanner
        title="Event List"
        backgroundUrl="/images/banners/event.avif"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Event List" }]}
      />

      <EventsList />
    </div>
  );
};

export default Page;
