import React from "react";
import { STEPS } from "../data";
import { MoveRight, Zap, Target, TrendingUp, Sparkles, Award, Heart, HelpCircle } from "lucide-react";

export default function Benefits() {
  const OUTCOMES = [
    {
      title: "Elevated Trust & Instant Authority",
      before: "Sharing an unverified link or Instagram bio, looking like a seasonal side-hustle. Prospects exit because they suspect scams.",
      after: "A clean, swift `.com.ng` web footprint with SSL locks. Corporate vendors and high-ticket clients recognize you as an established leader.",
      icon: <Award className="h-6 w-6 text-yellow-400 shrink-0" />
    },
    {
      title: "Automatic Lead Capturing 24/7",
      before: "Manually typing product prices, answering identical questions in DMs, and losing users who inquire late at night.",
      after: "High-speed custom booking and contact portals capture prospect details immediately, feeding lead lines directly to your sales staff.",
      icon: <Target className="h-6 w-6 text-yellow-400 shrink-0" />
    },
    {
      title: "Absolute Admin Tranquility",
      before: "Wasting hours in confusing server dashboards, configuring DNS records, and dealing with slow, crashed template themes.",
      after: "We orchestrate 100% of the tech stack: domain linkage, annual hosting, email profiles, security seals. You focus purely on closing inquiries.",
      icon: <Heart className="h-6 w-6 text-yellow-400 shrink-0" />
    }
  ];

  return (
    <section className="bg-neutral-950 py-16 lg:py-24 text-left" id="benefits-roadmap">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* OUTCOMES / COMPARISON */}
        <div className="space-y-12 mb-20">
          
          {/* Header */}
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-yellow-400">
              OUTCOMES OVER FEATURES
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-white md:text-4xl uppercase">
              The Before & After <span className="text-yellow-400">Business Transformation</span>
            </h2>
            <p className="text-neutral-400 text-sm">
              We don't just write source code. We construct a dynamic digital asset engineered to elevate conversion metrics, remove friction, and buy back your personal time.
            </p>
          </div>

          {/* Transformation Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {OUTCOMES.map((oc, index) => (
              <div 
                key={index}
                className="border border-neutral-900 bg-neutral-950/40 p-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    {oc.icon}
                    <h3 className="font-heading text-base font-bold text-white uppercase">{oc.title}</h3>
                  </div>

                  {/* Contrast Panel */}
                  <div className="space-y-3 pt-2 text-xs">
                    <div className="bg-red-500/[0.03] border-l-2 border-red-500/35 p-3">
                      <span className="block font-mono text-[9px] text-red-400 uppercase font-bold mb-1">PROSPECT BEFORE:</span>
                      <p className="text-neutral-400 font-sans leading-relaxed">{oc.before}</p>
                    </div>

                    <div className="bg-green-500/[0.03] border-l-2 border-green-500/35 p-3">
                      <span className="block font-mono text-[9px] text-green-400 uppercase font-bold mb-1">OUTCOME AFTER:</span>
                      <p className="text-neutral-300 font-sans leading-relaxed">{oc.after}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* 5-DAY ROADMAP ACTION LINE */}
        <div className="border-t border-neutral-900 pt-16">
          
          {/* Header */}
          <div className="max-w-3xl space-y-4 mb-16">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-yellow-400">
              TRANSPARENT EXECUTION
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-white md:text-4xl uppercase">
              How We Take You From Invisible <span className="text-yellow-400">To High-Converting In 5 Days</span>
            </h2>
            <p className="text-neutral-400 text-sm">
              No long, dragging timelines. We have streamlined the web setup process down to a strict 5-day cycle. See what we deliver each business morning.
            </p>
          </div>

          {/* List/Timeline Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {STEPS.map((step, idx) => (
              <div 
                key={idx}
                className="border border-neutral-900 bg-neutral-950 p-6 flex flex-col justify-between relative"
              >
                {/* Day stamp corner indicator */}
                <div className="absolute top-4 right-4 font-mono text-2xl font-black text-neutral-800">
                  0{step.day}
                </div>

                <div className="space-y-4">
                  <span className="inline-block bg-yellow-400 text-black px-2 py-0.5 font-mono text-[10px] font-bold uppercase rounded-sm">
                    DAY {step.day}
                  </span>
                  
                  <h4 className="font-heading text-sm font-bold text-white uppercase tracking-tight">
                    {step.title}
                  </h4>
                  
                  <p className="text-neutral-400 text-xs leading-relaxed font-sans">
                    {step.description}
                  </p>
                </div>

                {/* Specific outcome of day */}
                <div className="mt-6 pt-4 border-t border-neutral-900 text-[10px] font-mono font-semibold uppercase text-yellow-400 bg-neutral-900/10 px-0.5">
                  ► Milestone: {step.deliverable}
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
