import React from "react";
import { motion } from "motion/react";
import { HelpCircle, AlertTriangle, BatteryLow, RefreshCw, Cookie, FlameKindling } from "lucide-react";

export default function ProblemSection() {
  const problems = [
    {
      id: "prob-1",
      title: "Blähbauch",
      description: "Mahlzeiten fühlen sich manchmal schwer an und sorgen für ein unangenehmes Völlegefühl.",
      icon: AlertTriangle,
      accent: "border-red-400/20 text-red-300"
    },
    {
      id: "prob-2",
      title: "Wenig Energie",
      description: "Du möchtest dich wieder vitaler und fitter fühlen, anstatt ständig müde durch den Tag zu gehen.",
      icon: BatteryLow,
      accent: "border-amber-400/20 text-amber-300"
    },
    {
      id: "prob-3",
      title: "Verdauung",
      description: "Dein Körper signalisiert dir Unruhe und braucht natürliche, sanfte Unterstützung von innen.",
      icon: RefreshCw,
      accent: "border-sage-400/20 text-sage-300"
    },
    {
      id: "prob-4",
      title: "Heißhunger",
      description: "Du wünschst dir mehr Kontrolle über deine Ernährung und weniger unkontrollierte Snacks.",
      icon: Cookie,
      accent: "border-gold-400/20 text-gold-300"
    },
    {
      id: "prob-5",
      title: "Unwohlsein",
      description: "Du möchtest wieder mehr Vertrauen in deinen Körper gewinnen und dich rundum wohlfühlen.",
      icon: FlameKindling,
      accent: "border-purple-400/20 text-purple-300"
    }
  ];

  return (
    <section className="relative overflow-hidden bg-[#151515] py-20 md:py-28 border-t border-b border-white/5">
      {/* Soft background aura */}
      <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold-400">Heutige Symptome</span>
          <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-white sm:text-4xl md:text-5xl">
            Fühlst du dich oft nicht im <span className="italic">Gleichgewicht</span>?
          </h2>
          <p className="mt-4 font-sans text-sm font-light text-white/50 leading-relaxed max-w-xl mx-auto">
            Viele Frauen kennen dieses Gefühl. Unser Darm beeinflusst nicht nur unsere Verdauung, sondern auch unsere Energie, Haut und unser gesamtes seelisches Wohlbefinden.
          </p>
        </div>

        {/* Dynamic layout for the 5 cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {problems.map((prob, index) => {
            const IconComponent = prob.icon;
            return (
              <motion.div
                key={prob.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, borderColor: "rgba(197, 162, 81, 0.2)" }}
                className={`flex flex-col justify-between rounded-2xl border border-white/5 bg-gradient-to-b from-neutral-900/80 to-neutral-950/80 p-6.5 transition-all duration-300`}
              >
                <div>
                  {/* Icon wrapper */}
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/80 border border-white/5 mb-6">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  
                  {/* Problem Title */}
                  <h3 className="font-serif text-xl font-medium tracking-wide text-white">
                    {prob.title}
                  </h3>
                  
                  {/* Problem Description */}
                  <p className="mt-3 font-sans text-xs font-light leading-relaxed text-white/60">
                    {prob.description}
                  </p>
                </div>
                
                {/* Accent indicator */}
                <div className="mt-6 flex items-center gap-1">
                  <div className="h-1.5 w-1.5 rounded-full bg-gold-400/40" />
                  <span className="font-mono text-[9px] uppercase tracking-widest text-gold-400/40">Healthy Reset</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
