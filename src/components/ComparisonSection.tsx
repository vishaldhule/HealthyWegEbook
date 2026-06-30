import React from "react";
import { motion } from "motion/react";
import { X, Check, ShieldAlert, Sparkles } from "lucide-react";

export default function ComparisonSection() {
  const badPoints = [
    { title: "Extreme Diäten", desc: "Verzicht auf ganze Makronährstoffgruppen, der den Körper stresst." },
    { title: "Hungern", desc: "Zerstörung des Stoffwechsels und Einladung für Heißhungerattacken." },
    { title: "Komplizierte Regeln", desc: "Stundenlanges Abwiegen und Zählen, das im Alltag unrealistisch ist." }
  ];

  const goodPoints = [
    { title: "Klare Struktur", desc: "Tag für Tag wissen, was dem Körper guttut – ohne Verwirrung." },
    { title: "Natürliche Lebensmittel", desc: "Echte Nahrung, die entzündungshemmend und nährstoffreich ist." },
    { title: "Nachhaltige Gewohnheiten", desc: "Schrittweise Änderungen, die mühelos zu deiner Routine werden." },
    { title: "Einfache Umsetzung", desc: "Alltagstaugliche Rezepte und schnelle Zubereitung für jede Lebenslage." }
  ];

  return (
    <section className="relative overflow-hidden bg-[#080808] py-20 md:py-28">
      {/* Background glowing gradients */}
      <div className="absolute top-1/2 left-10 h-[300px] w-[300px] rounded-full bg-red-500/5 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 h-[300px] w-[300px] rounded-full bg-sage-500/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold-400">Vergleich</span>
          <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-white sm:text-4xl md:text-5xl">
            Kein komplizierter Plan. <span className="italic">Ein klarer Weg.</span>
          </h2>
          <p className="mt-4 font-sans text-sm font-light text-white/50 leading-relaxed">
            Schluss mit Verwirrung und extremen Dogmen. Es geht nicht um Perfektion, sondern um die richtige biologische Unterstützung deines Darms.
          </p>
        </div>

        {/* Comparison grid */}
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          
          {/* Left Column - Bad (NICHT) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-red-500/10 bg-gradient-to-b from-[#151212] to-[#0e0a0a] p-8 md:p-10 shadow-xl"
          >
            {/* Top red glow bar */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-red-500/20" />
            
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <span className="font-serif text-xl tracking-wider uppercase text-red-300 font-semibold">NICHT</span>
            </div>

            <div className="mt-8 space-y-6">
              {badPoints.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-400">
                    <X className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-medium text-white/90">{item.title}</h4>
                    <p className="mt-1 font-sans text-xs font-light text-white/50 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Good (STATTdessen) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-sage-500/10 bg-gradient-to-b from-[#101311] to-[#0a0d0b] p-8 md:p-10 shadow-xl"
          >
            {/* Top green glow bar */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-sage-500/20" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-500/10 text-sage-300 border border-sage-500/20">
                  <Sparkles className="h-5 w-5" />
                </div>
                <span className="font-serif text-xl tracking-wider uppercase text-sage-300 font-semibold">STATTdessen</span>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-gold-400 bg-gold-400/10 px-2.5 py-1 rounded-full border border-gold-400/20">Empfohlen</span>
            </div>

            <div className="mt-8 space-y-6">
              {goodPoints.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-500/20 text-sage-300">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-medium text-white/90">{item.title}</h4>
                    <p className="mt-1 font-sans text-xs font-light text-white/50 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
