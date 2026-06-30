import React from "react";
import { motion } from "motion/react";
import { Clock, ChefHat, Sparkles, BookOpen } from "lucide-react";

export default function RecipeSection() {
  const recipes = [
    {
      title: "Golden Gut-Healer Frühstück",
      category: "Frühstück & Start",
      time: "10 Min",
      diff: "Einfach",
      desc: "Ein wärmender, wohltuender Hirsebrei verfeinert mit entzündungshemmendem Kurkuma, Ingwer, Ceylon-Zimt und leicht verdaulichem Leinöl.",
      benefits: "Beruhigt den Magen am Morgen, liefert Ballaststoffe und gesunde Omega-3-Fettsäuren.",
      ingredients: ["Bio-Hirseflocken", "Mandelmilch (ungesüßt)", "Kurkuma & Ingwerpaste", "Echte Vanille", "Leinsamen", "Ein Hauch Imkerhonig"]
    },
    {
      title: "Microbiome Diversity Bowl",
      category: "Mittag- oder Abendessen",
      time: "15 Min",
      diff: "Mittel",
      desc: "Eine bunte, nährstoffreiche Schüssel, die auf maximale pflanzliche Diversität ausgelegt ist. Voller natürlicher Präbiotika für deine guten Bakterien.",
      benefits: "Unterstützt das Bakterienwachstum im Dickdarm und liefert sekundäre Pflanzenstoffe.",
      ingredients: ["Gedämpfter wilder Brokkoli", "Gebackener Kürbis", "Süßkartoffelspalten", "Echter Sauerkraut (roh)", "Tahini-Dressing", "Kürbiskerne"]
    },
    {
      title: "Bone-Broth-Linsensuppe",
      category: "Vitalisierendes Abendessen",
      time: "25 Min",
      diff: "Einfach",
      desc: "Eine tiefenwirksame Suppe basierend auf echter Knochenbrühe (oder veganer Shiitake-Kraftbrühe), angereichert mit roten Linsen und darmheilenden Gewürzen.",
      benefits: "Reich an Aminosäuren (L-Glutamin) und Kollagen zum Schutz der Darmschleimhaut.",
      ingredients: ["Rote Linsen", "Premium Weiderind-Knochenbrühe", "Sellerie & Karotten", "Fenchelsamen (entblähend)", "Frischer Koriander", "Meersalz & Kreuzkümmel"]
    }
  ];

  return (
    <section className="relative overflow-hidden bg-[#080808] py-20 md:py-28">
      {/* Background decoration */}
      <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-sage-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-gold-400/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold-400">Rezept-Vorschau</span>
          <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-white sm:text-4xl md:text-5xl">
            Premium Rezepte für <span className="italic">deinen Alltag</span>
          </h2>
          <p className="mt-4 font-sans text-sm font-light text-white/50 leading-relaxed">
            Gesunde Ernährung muss nicht kompliziert sein oder fad schmecken. Unsere Gerichte sind schnell zubereitet, nährend und darauf ausgelegt, deinen Darm glücklich zu machen.
          </p>
        </div>

        {/* Recipes Grid */}
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {recipes.map((recipe, index) => (
            <motion.div
              key={recipe.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={{ y: -6 }}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-white/5 bg-[#151515] p-6.5 md:p-8 shadow-lg transition-all duration-300 hover:border-gold-400/15"
            >
              <div>
                {/* Recipe Meta */}
                <div className="flex items-center justify-between text-white/40">
                  <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-gold-400">
                    {recipe.category}
                  </span>
                  <div className="flex items-center gap-3 font-mono text-[10px]">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {recipe.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <ChefHat className="h-3 w-3" /> {recipe.diff}
                    </span>
                  </div>
                </div>

                {/* Recipe Title */}
                <h3 className="mt-4 font-serif text-2xl font-medium tracking-wide text-white">
                  {recipe.title}
                </h3>

                {/* Recipe Divider */}
                <div className="my-5 h-[1px] w-full bg-gradient-to-r from-gold-400/20 via-white/5 to-transparent" />

                {/* Recipe Description */}
                <p className="font-sans text-xs font-light leading-relaxed text-white/70">
                  {recipe.desc}
                </p>

                {/* Health Benefit Callout */}
                <div className="mt-4 rounded-xl bg-sage-500/5 border border-sage-500/10 p-3 flex gap-2">
                  <Sparkles className="h-4 w-4 text-sage-400 shrink-0 mt-0.5" />
                  <p className="font-sans text-[11px] font-light leading-relaxed text-sage-300">
                    <strong className="font-medium text-sage-200">Darm-Vorteil:</strong> {recipe.benefits}
                  </p>
                </div>

                {/* Ingredients box */}
                <div className="mt-6">
                  <h4 className="font-serif text-xs uppercase tracking-widest text-white/50 mb-3 flex items-center gap-1.5">
                    <BookOpen className="h-3 w-3 text-gold-400" />
                    <span>Zutaten-Auszug</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {recipe.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="rounded-lg bg-white/5 border border-white/5 px-2.5 py-1 font-sans text-[10px] text-white/60"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer annotation */}
              <div className="mt-8 pt-4 border-t border-white/5 text-center">
                <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/30">
                  Vollständiges Rezept im Ebook
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
