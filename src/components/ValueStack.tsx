import React from "react";
import { BONUSES } from "../data";
import { Zap, ShieldCheck, Gift, CheckCircle2, BadgePercent, Lock, Smartphone, Search, MapPin, Sparkles } from "lucide-react";

interface ValueStackProps {
  onClaimClick: () => void;
}

export default function ValueStack({ onClaimClick }: ValueStackProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Lock":
        return <Lock className="h-6 w-6 text-yellow-400 shrink-0" />;
      case "Smartphone":
        return <Smartphone className="h-6 w-6 text-yellow-400 shrink-0" />;
      case "Search":
        return <Search className="h-6 w-6 text-yellow-400 shrink-0" />;
      case "MapPin":
        return <MapPin className="h-6 w-6 text-yellow-400 shrink-0" />;
      default:
        return <Gift className="h-6 w-6 text-yellow-400 shrink-0" />;
    }
  };

  return (
    <section className="bg-neutral-900/20 py-16 lg:py-24 border-y border-neutral-900 text-left" id="value-stack">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-yellow-400">
            THE IRRESISTIBLE BUNDLE
          </span>
          <h2 className="font-heading text-3xl font-black text-white md:text-4xl uppercase">
            Stacked To Give You An <span className="text-yellow-400">Unfair Business Advantage</span>
          </h2>
          <p className="text-neutral-400 text-sm">
            Everything you need to launch, secure, and rank your company online is packed under one single, zero-friction program. Compare standard value vs your promotion rate.
          </p>
        </div>

        {/* Value Stack Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-center">
          
          {/* Detailed Bonuses Stack list (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-heading text-xl font-bold text-white uppercase tracking-tight flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-yellow-400" />
              Four (4) Incredible Free Bonuses Attached:
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {BONUSES.map((bonus, idx) => (
                <div 
                  key={idx}
                  className="border border-neutral-950 bg-neutral-950 p-5 rounded-sm relative hover:border-yellow-400/10 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      {getIcon(bonus.icon)}
                      <span className="bg-yellow-400/10 text-yellow-400 border border-yellow-400/20 px-2 py-0.5 font-mono text-[10px] uppercase font-bold">
                        VALUE: {bonus.value}
                      </span>
                    </div>
                    
                    <h4 className="font-heading text-sm font-bold text-white uppercase">
                      {bonus.title}
                    </h4>
                    
                    <p className="text-neutral-400 text-xs leading-relaxed font-sans">
                      {bonus.description}
                    </p>
                  </div>

                  <span className="block font-mono text-[9px] text-green-400 uppercase font-semibold mt-4">
                    ✓ BUNDLED INCLUDED FOR FREE
                  </span>
                </div>
              ))}
            </div>

            {/* Core Offer Breakdown */}
            <div className="border border-neutral-800 bg-neutral-950 p-5 space-y-3">
              <span className="font-mono text-[10px] text-neutral-500 uppercase font-bold block">WHAT COMES IN THE CORE PACK?</span>
              <div className="space-y-2 text-xs text-neutral-300">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400 font-bold">✔</span>
                  <span>Custom responsive corporate layout tailored to your sector (3 to 5 pages)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400 font-bold">✔</span>
                  <span>1 Year of enterprise-level high-speed web hosting setup</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400 font-bold">✔</span>
                  <span>Free domain registration (.com.ng) to give index rank authority</span>
                </div>
              </div>
            </div>

          </div>

          {/* Pricing Card (5 cols) */}
          <div className="lg:col-span-5 relative" id="pricing-card-wrapper">
            
            {/* Visual glow frame */}
            <div className="absolute inset-0 bg-yellow-400/5 rounded-2xl blur-2xl" />

            <div className="relative border border-yellow-400/25 bg-neutral-950 p-6 md:p-8 text-center space-y-6 shadow-2xl">
              
              {/* Card Ribbon */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 px-4 py-1 text-[10px] font-mono font-black text-black uppercase tracking-wider">
                SME PROMO SAVINGS
              </div>

              <div>
                <span className="block font-mono text-xs text-neutral-500 uppercase font-bold tracking-wider">
                  COMPLETE VISIBILITY BUNDLE
                </span>
                
                {/* Visual Retail Cross-out */}
                <span className="block text-sm text-neutral-400 line-through mt-2 font-mono">
                  Standard Agency Value: ₦285,000
                </span>

                {/* Promotional Total Price */}
                <div className="mt-2 inline-flex items-baseline gap-1">
                  <span className="font-heading text-5xl font-black text-white">₦50,000</span>
                  <span className="font-mono text-xs text-neutral-500 uppercase font-bold">TOTAL</span>
                </div>

                <span className="block text-xs text-green-400 font-mono font-semibold uppercase mt-1">
                  ✓ SAVES ₦235,000 INSTANTLY
                </span>
              </div>

              {/* Installment breakdown card */}
              <div className="border-t border-b border-neutral-900 py-4 space-y-3 text-left">
                
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-yellow-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-white uppercase font-mono">PAY UPFRONT TODAY: ₦10,000</span>
                    <p className="text-[11px] text-neutral-400 leading-tight">Secures raw domain, hooks server configurations, and schedules copy briefs.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-yellow-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-white uppercase font-mono">PAY UPON DELIVERY: ₦40,000</span>
                    <p className="text-[11px] text-neutral-400 leading-tight">Only pay the remaining balance after validating staging testing in Day 5.</p>
                  </div>
                </div>

              </div>

              {/* Final Urgency Actions inside pricing card */}
              <div className="space-y-4">
                <button
                  onClick={onClaimClick}
                  className="w-full bg-yellow-400 hover:bg-yellow-300 text-black py-4 font-mono text-xs font-semibold uppercase tracking-wider transition-all hover:scale-[1.01] cursor-pointer"
                  id="checkout-trigger-btn"
                >
                  CLAIM OFFER NOW
                </button>

                <p className="text-[10px] text-neutral-500 font-mono uppercase">
                  ⚡ SECURE TRANSACTION • 5-DAY TIMER ACTIVE
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
