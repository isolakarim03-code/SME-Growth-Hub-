import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TargetAudience from "./components/TargetAudience";
import ProblemSolution from "./components/ProblemSolution";
import ValueStack from "./components/ValueStack";
import Benefits from "./components/Benefits";
import SocialProof from "./components/SocialProof";
import RiskReversal from "./components/RiskReversal";
import ScarcityUrgency from "./components/ScarcityUrgency";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import { Sparkles, Phone, ShieldCheck, Zap } from "lucide-react";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [remainingSlots, setRemainingSlots] = useState(7);

  // Slowly simulate a live reduction in available slots for intense ethical urgency!
  useEffect(() => {
    const timer = setTimeout(() => {
      if (remainingSlots > 3) {
        setRemainingSlots((prev) => prev - 1);
      }
    }, 45000); // Reduce by 1 every 45s
    return () => clearTimeout(timer);
  }, [remainingSlots]);

  const handleClaimOffer = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-neutral-950 font-sans tracking-tight text-neutral-200 antialiased overflow-x-hidden selection:bg-yellow-400 selection:text-black" id="app-root">
      
      {/* Dynamic top ticker indicating verified status */}
      <div className="bg-gradient-to-r from-neutral-950 via-yellow-400/10 to-neutral-950 border-b border-yellow-400/10 text-center py-2 px-4 flex justify-center items-center gap-2 text-[10px] sm:text-xs font-mono tracking-widest uppercase">
        <Sparkles className="h-4 w-4 text-yellow-500 animate-spin shrink-0" />
        <span className="text-neutral-400">
          MAY COHORT PROGRAM ACTIVE • GUARANTEED LIVE BY <strong className="text-yellow-400">WORKING DAY 5</strong> OR YOU PAY ₦0
        </span>
      </div>

      {/* Header Navigation */}
      <Header 
        onClaimClick={handleClaimOffer} 
        remainingSlots={remainingSlots} 
      />

      {/* Hero Section */}
      <Hero 
        onClaimClick={handleClaimOffer} 
        remainingSlots={remainingSlots} 
      />

      {/* Target Audience Segmentations */}
      <TargetAudience />

      {/* Problem to Solution comparisons */}
      <ProblemSolution />

      {/* Irresistible Value Stack & Bonus Package */}
      <ValueStack onClaimClick={handleClaimOffer} />

      {/* Outcomes & Day-by-day Delivery Timeline */}
      <Benefits />

      {/* Social Proof & Trust Evidence */}
      <SocialProof />

      {/* Zero Risk Guarantee Agreements */}
      <RiskReversal onClaimClick={handleClaimOffer} />

      {/* Allocation constraints countdown */}
      <ScarcityUrgency 
        onClaimClick={handleClaimOffer} 
        remainingSlots={remainingSlots} 
      />

      {/* FAQs list accordion */}
      <FAQ />

      {/* Footer & Final Transmute Call */}
      <Footer onClaimClick={handleClaimOffer} />

      {/* Interstitial Checkout booking portal */}
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={handleModalClose} 
        remainingSlots={remainingSlots}
      />

      {/* Floating high-converting micro widget (only visible in desktop) */}
      <div className="hidden lg:flex fixed bottom-6 left-6 z-30 items-center gap-3 bg-neutral-900/60 backdrop-blur-md border border-yellow-400/20 px-4 py-2.5 rounded-sm shadow-2xl">
        <span className="inline-flex h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse shrink-0" />
        <div className="text-left">
          <span className="block font-mono text-[9px] text-neutral-500 uppercase font-semibold leading-none">Online Tech Ops</span>
          <span className="block font-sans text-xs font-bold text-white mt-0.5">SME Growth Hub Team Live</span>
        </div>
      </div>

    </div>
  );
}
