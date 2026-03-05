import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Image from "next/image";

export type Breadcrumb = { label: string; href?: string };

interface HeroBannerProps {
  title: string;
  backgroundUrl: string;
  breadcrumbs?: Breadcrumb[];
}

const HeroBanner = ({
  title,
  backgroundUrl,
  breadcrumbs = [],
}: HeroBannerProps) => {
  return (
    <section className="relative h-64 md:h-80">
      <Image
        src={backgroundUrl}
        alt="banner background"
        fill
        className="object-cover"
        priority
      />

      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 flex items-center justify-center layout-px">
        <div className="text-center text-white">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-wide">
            {title}
          </h1>
          {breadcrumbs.length > 0 && (
            <nav aria-label="breadcrumb" className="mt-4">
              <ol className="inline-flex items-center gap-x-2 text-sm">
                {breadcrumbs.map((bc, idx) => (
                  <li key={idx} className="inline-flex items-center">
                    {bc.href ? (
                      <Link
                        href={bc.href}
                        prefetch={false}
                        className="hover:text-primary-blue transition-colors duration-200 hover:brightness-150"
                      >
                        {bc.label}
                      </Link>
                    ) : (
                      <span>{bc.label}</span>
                    )}
                    {idx < breadcrumbs.length - 1 && (
                      <ChevronRight className="ml-2 size-4" />
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
