import React from "react";
import { ArrowUp, Sparkles, Mail, ShieldCheck } from "lucide-react";

interface FooterProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Footer({ activeTab, setActiveTab }: FooterProps) {
  
  const handleNav = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5 py-16 text-white/50 relative overflow-hidden">
      
      {/* Footer grid */}
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          
          {/* Column 1 - Brand Info */}
          <div className="md:col-span-5 flex flex-col items-start">
            <button
              onClick={() => handleNav("home")}
              className="group flex flex-col items-start text-left focus:outline-none"
            >
              <span className="font-serif text-2xl font-semibold tracking-wider text-white transition-colors group-hover:text-gold-300">
                Healthy Weg
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-sage-400">
                Wellness & Balance
              </span>
            </button>
            <p className="mt-4 font-sans text-xs font-light leading-relaxed max-w-xs text-white/40">
              Einfache, wissenschaftlich fundierte und alltagstaugliche Gesundheitskonzepte für Frauen, die ihr Wohlbefinden selbst in die Hand nehmen möchten.
            </p>
          </div>

          {/* Column 2 - Main Navigation */}
          <div className="md:col-span-3 flex flex-col items-start gap-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/70 font-bold">Navigation</span>
            <button
              onClick={() => handleNav("home")}
              className={`font-sans text-xs font-light hover:text-gold-300 transition-colors ${
                activeTab === "home" ? "text-gold-300 font-medium" : "text-white/50"
              }`}
            >
              Startseite
            </button>
            <button
              onClick={() => handleNav("about")}
              className={`font-sans text-xs font-light hover:text-gold-300 transition-colors ${
                activeTab === "about" ? "text-gold-300 font-medium" : "text-white/50"
              }`}
            >
              Über uns
            </button>
            <button
              onClick={() => handleNav("contact")}
              className={`font-sans text-xs font-light hover:text-gold-300 transition-colors ${
                activeTab === "contact" ? "text-gold-300 font-medium" : "text-white/50"
              }`}
            >
              Kontakt
            </button>
          </div>

          {/* Column 3 - Legal Documents */}
          <div className="md:col-span-3 flex flex-col items-start gap-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/70 font-bold">Rechtliches</span>
            <button
              onClick={() => handleNav("impressum")}
              className={`font-sans text-xs font-light hover:text-gold-300 transition-colors ${
                activeTab === "impressum" ? "text-gold-300 font-medium" : "text-white/50"
              }`}
            >
              Impressum
            </button>
            <button
              onClick={() => handleNav("datenschutz")}
              className={`font-sans text-xs font-light hover:text-gold-300 transition-colors ${
                activeTab === "datenschutz" ? "text-gold-300 font-medium" : "text-white/50"
              }`}
            >
              Datenschutzerklärung
            </button>
            <a
              href="https://gumroad.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs font-light hover:text-gold-300 transition-colors"
            >
              Gumroad Datenschutz
            </a>
          </div>

          {/* Column 4 - Back to top */}
          <div className="md:col-span-1 flex items-start md:justify-end">
            <button
              onClick={scrollToTop}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/80 transition-colors hover:bg-white/5 focus:outline-none"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>

        </div>

        {/* Bottom copyright margin */}
        <div className="mt-12 border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[11px] font-light text-white/30 text-center sm:text-left">
            © 2026 Healthy Weg. Alle Rechte vorbehalten. 30-Tage Gut Reset ist eine Marke von Healthy Weg.
          </p>
          <div className="flex items-center gap-4 text-white/20 text-[10px] font-sans">
            <span className="flex items-center gap-1">
              <Mail className="h-3 w-3" /> support@healthyweg.de
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" /> SSL-verschlüsselt
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
