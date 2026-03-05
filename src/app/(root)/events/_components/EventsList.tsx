"use client";

import { useState } from "react";
import Image from "next/image";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import ComingSoonModal from "@/components/shared/ComingSoonModal";


const eventsData = [
  {
    id: "event-1",
    title: "Gwalior Investor Meet",
    date: "31 Jan, 2026",
    time: "06:00 PM",
    speaker: {
      name: "Shiva Kirar",
      role: "Founder & CEO, Talkfever",
      image: "/images/founder.avif",
    },
    location: "Chamber of Commerce",
    description: (
      <div className="space-y-4 text-slate-600">
        <p>
          <strong>About Talkfever:</strong>
        </p>
        <p>
          Talkfever is a revolutionary social media platform empowering
          creators, influencers, and communities to connect, collaborate, and
          monetize their passions. Our mission is to democratize social media,
          giving users control over their content, data, and earnings.
        </p>
        <p>
          <strong>What We Offer:</strong>
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            Creator-centric platform: Share content, build communities, and
            monetize your influence
          </li>
          <li>
            <strong>Cutting-edge features:</strong> AI-driven content discovery,
            advanced analytics, and seamless collaboration tools.
          </li>
          <li>
            <strong>Fair revenue sharing:</strong> Transparent, equitable
            revenue distribution for creators
          </li>
          <li>
            <strong>Achievements:</strong> Rapid growth: Millions of creators
            and users onboarded.
          </li>
          <li>
            <strong>Industry recognition:</strong> Featured in top publications
            and awarded for innovation.
          </li>
        </ul>
        <p>
          <strong>Unique Value Proposition:</strong> Talkfever puts creators
          first, offering unparalleled control, transparency, and earning
          potential.
        </p>
      </div>
    ),
    bannerImage: "/images/banners/event.avif",
    registrationLink: "/Events/Detail/E000003",
  },
  {
    id: "event-2",
    title: "Jaipur Investor Meet",
    date: "10 Feb, 2026",
    time: "01:00 PM",
    speaker: {
      name: "Shiva Kirar",
      role: "Founder & CEO, Talkfever",
      image: "/images/founder.avif",
    },
    location: "Hotel Pink City, Jaipur",
    description: (
      <div className="space-y-4 text-slate-600">
        <p>
          <strong>About Talkfever:</strong>
        </p>
        <p>
          Talkfever is a revolutionary social media platform empowering
          creators, influencers, and communities to connect, collaborate, and
          monetize their passions.
        </p>
        <p>
          <strong>Competitive Advantage:</strong>
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Decentralized model:</strong> Users own their data, content,
            and earnings
          </li>
          <li>
            <strong>AI-powered discovery:</strong> Hyper-personalized content
            curation and recommendations
          </li>
          <li>
            <strong>Fair revenue sharing:</strong> Creators keep 90% of revenue
          </li>
        </ul>
      </div>
    ),
    bannerImage: "/images/banners/event.avif",
    registrationLink: "/Events/Detail/E000004",
  },
  {
    id: "event-3",
    title: "Annual General Meeting (AGM)",
    date: "21 May, 2026",
    time: "12:30 PM",
    speaker: {
      name: "Shiva Kirar",
      role: "Founder & CEO, Talkfever",
      image: "/images/founder.avif",
    },
    location: "B18, Basant Vihar, Gwalior (MP)",
    description: (
      <div className="space-y-4 text-slate-600">
        <p>
          Meeting for existing shareholders to discuss company performance,
          future roadmap, and voting on key resolutions.
        </p>
      </div>
    ),
    bannerImage: "/images/banners/event.avif",
    registrationLink: "/Events/Detail/E000009",
  },
];

const EventsList = () => {

const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="relative w-full bg-slate-50 layout-py">
      <div className="layout-px">
        <Accordion
          type="single"
          collapsible
          className="w-full space-y-4 sm:space-y-5 md:space-y-6"
        >
          {eventsData.map((event) => (
            <AccordionItem
              key={event.id}
              value={event.id}
              className="bg-white rounded-md border border-slate-200 shadow overflow-hidden hover:shadow-md transition-all duration-300 data-[state=open]:border-primary-blue/30 data-[state=open]:ring-1 data-[state=open]:ring-primary-blue/10"
            >
              <AccordionTrigger className="hover:no-underline p-4 sm:p-6 md:px-8 group">
                <div className="flex flex-col lg:flex-row gap-6 lg:items-center w-full text-left">
                  <div className="flex-1">
                    <h3 className="text-xl xl:text-2xl font-bold text-slate-900 group-hover:text-primary-blue transition-colors">
                      {event.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 lg:w-1/3 lg:border-l lg:border-slate-100 lg:pl-6">
                    <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden relative shrink-0 border border-slate-200">
                      <Image
                        src={event.speaker.image}
                        alt={event.speaker.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {event.speaker.name}
                      </p>
                      <p className="text-xs text-slate-500 font-medium">
                        {event.speaker.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-row lg:flex-col gap-4 lg:gap-1 lg:items-end lg:w-1/5 shrink-0 text-sm">
                    <div className="flex items-center gap-2 text-primary-blue font-semibold bg-blue-50 px-3 py-1 rounded-full lg:bg-transparent lg:p-0">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 font-medium ml-auto lg:ml-0">
                      <Clock className="w-4 h-4" />
                      <span>{event.time}</span>
                    </div>
                  </div>
                </div>
              </AccordionTrigger>

              <AccordionContent className="px-4 pb-4 sm:px-6 sm:pb-6 md:px-8 md:pb-8 pt-2 border-t border-slate-100">
                <div className="grid lg:grid-cols-12 gap-8 pt-4 sm:pt-6">
                  <div className="lg:col-span-12 space-y-6">
                    <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between p-4 bg-slate-50 rounded-md border border-slate-100">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-slate-900 font-semibold">
                          <MapPin className="w-5 h-5 text-primary-blue" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex gap-4 text-sm text-slate-500 pl-7">
                          <span>{event.date}</span>
                          <span>•</span>
                          <span>{event.time}</span>
                        </div>
                      </div>

                      <Button onClick={() => setModalOpen(true)} className="bg-primary-blue text-white hover:bg-blue-700 rounded-full px-6 hover:shadow-lg shadow-blue-200 shrink-0">
                        Register Now <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>

                    <div className="prose prose-slate max-w-none text-base">
                      {event.description}
                    </div>

                    <div className="relative w-full h-48 sm:h-64 lg:h-80 rounded-md overflow-hidden shadow-sm border border-slate-100 mt-6">
                      <Image
                        src={event.bannerImage}
                        alt="Event Banner"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      
      <ComingSoonModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
};

export default EventsList;
