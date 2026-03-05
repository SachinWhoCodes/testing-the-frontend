"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import MobileNavbar from "./MobileNavbar";
import ComingSoonModal from "./ComingSoonModal";

const Navbar = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact Us" },
    { href: "/events", label: "Events" },
  ];

  return (
    <>
      <header className="bg-primary-blue">
        <div className="layout-px w-full">
          <nav
            className="flex items-center justify-between h-18"
            aria-label="Main navigation"
          >
            <div className="flex items-center">
              <Link href="/" className="relative flex items-center h-11 w-36">
                <Image
                  src="/logos/talk-fever-logo-v1.avif"
                  alt="Logo"
                  fill
                  priority
                  sizes="(max-width: 640px) 140px, 200px"
                  className="object-contain"
                />
              </Link>
            </div>

            <div className="flex items-center gap-x-3 lg:gap-x-8">
              <div className="hidden lg:flex items-center gap-x-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={false}
                    aria-label={link.label}
                    className="text-white hover:text-white/90 transition-colors duration-200 text-sm font-medium"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <button
                onClick={() => setModalOpen(true)}
                aria-label="Login"
                className="bg-white text-primary-blue rounded-full py-1.5 lg:py-2 px-4 lg:px-6 hover:bg-light-black hover:text-white transition-colors duration-200 text-sm font-medium hidden sm:inline-block cursor-pointer"
              >
                Login
              </button>

              <MobileNavbar navLinks={navLinks} onLoginClick={() => setModalOpen(true)} />
            </div>
          </nav>
        </div>
      </header>

      <ComingSoonModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default Navbar;
