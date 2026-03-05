"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import Image from "next/image";

interface MobileNavbarProps {
  navLinks: {
    label: string;
    href: string;
  }[];
  onLoginClick?: () => void;
}

const MobileNavbar = ({ navLinks, onLoginClick }: MobileNavbarProps) => {
  return (
    <div className="lg:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Button
            aria-label="Open menu"
            variant="ghost"
            className="p-2 rounded-none hover:bg-transparent"
          >
            <Menu strokeWidth={3} className="text-white size-7" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-full max-w-xs">
          <SheetHeader className="border-b">
            <div className="relative h-12 w-32">
              <Link href="/" className="relative block h-full w-full">
                <Image
                  src="/logos/talk-fever-logo-v3.avif"
                  alt="Logo"
                  fill
                  fetchPriority="high"
                  sizes="(max-width: 640px) 128px, 192px"
                  className="object-contain"
                  priority
                />
              </Link>
            </div>
            <SheetTitle className="sr-only">Main menu</SheetTitle>
            <SheetDescription className="sr-only">
              Navigation links for Talk Fever application
            </SheetDescription>
          </SheetHeader>
          <div className="flex flex-col space-y-2 px-6">
            {navLinks.map((link) => (
              <SheetClose key={link.href} asChild>
                <Link
                  href={link.href}
                  prefetch={false}
                  aria-label={link.label}
                  className="text-black hover:text-primary transition-colors duration-200 text-sm font-medium hover:bg-primary-blue/10 rounded p-3"
                >
                  {link.label}
                </Link>
              </SheetClose>
            ))}

            <SheetClose asChild>
              <button
                onClick={onLoginClick}
                aria-label="Login"
                className="w-full bg-primary-blue text-white rounded-full py-3 hover:bg-primary-dark transition-colors duration-200 h-auto text-center font-medium mt-4 cursor-pointer"
              >
                Login
              </button>
            </SheetClose>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileNavbar;
