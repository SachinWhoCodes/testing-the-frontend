import Link from "next/link";
import Image from "next/image";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { cn } from "@/lib/utils";

import { Event } from "@/data/events";

interface EventCardProps {
  event: Event;
}

const EventCard = ({ event }: EventCardProps) => {
  return (
    <Link
      href={`/dashboard/event/${event.slug}`}
      className="block group"
      prefetch={false}
    >
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-200 group-hover:-translate-y-0.5 h-full">
        <div className="aspect-video bg-gray-100 relative overflow-hidden">
          <Image
            src={event.image}
            alt={event.title}
            fill
            className="object-cover"
          />
          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full text-[10px] font-bold text-black border border-gray-100 uppercase tracking-tight">
            {event.capacity - event.booked} Seats Available
          </div>
        </div>

        <div className="p-4">
          <h3 className="text-base font-semibold text-black mb-2 line-clamp-2">
            {event.title}
          </h3>

          <div className="space-y-2">
            <div className="flex items-start gap-2 text-sm text-black/70">
              <MapPin className="size-3.5 mt-0.5 text-gray-400 shrink-0" />
              <span className="line-clamp-1 text-xs">{event.venue}</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-black/70">
              <CalendarDays className="size-3.5 text-gray-400 shrink-0" />
              <span className="text-xs">
                {event.date} at {event.time}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-black/70">
              <Users className="size-3.5 text-gray-400 shrink-0" />
              <span className="text-xs">{event.booked} Registered</span>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <div className="text-xs font-medium">
                <span className="text-gray-500">Available Seats: </span>
                <span className="font-bold text-black">
                  {event.capacity - event.booked}
                </span>
              </div>
              <div
                className={cn(
                  "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                  event.statusOverrides === "Missed"
                    ? "bg-red-50 text-red-600 border border-red-100"
                    : event.booked >= event.capacity || event.statusOverrides === "Full"
                      ? "bg-amber-50 text-amber-600 border border-amber-100"
                      : "bg-emerald-50 text-emerald-600 border border-emerald-100",
                )}
              >
                {event.statusOverrides === "Missed"
                  ? "Missed"
                  : event.booked >= event.capacity || event.statusOverrides === "Full"
                    ? "Full"
                    : "Available"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
