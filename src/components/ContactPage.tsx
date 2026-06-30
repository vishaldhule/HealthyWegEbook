import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, MessageSquare, Send, CheckCircle, Shield } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.name.trim()) {
      setError("Bitte gib deinen Namen ein.");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setError("Bitte gib eine gültige E-Mail-Adresse ein.");
      return;
    }
    if (!formData.message.trim()) {
      setError("Bitte gib eine Nachricht ein.");
      return;
    }

    setIsSubmitting(true);
    // Simulate premium fast api submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", message: "" });
    }, 1000);
  };

  return (
    <div className="bg-[#080808] py-16 md:py-24">
      <div className="mx-auto max-w-xl px-6">
        
        {/* Header */}
        <div className="text-center">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400">Schreibe Uns</span>
          <h1 className="mt-4 font-serif text-4xl font-normal leading-tight text-white sm:text-5xl">
            Kontaktieren <span className="italic text-gold-300">Sie uns</span>
          </h1>
          <p className="mt-4 font-sans text-sm font-light text-white/50 max-w-md mx-auto">
            Haben Sie Fragen zum Ebook oder Ihrer Bestellung? Unser deutsches Support-Team hilft Ihnen gerne persönlich weiter.
          </p>
        </div>

        {/* Card Box */}
        <div className="mt-12 rounded-3xl border border-white/5 bg-[#151515] p-8 shadow-xl relative overflow-hidden">
          
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="contact-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Form feedback error */}
                {error && (
                  <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-xs text-red-300">
                    {error}
                  </div>
                )}

                {/* Name */}
                <div>
                  <label htmlFor="name" className="block font-mono text-[11px] uppercase tracking-widest text-white/50 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Dein Name"
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3.5 text-sm text-white placeholder-white/20 outline-none transition-all duration-300 focus:border-gold-400/40 focus:ring-1 focus:ring-gold-400/40"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block font-mono text-[11px] uppercase tracking-widest text-white/50 mb-2">
                    E-Mail-Adresse
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="beispiel@domain.de"
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3.5 text-sm text-white placeholder-white/20 outline-none transition-all duration-300 focus:border-gold-400/40 focus:ring-1 focus:ring-gold-400/40"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block font-mono text-[11px] uppercase tracking-widest text-white/50 mb-2">
                    Deine Nachricht
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Wie können wir dir helfen?"
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3.5 text-sm text-white placeholder-white/20 outline-none transition-all duration-300 focus:border-gold-400/40 focus:ring-1 focus:ring-gold-400/40 resize-none"
                  />
                </div>

                {/* Button Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gold-400 py-4 text-center text-xs font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-gold-300 hover:scale-[1.01] disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
                  ) : (
                    <>
                      <span>Nachricht senden</span>
                      <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </button>

                {/* Privacy compliance badge */}
                <div className="flex items-center gap-2 text-white/30 text-[10px] justify-center mt-4">
                  <Shield className="h-3.5 w-3.5 text-sage-400" />
                  <span>Deine Daten werden verschlüsselt übertragen.</span>
                </div>

              </motion.form>
            ) : (
              <motion.div
                key="success-message"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage-500/10 text-sage-300 border border-sage-500/20 mb-6">
                  <CheckCircle className="h-7 w-7" />
                </div>
                <h3 className="font-serif text-2xl font-medium text-white">Vielen Dank!</h3>
                <p className="mt-3 font-sans text-sm font-light text-white/60 leading-relaxed max-w-sm mx-auto">
                  Deine Nachricht wurde erfolgreich gesendet. Unser deutsches Support-Team wird sich innerhalb von 24 Stunden per E-Mail bei dir melden.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 rounded-full border border-white/10 bg-white/5 px-6 py-2 text-xs font-mono tracking-widest text-white/80 transition-all hover:bg-white/10"
                >
                  Neue Nachricht schreiben
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </div>
  );
}
