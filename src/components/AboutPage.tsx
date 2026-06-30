import React from "react";
import { motion } from "motion/react";
import { Leaf, Award, Heart, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  const points = [
    {
      title: "Wissenschaft trifft Einfachheit",
      desc: "Wir übersetzen komplexe ernährungswissenschaftliche Studien in alltagstaugliche Handlungsanweisungen."
    },
    {
      title: "100% Natürlicher Ansatz",
      desc: "Unsere Rezepte und Pläne setzen ausschließlich auf echte, unverarbeitete Lebensmittel ohne Chemie."
    },
    {
      title: "Nachhaltiger Lebensstil",
      desc: "Keine kurzfristigen Crash-Diäten, sondern dauerhafte Gewohnheiten, die Freude machen."
    }
  ];

  return (
    <div className="bg-[#080808] py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-6 md:px-12">
        
        {/* Editorial Heading */}
        <div className="text-center">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400">Unsere Philosophie</span>
          <h1 className="mt-4 font-serif text-4xl font-normal leading-tight text-white sm:text-5xl md:text-6xl">
            Über <span className="italic text-gold-300">Healthy Weg</span>
          </h1>
          <div className="mx-auto mt-6 h-[1px] w-24 bg-gold-400/30" />
        </div>

        {/* Brand Text Block */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="font-sans text-lg font-light leading-relaxed text-white/80 max-w-2xl mx-auto">
            "Healthy Weg entwickelt einfache Gesundheitsguides für Menschen, die ihren Alltag bewusster gestalten und bessere Gewohnheiten aufbauen möchten."
          </p>
        </motion.div>

        {/* Visual Callout - Clean Linen Board */}
        <div className="mt-16 rounded-3xl border border-white/5 bg-[#151515] p-8 md:p-12">
          <div className="grid gap-10 md:grid-cols-2 items-center">
            
            {/* Left side: Letter from team */}
            <div>
              <h2 className="font-serif text-2xl font-medium text-white tracking-wide">
                Unser Leitbild
              </h2>
              <p className="mt-4 font-sans text-xs font-light leading-relaxed text-white/60">
                In einer Welt voller widersprüchlicher Gesundheitstrends glauben wir an die Kraft der Einfachheit. Dein Darm ist der Ausgangspunkt deiner Gesundheit. Wenn dein Darm im Gleichgewicht ist, verändert sich dein ganzer Tag: Mehr Energie, ein befreites Bauchgefühl, bessere Stimmung und eine vitale Ausstrahlung.
              </p>
              <p className="mt-3 font-sans text-xs font-light leading-relaxed text-white/60">
                Wir verzichten bewusst auf extreme Verzichtsregeln und teure, unnötige Pulver. Stattdessen vertrauen wir auf die Heilkraft natürlicher, antientzündlicher Lebensmittel.
              </p>
              
              <div className="mt-6 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-gold-500/10 border border-gold-400/20 flex items-center justify-center text-gold-300">
                  <Leaf className="h-4.5 w-4.5" />
                </div>
                <span className="font-serif italic text-sm text-white/80">
                  Für ein gesundes & leichtes Körpergefühl.
                </span>
              </div>
            </div>

            {/* Right side: Clean checklist */}
            <div className="space-y-4 border-t border-white/5 pt-8 md:border-t-0 md:pt-0 md:pl-6 md:border-l md:border-white/5">
              <h3 className="font-mono text-xs uppercase tracking-widest text-gold-400">
                Wofür wir stehen
              </h3>
              
              <div className="space-y-4 mt-4">
                {points.map((pt) => (
                  <div key={pt.title} className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-sage-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-serif text-sm font-medium text-white">
                        {pt.title}
                      </h4>
                      <p className="mt-1 font-sans text-[11px] font-light leading-relaxed text-white/50">
                        {pt.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
