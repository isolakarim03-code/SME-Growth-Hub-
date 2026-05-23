import React, { useState, useEffect } from "react";
import { Timer, AlertTriangle, Zap, CheckCircle2, Flame } from "lucide-react";

interface ScarcityUrgencyProps {
  onClaimClick: () => void;
  remainingSlots: number;
}

export default function ScarcityUrgency({ onClaimClick, remainingSlots }: ScarcityUrgencyProps) {
  const [seconds, setSeconds] = useState(1792);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 1792));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTimer = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Convert remaining slots to percentage allocation
  const reservedSlotsCount = 25 - remainingSlots;
  const allocationPercent = (reservedSlotsCount / 25) * 100;

  return (
    <section className="bg-neutral-900/20 py-16 border-y border-neutral-900 text-left" id="scarcity-urgency">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="border border-red-500/20 bg-red-950/5 p-6 md:p-10 relative overflow-hidden">
          
          {/* Flame aura effect */}
          <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-red-500/[0.03] blur-2xl" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Urgency messaging (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              
              <div className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 border border-red-500/20 px-3 py-1 font-mono text-[10px] font-bold text-red-500 uppercase">
                <Flame className="h-4 w-4 animate-bounce" />
                <span>LIMIT ALLOCATION pool active</span>
              </div>

              <h2 className="font-heading text-3xl font-black text-white uppercase tracking-tight">
                This Promo Pricing Is Capped To <span className="text-yellow-400">Only 25 Businesses</span>
              </h2>
              
              <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
                Because we hand-code layout sitemaps and configure custom local SEO schema setups, we cannot over-allocate our developers. Once we hit 25 SME partnerships, this platform will shut down and return to our baseline rate of ₦150,000.
              </p>

              {/* Progress Bar of Allocations */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-neutral-400 uppercase">PROMO SLOTS SECURED (76% CLAIMED)</span>
                  <span className="text-red-500 font-bold">{reservedSlotsCount} / 25 ALLOCATIONS SECURED</span>
                </div>
                
                <div className="h-2 w-full bg-neutral-900 overflow-hidden border border-neutral-800">
                  <div 
                    className="h-full bg-gradient-to-r from-red-500 via-yellow-400 to-yellow-500 transition-all duration-500"
                    style={{ width: `${allocationPercent}%` }}
                  />
                </div>
                
                <span className="block text-[11px] text-neutral-500 font-mono">
                  ▲ Lock your spot today with ₦10,000 to hold domain & hosting credentials.
                </span>
              </div>

            </div>

            {/* Micro Countdown Box (5 cols) */}
            <div className="lg:col-span-5 bg-neutral-950 p-6 border border-neutral-900 space-y-5 text-center">
              
              <div>
                <span className="block font-mono text-[10px] text-neutral-500 uppercase font-extrabold pb-1">
                  PROPOSAL RESERVATION TIMER
                </span>
                <span className="font-mono text-3xl md:text-4xl font-black text-red-500 tracking-wider">
                  {formatTimer(seconds)}
                </span>
              </div>

              <div className="space-y-2">
                <button
                  onClick={onClaimClick}
                  className="w-full bg-yellow-400 hover:bg-yellow-300 text-black py-3.5 font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2"
                  id="scarcity-cta-btn"
                >
                  CLAIM OFFER NOW
                  <Zap className="h-4 w-4 fill-black text-black" />
                </button>
                <span className="block text-[10px] text-neutral-500 font-mono uppercase">
                  ⚡ SECURE SLOT INSTANTLY BEFORE ALLOCATIONS REVERT
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
