import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ProblemSection from "./components/ProblemSection";
import SolutionSection from "./components/SolutionSection";
import InsideSection from "./components/InsideSection";
import ComparisonSection from "./components/ComparisonSection";
import ProcessSection from "./components/ProcessSection";
import RecipeSection from "./components/RecipeSection";
import WhyHealthyWeg from "./components/WhyHealthyWeg";
import FinalCTA from "./components/FinalCTA";

import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import LegalPage from "./components/LegalPage";
import Footer from "./components/Footer";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");

  const renderContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <motion.div
            key="about-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <AboutPage />
          </motion.div>
        );
      case "contact":
        return (
          <motion.div
            key="contact-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <ContactPage />
          </motion.div>
        );
      case "impressum":
        return (
          <motion.div
            key="impressum-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <LegalPage type="impressum" onBack={() => setActiveTab("home")} />
          </motion.div>
        );
      case "datenschutz":
        return (
          <motion.div
            key="datenschutz-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <LegalPage type="datenschutz" onBack={() => setActiveTab("home")} />
          </motion.div>
        );
      case "home":
      default:
        return (
          <motion.div
            key="home-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <HeroSection />
            <ProblemSection />
            <SolutionSection />
            <InsideSection />
            <ComparisonSection />
            <ProcessSection />
            <RecipeSection />
            <WhyHealthyWeg />
            <FinalCTA />
          </motion.div>
        );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#080808]">
      {/* Premium Top Bar Navigation */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area with fluid cross-fade routing */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>

      {/* Premium Footer with Legal and Nav Links */}
      <Footer activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
