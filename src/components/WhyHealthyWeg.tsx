import React from "react";
import { motion } from "motion/react";
import { Sparkles, LayoutGrid, Zap, HeartHandshake } from "lucide-react";

export default function WhyHealthyWeg() {
  const values = [
    {
      title: "Premium Inhalte",
      desc: "Unsere Konzepte basieren auf fundiertem Ernährungswissen. Keine leeren Marketing-Versprechen, sondern echte biologische Hebel.",
      icon: Sparkles
    },
    {
      title: "Klare Struktur",
      desc: "Keine Verwirrung. Wir gliedern komplexe biologische Abläufe in verständliche, glasklare Schritt-für-Schritt-Pläne.",
      icon: LayoutGrid
    },
    {
      title: "Praktische Umsetzung",
      desc: "Einkaufslisten, anwendbare Rezepte und unkomplizierte Handlungsanweisungen, die sich ohne Aufwand sofort umsetzen lassen.",
      icon: Zap
    },
    {
      title: "Nachhaltiger Ansatz",
      desc: "Kein Jojo-Effekt oder Radikal-Entzug. Wir etablieren darmfreundliche Gewohnheiten, die dir dein Leben lang erhalten bleiben.",
      icon: HeartHandshake
    }
  ];

  return (
    <section className="relative overflow-hidden bg-[#151515] py-20 md:py-28 border-t border-b border-white/5">
      {/* Background radial glowing light */}
      <div className="absolute top-1/2 left-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sage-500/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold-400">Das Versprechen</span>
          <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-white sm:text-4xl md:text-5xl">
            Warum <span className="italic">Healthy Weg</span>?
          </h2>
          <p className="mt-5 font-sans text-sm font-light text-white/70 leading-relaxed">
            Healthy Weg steht für einfache, natürliche und alltagstaugliche Gesundheitskonzepte.
          </p>
        </div>

        {/* Brand Promises Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((val, index) => {
            const IconComponent = val.icon;
            return (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, borderColor: "rgba(197, 162, 81, 0.2)" }}
                className="rounded-2xl border border-white/5 bg-[#080808]/70 p-6.5 md:p-8 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Icon badge */}
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold-400/5 text-gold-300 border border-gold-400/10 mb-6">
                    <IconComponent className="h-5 w-5" />
                  </div>

                  <h3 className="font-serif text-lg font-medium text-white tracking-wide">
                    {val.title}
                  </h3>

                  <p className="mt-3 font-sans text-xs font-light leading-relaxed text-white/50">
                    {val.desc}
                  </p>
                </div>

                {/* Micro branding stamp */}
                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="font-mono text-[8px] uppercase tracking-wider text-white/30">Healthy Weg Standard</span>
                  <div className="h-1.5 w-1.5 rounded-full bg-sage-400/50" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
