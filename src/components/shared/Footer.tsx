"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaXTwitter,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaLocationDot,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa6";
import { Sparkles, ArrowUpRight } from "lucide-react";
import ComingSoonModal from "./ComingSoonModal";

const companyLinks = [
  { label: "About Us",    href: "/about"         },
];

const policyLinks = [
  { label: "Privacy Policy",     href: "/privacy-policy"        },
  { label: "Terms & Conditions", href: "/terms-and-conditions"  },
  { label: "FAQs",               href: "/#faq"                  },
];

const socialLinks = [
  { href: "https://x.com/KirarShiva",                                           icon: FaXTwitter,   label: "Twitter / X"  },
  { href: "https://www.facebook.com/people/SSIVA-KIRAR/61571422026090/",        icon: FaFacebookF,  label: "Facebook"     },
  { href: "https://www.linkedin.com/in/shiva-kirar-55b63073/",                  icon: FaLinkedinIn, label: "LinkedIn"     },
  { href: "#",                                                                   icon: FaInstagram,  label: "Instagram"    },
  { href: "https://www.youtube.com/channel/UCxdk0Mmv5_VXXzdLZdWvpFg",               icon: FaYoutube,    label: "YouTube"      },
];

const complianceBadges = [
  { label: "CIN Number",   value: "U63140MP2020PLC050969" },
  { label: "ISIN Code",    value: "INE1GRK01018"          },
  { label: "Title Code",   value: "MPBIL02452"            },
  { label: "GSTN",         value: "23AAHCT7728C1ZF"       },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0  },
};



const Footer = () => {

	const [modalOpen, setModalOpen] = useState(false);
  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1a1140 0%, #2d1b69 40%, #4a3ba0 80%, #1a1140 100%)",
      }}
    >
      {/* ── Background mesh identical to Hero ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #a78bfa 0%, transparent 65%)" }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #818cf8 0%, transparent 60%)" }}
        />
        {/* grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        {/* top edge divider glow */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.4), transparent)" }}
        />
      </div>

      {/* ── CTA Banner ── */}
      <div className="relative layout-px pt-14 pb-12 border-b border-white/8">
        <motion.div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.div variants={fadeUp} className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-violet-300 border border-violet-400/20"
              style={{ background: "rgba(167,139,250,0.08)" }}>
              <Sparkles className="size-3" />
              Limited Slots Available
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
              Ready to invest in <br className="hidden sm:block" />
              <span
                className="text-transparent bg-clip-text"
                style={{ backgroundImage: "linear-gradient(90deg, #c4b5fd, #93c5fd)" }}
              >
                India&apos;s next big platform?
              </span>
            </h2>
          </motion.div>

          <motion.div variants={fadeUp} className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setModalOpen(true)}
              className="group flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-primary-blue bg-white hover:bg-slate-100 transition-all duration-200 hover:shadow-lg hover:shadow-white/10"
            >
              Get In Touch
              <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Main footer grid ── */}
      <motion.div
        className="relative layout-px pt-12 pb-10"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.1 }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">

          {/* Brand col */}
          <motion.div variants={fadeUp} className="sm:col-span-2 lg:col-span-4 space-y-5">
            <Link href="/" prefetch={false} aria-label="Home" className="inline-block relative h-12 w-44 -ml-2">
              <Image
                src="/logos/talk-fever-logo-v1.avif"
                alt="Talk Fever logo"
                fill
                fetchPriority="high"
                className="object-contain brightness-110"
                sizes="176px"
                priority
              />
            </Link>

            <p className="text-white text-sm leading-relaxed max-w-xs">
              Talkfever Social Media Limited is transforming India&apos;s digital
              landscape through innovation, community, and fair monetization.
            </p>

            {/* Social icons */}
            <div className="flex gap-2.5 flex-wrap">
              {socialLinks.map((s, idx) => {
                const Icon = s.icon;
                return (
                  <a
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="group w-9 h-9 rounded-xl flex items-center justify-center text-white/50 border border-white/10 hover:text-white hover:border-violet-400/50 hover:-translate-y-1 transition-all duration-300"
                    style={{ background: "rgba(255,255,255,0.05)" }}
                  >
                    <Icon className="size-3.5 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                );
              })}
            </div>

            {/* Trust badges */}
            <div className="flex gap-2 flex-wrap">
              {["SEBI Compliant", "Make in India"].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold text-white border border-violet-400/20"
                  style={{ background: "rgba(167,139,250,0.08)" }}
                >
                  <span className="w-1 h-1 rounded-full bg-emerald-400" />
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Company links */}
          <motion.div variants={fadeUp} className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-white">
              The Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="group flex items-center gap-1.5 text-sm text-white hover:text-white transition-colors duration-200"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-violet-400 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Essential links */}
          <motion.div variants={fadeUp} className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-white">
              Essential Links
            </h4>
            <ul className="space-y-3">
              {policyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="group flex items-center gap-1.5 text-sm text-white hover:text-white transition-colors duration-200"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-violet-400 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeUp} className="sm:col-span-2 lg:col-span-4 space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-white">
              Get In Touch
            </h4>
            <div className="space-y-3.5">
              {[
                {
                  icon: FaLocationDot,
                  color: "text-rose-400",
                  bg: "rgba(251,113,133,0.1)",
                  border: "rgba(251,113,133,0.2)",
                  content: (
                    <p className="text-sm text-white leading-relaxed">
                      18‑B, Ground Floor, Basant Vihar, Gwalior,<br />Madhya Pradesh, 474004
                    </p>
                  ),
                },
                {
                  icon: FaPhone,
                  color: "text-sky-400",
                  bg: "rgba(56,189,248,0.1)",
                  border: "rgba(56,189,248,0.2)",
                  content: (
                    <a href="tel:+9102269621912" className="text-sm text-white hover:text-white transition-colors">
                      +91 022-69621912
                    </a>
                  ),
                },
                {
                  icon: FaEnvelope,
                  color: "text-emerald-400",
                  bg: "rgba(52,211,153,0.1)",
                  border: "rgba(52,211,153,0.2)",
                  content: (
                    <a href="mailto:Info@talkfever.com" className="text-sm text-white hover:text-white transition-colors">
                      info@talkfever.com
                    </a>
                  ),
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 group">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-transform duration-300 group-hover:scale-110"
                    style={{ background: item.bg, borderColor: item.border }}
                  >
                    <item.icon className={`size-3.5 ${item.color}`} />
                  </div>
                  <div className="flex items-center">{item.content}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* ── RTA + Compliance ── */}
      <motion.div
        className="relative layout-px pb-8"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div
          className="rounded-2xl p-5 sm:p-6 border border-white/8"
          style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(8px)" }}
        >
          <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-10">

            {/* RTA address */}
            <div className="space-y-2 lg:max-w-xs shrink-0">
              <h5 className="text-[10px] font-bold uppercase tracking-widest text-white">
                Registrar & Share Transfer Agent
              </h5>
              <div className="flex gap-2.5">
                <FaLocationDot className="size-3.5 text-rose-400 mt-1 shrink-0" />
                <p className="text-xs text-white leading-relaxed">
                  <span className="block font-semibold text-white mb-0.5">SAG Infotech Private Limited (SAG RTA)</span>
                  B-9, 2nd & 3rd Floor, Behind WTP South Block, Mahalaxmi Nagar,
                  Malviya Nagar, Jaipur, Rajasthan, 302017
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px self-stretch bg-white/8" />

            {/* Compliance codes */}
            <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {complianceBadges.map((badge) => (
                <div key={badge.label} className="space-y-1">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-white">
                    {badge.label}
                  </span>
                  <p className="text-xs font-mono font-semibold text-white break-all">
                    {badge.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Bottom bar ── */}
      <div
        className="relative layout-px py-5 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3"
      >
        <p className="text-[11px] text-white">
          © {new Date().getFullYear()} Talkfever Social Media Limited. All Rights Reserved.
        </p>
        <div className="flex items-center gap-5">
          <Link href="/privacy-policy"       className="text-[11px] text-white hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/terms-and-conditions" className="text-[11px] text-white hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
      
      <ComingSoonModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </footer>
    
    
  );
};

export default Footer;
