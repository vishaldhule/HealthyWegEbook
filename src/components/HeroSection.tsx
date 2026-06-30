import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Sparkles, ShieldCheck } from "lucide-react";
import EbookMockup from "./EbookMockup";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#080808] py-16 md:py-24 lg:py-32">
      {/* Absolute background visual highlights */}
      <div className="absolute top-0 left-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 h-[400px] w-[400px] rounded-full bg-sage-500/5 blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Column - Copy & Call to Action */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Premium Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-gold-400/20 bg-gold-500/5 px-4.5 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-300"
            >
              <Sparkles className="h-3.5 w-3.5 animate-pulse text-gold-400" />
              <span>Digitales Ebook • Sofortiger Zugriff</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-6 font-serif text-4xl font-normal leading-[1.15] text-white sm:text-5xl lg:text-6xl"
            >
              30 Tage zu mehr{" "}
              <span className="italic text-gold-300 relative">
                Energie
                <span className="absolute bottom-1 left-0 right-0 h-[2px] bg-gold-400/20" />
              </span>
              , einem gesunden Darm und einem besseren{" "}
              <span className="italic font-serif">Körpergefühl</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 font-sans text-base font-light leading-relaxed text-white/70 sm:text-lg lg:max-w-2xl"
            >
              Der einfache Darm Reset für Frauen, die ihre Ernährung verbessern, ihren Körper bewusster unterstützen und neue gesunde Gewohnheiten aufbauen möchten.
            </motion.p>

            {/* Price tag & Call to Action Container */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6 w-full sm:w-auto"
            >
              {/* Price Tag with luxury border */}
              <div className="flex flex-col items-start border-l-2 border-gold-400/60 pl-4 py-1">
                <span className="font-mono text-xs uppercase tracking-widest text-white/50">Investition</span>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-3xl font-semibold text-white">9€</span>
                  <span className="font-mono text-xs text-white/40 line-through">29€</span>
                </div>
              </div>

              {/* Main Button */}
              <a
                href="https://kerwinjames.gumroad.com/l/30TageGutReset"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-gold-500 to-gold-400 px-8 py-4.5 text-sm font-bold uppercase tracking-wider text-black shadow-lg shadow-gold-500/10 transition-all duration-300 hover:scale-[1.02] hover:from-gold-400 hover:to-gold-300 hover:shadow-gold-500/20"
              >
                <span>Ebook sichern – jetzt starten</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-y-2 gap-x-6 text-white/40"
            >
              <div className="flex items-center gap-2 text-xs">
                <ShieldCheck className="h-4 w-4 text-sage-400" />
                <span>100% Sichere Zahlung über Gumroad</span>
              </div>
              <div className="hidden sm:block h-3 w-[1px] bg-white/10" />
              <div className="text-xs">
                <span>PDF Format • Kompatibel mit allen Geräten</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column - Ebook cover with physical depth */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            <EbookMockup />
          </div>

        </div>
      </div>
    </section>
  );
}
