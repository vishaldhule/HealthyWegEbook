import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Flame, Heart, Sparkles } from "lucide-react";

export default function ProcessSection() {
  const phases = [
    {
      num: "PHASE 1",
      days: "Tag 1–7",
      title: "Entlasten",
      subtitle: "Sanfte Beruhigung des Verdauungssystems",
      desc: "In der ersten Woche reduzieren wir schwer verdauliche und entzündungsfördernde Lebensmittel. Wir entlasten den Darmtrakt, beruhigen die Schleimhäute und leiten sanft die Regeneration ein.",
      icon: Flame,
      color: "from-amber-400/20 to-amber-500/5 text-amber-300 border-amber-500/20"
    },
    {
      num: "PHASE 2",
      days: "Tag 8–21",
      title: "Darmflora stärken",
      subtitle: "Gezielter Aufbau von nützlichen Bakterienstämmen",
      desc: "Die Hauptphase konzentriert sich auf die Diversität. Durch darmfreundliche Ballaststoffe, Präbiotika und fermentierte Nahrung bauen wir ein gesundes, widerstandsfähiges Mikrobiom auf.",
      icon: Heart,
      color: "from-sage-400/20 to-sage-500/5 text-sage-300 border-sage-500/20"
    },
    {
      num: "PHASE 3",
      days: "Tag 22–30",
      title: "Gesunde Routinen etablieren",
      subtitle: "Nachhaltige Integration in deinen Alltag",
      desc: "In der letzten Phase verankern wir die neuen Essgewohnheiten fest in deinem Alltag. Du erfährst, wie du dein neu gewonnenes, leichtes Körpergefühl langfristig erhältst und stabilisierst.",
      icon: Sparkles,
      color: "from-gold-400/20 to-gold-500/5 text-gold-300 border-gold-500/20"
    }
  ];

  return (
    <section className="relative overflow-hidden bg-[#151515] py-20 md:py-28 border-t border-b border-white/5">
      {/* Background soft lighting */}
      <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/5 blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold-400">Der Ablauf</span>
          <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-white sm:text-4xl md:text-5xl">
            In 3 Phasen zum <span className="italic">Erfolg</span>
          </h2>
          <p className="mt-4 font-sans text-sm font-light text-white/50 leading-relaxed">
            Dein Darm verändert sich nicht über Nacht. Unser 30-Tage-Prozess gibt deinem Körper die nötige Zeit, um sich umzustellen, aufzubauen und zu stabilisieren.
          </p>
        </div>

        {/* Timeline Desktop/Mobile */}
        <div className="mt-20 relative">
          
          {/* Central connecting line (Desktop only) */}
          <div className="absolute top-1/2 left-0 right-0 hidden h-[1px] -translate-y-1/2 bg-gradient-to-r from-transparent via-gold-400/20 to-transparent lg:block" />

          <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
            {phases.map((phase, index) => {
              const IconComponent = phase.icon;
              return (
                <motion.div
                  key={phase.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative group"
                >
                  {/* Timeline Node Badge */}
                  <div className="flex items-center gap-4 mb-6">
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-gold-400/80">
                      {phase.num}
                    </span>
                    <div className="h-[1px] flex-grow bg-white/5 lg:hidden" />
                    <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1 font-mono text-[10px] text-white/60">
                      {phase.days}
                    </span>
                  </div>

                  {/* Elegant Content Card */}
                  <div className={`rounded-2xl border border-white/5 bg-gradient-to-b ${phase.color} p-6.5 md:p-8 h-full transition-all duration-300 hover:border-gold-400/25`}>
                    
                    {/* Glowing Accent Icon */}
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black/40 border border-white/5 text-current mb-6 shadow-inner">
                      <IconComponent className="h-5 w-5" />
                    </div>

                    <h3 className="font-serif text-2xl font-semibold tracking-wide text-white">
                      {phase.title}
                    </h3>
                    
                    <p className="mt-1 font-sans text-xs italic font-light text-white/50">
                      {phase.subtitle}
                    </p>

                    <p className="mt-4 font-sans text-xs font-light leading-relaxed text-white/70">
                      {phase.desc}
                    </p>

                  </div>

                  {/* Floating Arrow indicators between stages (Desktop only) */}
                  {index < 2 && (
                    <div className="absolute top-1/2 -right-4 z-20 hidden -translate-y-1/2 text-gold-400/40 lg:block">
                      <ArrowRight className="h-6 w-6 animate-pulse" />
                    </div>
                  )}

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
