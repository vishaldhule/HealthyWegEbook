import React from "react";
import { motion } from "motion/react";
import { BookOpen, Sparkles, Compass, AlertCircle } from "lucide-react";

export default function InsideSection() {
  const chapters = [
    {
      num: "01",
      page: "S. 06",
      title: "Der Darm als Zentrum deiner Gesundheit",
      subtitle: "Die wissenschaftlichen Grundlagen verständlich erklärt",
      points: [
        "Das Mikrobiom und sein Einfluss auf Wohlbefinden & Haut",
        "Wie Entzündungen entstehen und wie Ernährung sie stoppt",
        "Die Darm-Hirn-Achse: Warum der Darm deine Stimmung steuert"
      ]
    },
    {
      num: "02",
      page: "S. 22",
      title: "Der 30-Tage Gut Reset",
      subtitle: "Dein strukturierter 3-Phasen-Ablaufplan",
      points: [
        "Tag 1–7: Die Entlastungsphase (Sanfter Start)",
        "Tag 8–21: Die Aufbauphase (Floraerweiterung & Diversität)",
        "Tag 22–30: Die Integrationsphase (Routinen festigen)"
      ]
    },
    {
      num: "03",
      page: "S. 45",
      title: "Umsetzung in die Praxis",
      subtitle: "Rezepte & Küchen-Hacks für jeden Tag",
      points: [
        "Darmfreundliche Lebensmittel auf einen Blick (Einkaufsliste)",
        "Einfache Kochtechniken, die Nährstoffe optimal bewahren",
        "Leckere, entzündungshemmende Frühstücks-, Mittags- und Abendideen"
      ]
    },
    {
      num: "04",
      page: "S. 68",
      title: "Die Supplement Masterclass",
      subtitle: "Gezielte Unterstützung durch Mikronährstoffe",
      points: [
        "Wann Probiotika, Präbiotika und L-Glutamin sinnvoll sind",
        "Vitamine & Mineralien für eine intakte Darmschleimhaut",
        "Qualitätsmerkmale: Worauf du beim Kauf wirklich achten musst"
      ]
    },
    {
      num: "05",
      page: "S. 82",
      title: "Der Real Life Survival Guide",
      subtitle: "Gesunde Gewohnheiten langfristig halten",
      points: [
        "Wie du auswärts darmfreundlich isst (Restaurant-Kniffe)",
        "Stressmanagement und Schlaf als verborgene Darm-Booster",
        "Umgang mit Ausnahmen ohne schlechtes Gewissen"
      ]
    }
  ];

  return (
    <section className="relative overflow-hidden bg-[#151515] py-20 md:py-28 border-t border-b border-white/5">
      {/* Organic radial soft lights */}
      <div className="absolute top-1/4 left-10 h-96 w-96 rounded-full bg-gold-400/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 h-96 w-96 rounded-full bg-sage-500/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-4xl px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold-400">Inhaltsverzeichnis</span>
          <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-white sm:text-4xl md:text-5xl">
            Was dich im <span className="italic">Guide</span> erwartet
          </h2>
          <p className="mt-4 font-sans text-sm font-light text-white/50 leading-relaxed max-w-lg mx-auto">
            Ein sorgfältig strukturierter Ratgeber, der komplexe Darmwissenschaft in mundgerechte, alltagstaugliche Kapitel verpackt.
          </p>
        </div>

        {/* Premium Book Interface Layout */}
        <div className="mt-16 overflow-hidden rounded-3xl border border-white/5 bg-[#0e0e0e] shadow-2xl shadow-black/80">
          
          {/* Book Header Margin / Meta */}
          <div className="flex items-center justify-between border-b border-white/5 bg-neutral-900/40 px-6 py-4 md:px-10">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-gold-400" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Healthy Weg • Ebook Edition</span>
            </div>
            <div className="rounded-full bg-sage-500/10 px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-sage-400">
              92 Seiten PDF
            </div>
          </div>

          {/* Table of Contents List */}
          <div className="divide-y divide-white/5 px-6 py-4 md:px-10">
            {chapters.map((chapter, index) => (
              <motion.div
                key={chapter.num}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group py-6 md:py-8"
              >
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
                  <div className="flex items-baseline gap-4 md:gap-6">
                    {/* Chapter Number */}
                    <span className="font-serif text-2xl font-semibold text-gold-400/80 group-hover:text-gold-300">
                      {chapter.num}
                    </span>
                    
                    {/* Chapter Title & Subtitle */}
                    <div>
                      <h3 className="font-serif text-xl font-medium tracking-wide text-white group-hover:text-gold-100 transition-colors">
                        {chapter.title}
                      </h3>
                      <p className="mt-1 font-sans text-xs font-light text-white/40 italic">
                        {chapter.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Page indicator */}
                  <div className="hidden md:block font-mono text-xs text-white/30 tracking-widest group-hover:text-gold-400/60">
                    {chapter.page}
                  </div>
                </div>

                {/* Sub-bullets displayed on hover or subtle state */}
                <div className="mt-4 ml-8 md:ml-12 pl-1 border-l border-gold-400/10">
                  <ul className="space-y-2">
                    {chapter.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-xs text-white/60 font-light">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-400/50" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Book Footer Summary Banner */}
          <div className="border-t border-white/5 bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 px-6 py-6 md:px-10 text-center">
            <p className="font-sans text-xs font-light text-white/50 leading-relaxed">
              Zusätzlich erhältst du praktische <strong className="font-medium text-gold-300">Cheatsheets, Lebensmitteltabellen und Ausfüllpläne</strong> als sofort einsatzbereite Begleitmaterialien im Ebook.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
