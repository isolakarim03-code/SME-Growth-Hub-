import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Zap, ShieldCheck, Star, Users, ArrowRight, MousePointerClick, CheckCircle2, Globe, Sparkles } from "lucide-react";

interface HeroProps {
  onClaimClick: () => void;
  remainingSlots: number;
}

export default function Hero({ onClaimClick, remainingSlots }: HeroProps) {
  const [seconds, setSeconds] = useState(1792); // Dynamic Countdown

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

  return (
    <section className="relative overflow-hidden bg-neutral-950 pt-16 pb-20 lg:pt-24 lg:pb-32" id="hero-section">
      {/* Background radial effects */}
      <div className="absolute top-1/4 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-yellow-400/5 blur-3xl" />
      <div className="absolute top-0 right-0 -z-10 h-[300px] w-[300px] bg-yellow-400/5 blur-2xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Headline and Copy content (7 cols) */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
            
            {/* Live Program Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-yellow-400/[0.08] px-3.5 py-1.5 border border-yellow-400/20">
              <Sparkles className="h-4 w-4 text-yellow-400" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-yellow-400">
                PROMOTIONAL SME GROWTH PROGRAM
              </span>
            </div>

            {/* Core Transformational Headline */}
            <h1 className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl xl:text-6xl uppercase">
              We Code Your High-Converting <span className="bg-gradient-to-r from-yellow-400 via-amber-300 to-white bg-clip-text text-transparent">SME Web Suite</span> In 5 Days — Or It’s Free!
            </h1>

            {/* Persuasive subhead */}
            <p className="max-w-xl text-lg text-neutral-400 font-sans leading-relaxed">
              Capture digital leads, skyrocket business trust, and beat industry competitors. Get a bespoke 3-5 page layout, 1-year supercharge hosting, secure custom `.com.ng` domain, and verified Google Business Maps integration.
            </p>

            {/* Split Price / Risk Reversal Callout */}
            <div className="border-l-4 border-yellow-400 bg-neutral-900/60 p-4 max-w-2xl">
              <span className="font-mono text-[10px] uppercase font-bold text-yellow-400">IRRESISTIBLE RISK-REVERSAL COVENANT</span>
              <p className="text-sm text-neutral-300 mt-1 leading-snug">
                Pay only <strong className="text-white">₦10,000 Upfront Commitment</strong> today to anchor domain & hosting servers. Pay the remaining <strong className="text-white">₦40,000 balance ONLY when your website is live</strong> and you are 100% happy.
              </p>
            </div>

            {/* CTA action cluster */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                onClick={onClaimClick}
                className="group flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black px-8 py-4 font-mono text-xs font-bold uppercase tracking-widest transition-all shadow-[0_4px_20px_rgba(250,204,21,0.2)] hover:shadow-[0_4px_30px_rgba(250,204,21,0.35)] cursor-pointer"
                id="hero-cta-main"
              >
                CLAIM OFFER NOW (₦10k Upfront)
                <Zap className="h-4 w-4 fill-black text-black group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <ShieldCheck className="h-5 w-5 text-yellow-400 shrink-0" />
                <span className="font-mono text-xs text-neutral-300 uppercase">
                  5-Day Delivery or 100% Refund
                </span>
              </div>
            </div>

            {/* Fast Social Proof Metrics */}
            <div className="pt-4 border-t border-neutral-900 flex flex-col sm:flex-row sm:items-center gap-6">
              
              {/* Star group */}
              <div className="flex items-center gap-1.5" id="social-stars">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="font-mono font-bold text-sm text-white">4.9/5 Rating</span>
              </div>

              {/* Counts */}
              <div className="flex items-center gap-2 text-neutral-400 text-xs font-sans">
                <Users className="h-4.5 w-4.5 text-neutral-500" />
                <span>Trusted by over <strong className="text-white font-semibold">130+ Growing SMEs</strong> across Nigeria.</span>
              </div>

            </div>

          </div>

          {/* Interactive Device/SEO/Growth mockup (5 cols) */}
          <div className="lg:col-span-5 relative" id="hero-mockup-wrapper">
            
            {/* Visual glow backdrop */}
            <div className="absolute inset-0 bg-yellow-400/10 rounded-xl blur-2xl" />

            <div className="relative border border-neutral-800 bg-neutral-950 p-4 sm:p-6 shadow-2xl rounded-sm">
              
              {/* Fake web header bar */}
              <div className="mb-4 flex items-center justify-between border-b border-neutral-950 pb-3 font-mono text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
                </div>
                <div className="bg-neutral-900 px-3 py-1 rounded-sm text-neutral-400 tracking-tight shrink-0">
                  🔒 smsgrowthhub.com/live-staging
                </div>
                <span className="text-yellow-400 font-bold tracking-widest text-[9px]">LIVE STAGING</span>
              </div>

              {/* Dashboard / Analytics UI */}
              <div className="space-y-4">
                
                {/* Visual item 1: Client web banner */}
                <div className="border border-neutral-900 bg-neutral-900/40 p-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-yellow-400/10 flex items-center justify-center font-mono text-yellow-400 font-bold text-xs">
                      NG
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] text-neutral-500 uppercase font-semibold">Client Project Status</span>
                      <span className="block font-sans text-xs font-bold text-white">swiftcourier.com.ng</span>
                    </div>
                  </div>
                  <span className="bg-green-400/10 border border-green-500/20 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold text-green-400">
                    Day 5 Live
                  </span>
                </div>

                {/* Google search performance visualizer */}
                <div className="border border-neutral-900 bg-[#070707] p-4 space-y-3">
                  <span className="block font-mono text-[10px] text-neutral-400 uppercase tracking-wider font-bold">Google Core Rank Optimizer</span>
                  
                  <div className="space-y-2 text-xs">
                    <div className="bg-neutral-950 px-3 py-2 border border-neutral-900 flex justify-between items-center">
                      <span className="text-neutral-300">"Courier Service Lagos Mainland"</span>
                      <span className="text-yellow-400 font-mono font-bold">POS #1</span>
                    </div>
                    <div className="bg-neutral-950 px-3 py-2 border border-neutral-900 flex justify-between items-center">
                      <span className="text-neutral-300">"Affordable delivery services Ikeja"</span>
                      <span className="text-yellow-400 font-mono font-bold">POS #1</span>
                    </div>
                  </div>

                  {/* Trust badge */}
                  <div className="pt-2 flex items-center justify-between text-[11px] text-neutral-500 font-mono">
                    <span>99.9% Cloud Server Uptime</span>
                    <span className="text-green-400 text-xs font-bold font-sans">⚡ 0.8s load-speed</span>
                  </div>
                </div>

                {/* Growth metrics bar items */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-neutral-900/20 p-3 border border-neutral-900 text-left">
                    <span className="block font-mono text-[10px] text-neutral-500 uppercase font-semibold">Weekly Direct Leads</span>
                    <span className="block font-heading text-2xl font-black text-yellow-400">+148%</span>
                  </div>
                  <div className="bg-neutral-900/20 p-3 border border-neutral-900 text-left">
                    <span className="block font-mono text-[10px] text-neutral-500 uppercase font-semibold">Bounce Rate Reduced</span>
                    <span className="block font-heading text-2xl font-black text-white">-38.2%</span>
                  </div>
                </div>

                {/* Scarcity Countdown Widget inside mockup */}
                <div className="bg-gradient-to-r from-red-950/40 via-neutral-950 to-neutral-950 border border-red-500/20 p-3 flex justify-between items-center">
                  <div>
                    <span className="block font-mono text-[10px] text-red-400 font-bold uppercase tracking-wider">Fast-action Deadline</span>
                    <span className="block text-xs text-neutral-400">Only {remainingSlots} slots remaining for May promo.</span>
                  </div>
                  <div className="font-mono text-xs text-red-400 bg-red-950/50 px-2.5 py-1.5 border border-red-500/30 rounded-sm font-semibold">
                    {formatTimer(seconds)}
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
