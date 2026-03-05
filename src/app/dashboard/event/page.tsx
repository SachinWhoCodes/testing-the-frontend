import DashHeader from "@/components/dashboard/DashHeader";
import EventCard from "@/components/dashboard/EventCard";

import { events } from "@/data/events";

const Page = () => {
  return (
    <div className="flex flex-col gap-6">
      <DashHeader
        title="Upcoming Events"
        description="Manage and view your upcoming investor events"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 3xl:grid-cols-5 gap-4">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
};

export default Page;
