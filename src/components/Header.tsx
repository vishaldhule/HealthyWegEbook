import React, { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNav = (tab: string) => {
    setActiveTab(tab);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-black/60 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-12">
        {/* Brand Logo */}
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

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex">
          <button
            onClick={() => handleNav("home")}
            className={`font-sans text-sm tracking-wide transition-colors duration-200 hover:text-gold-300 ${
              activeTab === "home" ? "text-gold-300 font-medium" : "text-white/70"
            }`}
          >
            Startseite
          </button>
          <button
            onClick={() => handleNav("about")}
            className={`font-sans text-sm tracking-wide transition-colors duration-200 hover:text-gold-300 ${
              activeTab === "about" ? "text-gold-300 font-medium" : "text-white/70"
            }`}
          >
            Über uns
          </button>
          <button
            onClick={() => handleNav("contact")}
            className={`font-sans text-sm tracking-wide transition-colors duration-200 hover:text-gold-300 ${
              activeTab === "contact" ? "text-gold-300 font-medium" : "text-white/70"
            }`}
          >
            Kontakt
          </button>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center md:flex">
          <a
            href="https://kerwinjames.gumroad.com/l/30TageGutReset"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-gold-400/30 bg-gold-500/10 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold-300 transition-all duration-300 hover:border-gold-300 hover:bg-gold-500/20"
          >
            <span>Jetzt sichern</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/80 transition-colors hover:bg-white/5 md:hidden focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-b border-white/5 bg-black/95 md:hidden"
          >
            <div className="flex flex-col gap-5 px-8 py-8">
              <button
                onClick={() => handleNav("home")}
                className={`text-left font-serif text-lg tracking-wide ${
                  activeTab === "home" ? "text-gold-300" : "text-white/80"
                }`}
              >
                Startseite
              </button>
              <button
                onClick={() => handleNav("about")}
                className={`text-left font-serif text-lg tracking-wide ${
                  activeTab === "about" ? "text-gold-300" : "text-white/80"
                }`}
              >
                Über uns
              </button>
              <button
                onClick={() => handleNav("contact")}
                className={`text-left font-serif text-lg tracking-wide ${
                  activeTab === "contact" ? "text-gold-300" : "text-white/80"
                }`}
              >
                Kontakt
              </button>

              <div className="mt-4 border-t border-white/10 pt-6">
                <a
                  href="https://kerwinjames.gumroad.com/l/30TageGutReset"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-400 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-gold-300"
                >
                  <span>Jetzt sichern (9€)</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
