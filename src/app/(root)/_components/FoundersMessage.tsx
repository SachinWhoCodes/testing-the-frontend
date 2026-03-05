import Image from "next/image";
import Link from "next/link";
import { FaLinkedinIn } from "react-icons/fa6";
import { Quote, Linkedin } from "lucide-react";


const FoundersMessage = () => {
  return (
    <section className="relative w-full bg-white layout-py overflow-hidden">
      <div className="layout-px">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-x-10 gap-y-8 xl:gap-12 lg:items-center">
          <div className="relative order-2 lg:order-1 h-full aspect-square lg:aspect-auto">
            <div className="absolute inset-0 w-full h-full rounded-xl lg:rounded-2xl xl:rounded-3xl overflow-hidden shadow-xl border border-slate-100 group">
              <Image
                src="/images/founder.avif"
                alt="Talkfever Founder"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent p-8 pt-32">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex items-center gap-3 mb-1">
                    <p className="text-white font-semibold text-2xl">
                      Shiva Kirar
                    </p>
                    <Link
                      href="https://www.linkedin.com/in/shiva-kirar-55b63073/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Shiva Kirar on LinkedIn"
                      className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 border border-white/20 text-white hover:bg-[#0A66C2] hover:border-[#0A66C2] transition-all duration-200"
                    >
                      <FaLinkedinIn className="size-3.5" />
                    </Link>
                  </div>
                  <p className="text-primary-blue font-medium text-sm uppercase tracking-wider">
                    Founder & CEO, Talkfever
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative">
            <Quote className="absolute -top-10 -left-10 w-32 h-32 text-slate-50 -z-10 rotate-180" />

            <span className="text-sm font-bold uppercase tracking-wider text-primary-blue">
              Founder&apos;s Message
            </span>

            <h2 className="text-4xl lg:text-3xl xl:text-5xl font-bold leading-tight mb-3 xl:mb-6">
              Shaping the future of{" "}
              <span className="text-primary-blue">Social Media</span>
            </h2>

            <h3 className="text-base xl:text-lg text-slate-800 font-semibold mb-2">
              Dear Investors, Partners, and the Talkfever Community,
            </h3>

            <div className="space-y-3 leading-relaxed text-base xl:text-lg">
              <p>
                Since 2020, our mission has been to democratize digital
                opportunities. Talkfever was born from a passion to empower
                creators, businesses, and individuals to thrive in a dynamic
                digital landscape.
              </p>
              <p>
                Today, we are rapidly evolving into a vibrant ecosystem where
                creativity meets opportunity, providing the tools and support
                needed for everyone to succeed and monetize like never before.
              </p>

              <blockquote className="relative p-4 my-4 bg-slate-50 rounded-2xl border-l-4 border-primary-blue">
                <p className="text-slate-800 font-medium italic mb-3 text-base xl:text-lg">
                  &quot;Desh ne humko bahut kuchh diya, hum desh ko kya de sakte
                  hain?&quot;
                </p>
                <footer className="text-sm text-slate-500 font-medium uppercase tracking-wide">
                  The country has given us so much, what can we give back?
                </footer>
              </blockquote>

              <p className="text-base xl:text-lg">
                Inspired by the{" "}
                <strong className="text-slate-900">Make in India</strong>{" "}
                vision, we are proud to contribute to India&apos;s digital
                revolution. Guided by our mantra—
                <em className="text-slate-900 font-medium">
                  Judega Bharat, Badhega Bharat, Jeetega Bharat
                </em>
                —we are building a platform for the world.
              </p>
              <p className="font-semibold text-base xl:text-lg">
                Thank you for believing in Talkfever. Join us in this journey,
                and let&apos;s create something extraordinary together!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FoundersMessage;
