import React from "react";
import { motion } from "motion/react";
import { Check, Compass, Calendar, Salad, Shield, Sparkles } from "lucide-react";

export default function SolutionSection() {
  const benefits = [
    {
      title: "Strukturierter 30-Tage Plan",
      desc: "Kein Rätselraten mehr. Du erhältst eine klare tägliche Wegbegleitung für deinen erfolgreichen Reset.",
      icon: Calendar
    },
    {
      title: "Darmfreundliche Ernährung",
      desc: "Verstehe, welche Lebensmittel deine Verdauung unterstützen und die nützliche Flora aufbauen.",
      icon: Salad
    },
    {
      title: "Antientzündliche Lebensmittel",
      desc: "Reduziere Entzündungsherde im Körper durch gezielte, heilsame Ernährungsauswahl.",
      icon: Shield
    },
    {
      title: "Praktische Rezepte",
      desc: "Schnelle, darmgesunde Gerichte, die köstlich schmecken und deiner ganzen Familie Freude machen.",
      icon: Compass
    },
    {
      title: "Alltagstaugliche Umsetzung",
      desc: "Für vielbeschäftigte Frauen konzipiert – lässt sich perfekt in jeden stressigen Alltag integrieren.",
      icon: Sparkles
    }
  ];

  return (
    <section className="relative overflow-hidden bg-[#080808] py-20 md:py-28">
      {/* Background radial soft light */}
      <div className="absolute top-10 right-1/4 h-80 w-80 rounded-full bg-sage-500/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          
          {/* Left Column - Large text block */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold-400">Der Ansatz</span>
            
            <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-white sm:text-4xl md:text-5xl">
              Dein 30-Tage Weg zu einem besseren <span className="italic">Darmgefühl</span>
            </h2>
            
            <p className="mt-6 font-sans text-base font-light leading-relaxed text-white/70">
              Der <strong className="font-semibold text-gold-300">30-Tage Gut Reset</strong> begleitet dich Schritt für Schritt mit einfachen Strategien, darmfreundlicher Ernährung und praktischen Routinen.
            </p>
            
            <p className="mt-4 font-sans text-sm font-light leading-relaxed text-white/50">
              Dieser Ebook-Guide wurde entwickelt, um dir die Werkzeuge an die Hand zu geben, mit denen du deine Verdauung beruhigen, deinen Körper reinigen und lang anhaltende Vitalität gewinnen kannst.
            </p>

            <div className="mt-8 border-t border-white/5 pt-6 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full border border-gold-400/25 flex items-center justify-center bg-gold-400/5 text-gold-300">
                <Check className="h-5 w-5" />
              </div>
              <div>
                <p className="font-serif text-sm italic text-white/80">"Ernährung ist das Fundament deiner Gesundheit."</p>
                <p className="font-mono text-[10px] text-white/40 uppercase tracking-wider mt-1">Healthy Weg Philosophie</p>
              </div>
            </div>
          </div>

          {/* Right Column - Premium structured benefits stack */}
          <div className="lg:col-span-7">
            <div className="space-y-4">
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon;
                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group flex gap-5 rounded-2xl border border-white/5 bg-[#151515]/40 p-5 transition-all duration-300 hover:border-gold-400/20 hover:bg-[#151515]/70"
                  >
                    {/* Checked icon indicator */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-500/5 text-gold-300 border border-gold-400/10 transition-colors group-hover:bg-gold-500/15">
                      <IconComponent className="h-5 w-5" />
                    </div>

                    {/* Benefit copy */}
                    <div className="flex flex-col justify-center">
                      <h3 className="font-serif text-lg font-medium text-white transition-colors group-hover:text-gold-300">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 font-sans text-xs font-light leading-relaxed text-white/60">
                        {benefit.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
