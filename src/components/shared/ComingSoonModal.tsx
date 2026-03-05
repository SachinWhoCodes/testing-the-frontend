"use client";

import { useEffect, useRef } from "react";
import { X, Rocket, Clock, Sparkles } from "lucide-react";

interface ComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ComingSoonModal = ({ isOpen, onClose }: ComingSoonModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Investor Platform Coming Soon"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-4 duration-500"
      >
        {/* Top gradient bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-primary-blue via-indigo-400 to-purple-500" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all duration-200"
          aria-label="Close"
        >
          <X className="size-5" />
        </button>

        {/* Content */}
        <div className="px-8 pt-8 pb-10 text-center">
          {/* Icon cluster */}
          <div className="relative inline-flex items-center justify-center mb-6">
            <div className="w-20 h-20 rounded-2xl bg-primary-blue/8 border border-primary-blue/15 flex items-center justify-center">
              <Rocket className="size-9 text-primary-blue" strokeWidth={1.5} />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center">
              <Sparkles className="size-4 text-amber-500" strokeWidth={1.5} />
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2 leading-tight">
            Investor Platform is{" "}
            <span className="text-primary-blue">Coming Soon</span>
          </h2>

          {/* Sub-heading */}
          <p className="text-slate-500 text-base mb-6 leading-relaxed max-w-sm mx-auto">
            Our team is working day and night to build you an extraordinary investor experience. We're almost there!
          </p>

          {/* Status card */}
          <div className="bg-slate-50 rounded-2xl p-5 mb-7 border border-slate-100 text-left space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm text-slate-700 font-medium">Platform architecture - Complete</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm text-slate-700 font-medium">Investor dashboard - Complete</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-sm text-slate-700 font-medium">Security & compliance review - In progress</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-slate-300" />
              <span className="text-sm text-slate-500 font-medium">Public launch - Very soon</span>
            </div>
          </div>

          {/* CTA area */}
          <div className="flex items-center justify-center gap-2 text-slate-500 text-sm mb-6">
            <Clock className="size-4" />
            <span>We'll notify you the moment we go live</span>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-primary-blue text-white rounded-full py-3.5 font-semibold text-sm hover:bg-primary-blue/90 transition-all duration-200 hover:shadow-lg hover:shadow-primary-blue/20"
          >
            Got it, keep me posted!
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComingSoonModal;
