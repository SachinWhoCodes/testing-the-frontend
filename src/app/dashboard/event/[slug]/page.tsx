"use client"

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import {
  CalendarDays,
  MapPin,
  Users,
  Clock,
} from "lucide-react";
import { events } from "@/data/events";
import EventCard from "@/components/dashboard/EventCard";
import { MarkdownRenderer } from "@/utils/markdown";
import { Button } from "@/components/ui/button";

export default function EventDetailsPage() {
  const params = useParams()
  const event = events.find((e) => e.slug === params.slug)

  if (!event) {
    notFound();
  }

  const moreEvents = events.filter((e) => e.id !== event.id).slice(0, 4);

  const isFull = event.booked >= event.capacity || event.statusOverrides === "Full";

  return (
    <div className="flex flex-col gap-8">
      <div className="relative w-full h-64 lg:h-80 xl:h-96 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 sm:bottom-2 left-4 sm:left-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 leading-tight">
            {event.title}
          </h1>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-6 items-start">

        <section className="flex-1">
          <h2 className="text-2xl font-semibold text-black mb-6 border-b border-gray-100 pb-2">
            Event Details
          </h2>
          {event.fullContent ? (
            <MarkdownRenderer content={event.fullContent} />
          ) : (
            <p className="text-black/70 leading-relaxed italic">
              No description provided for this event.
            </p>
          )}
        </section>

        <div className="xl:sticky xl:top-16 space-y-4 shrink-0 sm:min-w-xs xl:max-w-xs w-full">
          <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 xl:p-4">
            <h3 className="text-lg font-semibold text-black mb-5 pb-4 border-b border-gray-100">
              Event Details
            </h3>

            <div className="space-y-5">
              <div className="flex gap-4">
                <div className="bg-purple-50 p-2.5 rounded-lg text-primary-blue shrink-0 h-fit">
                  <CalendarDays className="size-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Date</p>
                  <p className="text-black font-medium">{event.date}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-purple-50 p-2.5 rounded-lg text-primary-blue shrink-0 h-fit">
                  <Clock className="size-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Time</p>
                  <p className="text-black font-medium">{event.time}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-purple-50 p-2.5 rounded-lg text-primary-blue shrink-0 h-fit">
                  <MapPin className="size-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Venue</p>
                  <p className="text-black font-medium leading-tight">{event.venue}</p>
                </div>
              </div>

              {event.registrationDeadline && (
                <div className="flex gap-4">
                  <div className="bg-red-50 p-2.5 rounded-lg text-red-600 shrink-0 h-fit">
                    <Clock className="size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Registration Deadline</p>
                    <p className="text-black font-medium">{event.registrationDeadline}</p>
                  </div>
                </div>
              )}

              <div className="flex gap-4">
                <div className="bg-blue-50 p-2.5 rounded-lg text-blue-600 shrink-0 h-fit">
                  <Users className="size-5" />
                </div>
                <div className="w-full">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Available Seats</p>
                  <div className="flex justify-between items-end mb-1.5">
                    <span className="text-black font-medium">{event.capacity - event.booked} / {event.capacity} Available</span>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${isFull ? 'bg-red-500' : 'bg-green-500'}`}
                      style={{ width: `${Math.min((event.booked / event.capacity) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 flex justify-center">
              <Button
                disabled={isFull || event.statusOverrides === "Missed"}
                className="w-full py-3.5 px-4 bg-primary-blue hover:bg-purple-700 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed text-white h-auto max-w-xs"
              >
                {event.statusOverrides === "Missed" ? "Event Missed" : isFull ? "Registration Closed" : "Register Now"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {moreEvents.length > 0 && (
        <div className="pt-6 border-t border-gray-100 border-dashed">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-black">More Events</h2>
            <Link
              href="/dashboard/event"
              className="text-sm font-medium text-primary-blue hover:text-purple-700"
            >
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 3xl:grid-cols-5 gap-4">
            {moreEvents.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}