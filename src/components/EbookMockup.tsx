import React from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export default function EbookMockup() {
  return (
    <div className="relative flex items-center justify-center p-4 md:p-8 select-none [perspective:1200px]">
      {/* Decorative blurred background aura */}
      <div className="absolute -inset-4 rounded-full bg-gold-400/5 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sage-500/5 blur-3xl" />

      {/* 3D Book wrapper with hover effects */}
      <motion.div
        initial={{ opacity: 0, y: 30, rotateY: 15, rotateX: 5 }}
        animate={{ opacity: 1, y: 0, rotateY: -16, rotateX: 10, rotateZ: -2 }}
        whileHover={{ rotateY: -8, rotateX: 5, rotateZ: -1, scale: 1.02 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative h-[420px] w-[300px] cursor-pointer rounded-r-xl bg-[#151515] shadow-[25px_30px_55px_-10px_rgba(0,0,0,0.85)] transition-shadow duration-500 hover:shadow-[35px_40px_70px_-5px_rgba(0,0,0,0.95)] [transform-style:preserve-3d]"
      >
        {/* Book Spine (left thickness to create 3D illusion) */}
        <div 
          className="absolute top-0 bottom-0 left-0 w-[24px] origin-left bg-gradient-to-r from-neutral-900 via-neutral-800 to-[#1c1c1c] [transform:rotateY(-90deg)_translateX(-12px)]"
          style={{ 
            borderRight: "1px solid rgba(255, 255, 255, 0.05)",
            borderLeft: "1px solid rgba(0, 0, 0, 0.6)"
          }}
        />

        {/* Outer Highlight for 3D Spine corner */}
        <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-white/10 to-transparent pointer-events-none z-10" />

        {/* Book Cover Content */}
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-lg border border-white/5 bg-gradient-to-br from-[#1c1c1c] to-[#0e0e0e] p-7 text-white">
          
          {/* Subtle light reflection sheen */}
          <div className="absolute -inset-full rotate-45 bg-gradient-to-r from-transparent via-white/5 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

          {/* Cover Header */}
          <div className="flex flex-col items-center border-b border-white/5 pb-4 text-center">
            <span className="font-serif text-[11px] font-medium uppercase tracking-[0.3em] text-gold-300">
              HEALTHY WEG
            </span>
            <div className="mt-1 h-[1px] w-12 bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />
            <span className="mt-2 font-mono text-[8px] uppercase tracking-[0.2em] text-white/40">
              PREMIUM HEALTH EDITION
            </span>
          </div>

          {/* Central Cover Content */}
          <div className="my-auto flex flex-col items-center text-center">
            {/* Elegant botanical SVG line art in sage green */}
            <div className="relative mb-6 flex h-24 w-24 items-center justify-center text-sage-400/80">
              <svg
                viewBox="0 0 100 100"
                className="h-20 w-20 stroke-current stroke-1 fill-none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Sage Botanical leaf illustration */}
                <path d="M50,90 C50,90 50,50 50,20" />
                <path d="M50,75 C30,70 25,50 45,45 C50,45 50,60 50,75 Z" className="fill-sage-500/10" />
                <path d="M50,55 C70,50 75,30 55,25 C50,25 50,40 50,55 Z" className="fill-sage-500/10" />
                <path d="M50,40 C35,35 30,15 48,12 C50,12 50,25 50,40 Z" className="fill-sage-500/10" />
                <path d="M50,65 C65,60 68,42 52,38 C50,38 50,50 50,65 Z" className="fill-sage-500/10" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-16 w-16 rounded-full border border-gold-400/10" />
              </div>
            </div>

            {/* Book Title */}
            <h3 className="font-serif text-3xl font-bold tracking-normal text-white">
              30-Tage
            </h3>
            <h2 className="mt-1 font-serif text-4xl font-extrabold tracking-wide text-gold-300">
              Gut Reset
            </h2>

            {/* Divider */}
            <div className="my-4 h-0.5 w-16 bg-gold-400/20" />

            {/* Book Subtitle */}
            <p className="font-sans text-xs font-light leading-relaxed tracking-wide text-white/80 max-w-[200px]">
              Darmgesundheit & antientzündliche Ernährung
            </p>
          </div>

          {/* Cover Footer */}
          <div className="mt-auto border-t border-white/5 pt-4 text-center">
            <div className="flex items-center justify-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-gold-300/90">
              <Sparkles className="h-2.5 w-2.5" />
              <span>Der 30-Tage Plan</span>
            </div>
            <p className="mt-1.5 font-sans text-[9px] font-medium tracking-wide text-white/40">
              FÜR MEHR ENERGIE & WOHLBEFINDEN
            </p>
          </div>
        </div>

        {/* Pages realistic edge (Right side and bottom of book) */}
        <div 
          className="absolute top-[1px] bottom-[1px] right-0 w-[12px] bg-gradient-to-r from-neutral-200 via-neutral-100 to-neutral-300 [transform:rotateY(90deg)_translateX(6px)]"
          style={{ 
            boxShadow: "inset 0 0 5px rgba(0,0,0,0.15)",
            background: "repeating-linear-gradient(90deg, #f5f5f5, #f5f5f5 1px, #e8e8e8 1px, #e8e8e8 2px)"
          }}
        />

        {/* Shadow base underneath */}
        <div className="absolute -bottom-10 left-4 right-4 h-5 bg-black/60 blur-xl rounded-full pointer-events-none" />
      </motion.div>
    </div>
  );
}
