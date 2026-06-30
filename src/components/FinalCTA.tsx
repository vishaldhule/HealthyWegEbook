import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ShieldCheck, Download, Sparkles } from "lucide-react";
import EbookMockup from "./EbookMockup";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#080808] py-24 lg:py-32">
      {/* Background radial soft light for focal purchase attention */}
      <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/5 blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-6 md:px-12 relative z-10">
        
        {/* Premium bordered card wrap */}
        <div className="rounded-3xl border border-white/5 bg-gradient-to-br from-[#121212] via-[#0c0c0c] to-[#121212] p-8 md:p-16 shadow-2xl">
          
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            
            {/* Left Column - Mockup display */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="scale-90 md:scale-100">
                <EbookMockup />
              </div>
            </div>

            {/* Right Column - Purchasing panel */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              
              {/* Gold luxury emblem */}
              <div className="inline-flex items-center gap-2 rounded-full bg-gold-500/10 border border-gold-400/30 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-gold-300">
                <Sparkles className="h-3 w-3" />
                <span>Limitierter Aktionspreis</span>
              </div>

              {/* Main Headline */}
              <h2 className="mt-5 font-serif text-3xl font-normal leading-tight text-white sm:text-4xl">
                Starte deinen 30-Tage Darm Reset <span className="italic">heute</span>
              </h2>

              {/* Text */}
              <p className="mt-4 font-sans text-sm font-light leading-relaxed text-white/70">
                Erhalte sofort Zugriff auf den kompletten Guide und beginne deinen Weg zu mehr Wohlbefinden, neuer Energie und einem rundum leichten Körpergefühl.
              </p>

              {/* Offer card with pricing detail */}
              <div className="mt-8 w-full rounded-2xl border border-white/5 bg-black/40 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-serif text-lg text-white font-medium">30-Tage Gut Reset Guide</p>
                    <p className="font-sans text-[11px] text-white/40 mt-0.5">Sofortiger digitaler PDF-Download</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-xs text-white/40 line-through block">29€</span>
                    <span className="font-serif text-3xl font-semibold text-gold-300">9€</span>
                  </div>
                </div>

                <div className="mt-4 border-t border-white/5 pt-4 grid grid-cols-2 gap-3 text-white/50 text-[10px] font-sans">
                  <div className="flex items-center gap-2">
                    <Download className="h-3.5 w-3.5 text-sage-400" />
                    <span>Sofortiger Zugriff</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-sage-400" />
                    <span>Sicherer Bezahlprozess</span>
                  </div>
                </div>
              </div>

              {/* Main Button */}
              <div className="mt-8 w-full">
                <a
                  href="https://kerwinjames.gumroad.com/l/30TageGutReset"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-gold-500 to-gold-400 py-4.5 text-center text-sm font-bold uppercase tracking-wider text-black transition-all duration-300 hover:from-gold-400 hover:to-gold-300 hover:scale-[1.01] hover:shadow-xl hover:shadow-gold-500/10"
                >
                  <span>Jetzt Ebook kaufen</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              {/* German microcopy */}
              <p className="mt-4 text-center w-full font-sans text-[10px] text-white/30">
                Nach dem Kauf wirst du sofort zum PDF-Download weitergeleitet. Keine Abofalle. Einmalzahlung.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
