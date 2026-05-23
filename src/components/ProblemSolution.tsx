import React from "react";
import { PAIN_POINTS } from "../data";
import { AlertCircle, HelpCircle, ArrowRight, CheckCircle2, Ban, Lightbulb } from "lucide-react";

export default function ProblemSolution() {
  return (
    <section className="bg-neutral-950 py-16 lg:py-24 text-left" id="problem-solution">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-red-500 bg-red-500/10 px-3 py-1 border border-red-500/20 rounded-full">
            THE UNCOMFORTABLE TRUTH
          </span>
          <h2 className="font-heading text-3xl font-black text-white md:text-4xl uppercase tracking-tight">
            Why Traditional Web Agencies <br className="hidden sm:block" />
            Are <span className="text-yellow-400">Failing Smart Businesses</span>
          </h2>
          <p className="text-neutral-400 text-sm">
            Old-school agencies drag their feet, demand crazy upfront setup costs, and leave you to figure out hosting, SSL security, and SEO ranking directories on your own.
          </p>
        </div>

        {/* 3-Row Pain to Promise Flow */}
        <div className="space-y-12">
          {PAIN_POINTS.map((item, idx) => (
            <div 
              key={idx}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch border border-neutral-900 bg-neutral-950/40 p-1 sm:p-2"
            >
              
              {/* Pain & Consequence (Cols 1-6) */}
              <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-neutral-900 p-6 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-2.5 text-red-500 mb-3 font-mono text-xs uppercase tracking-wider">
                    <Ban className="h-5 w-5" />
                    <span>THE BLOCKADE</span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white uppercase">
                    {item.problem}
                  </h3>
                  <p className="mt-2 text-neutral-400 text-xs sm:text-sm leading-relaxed font-sans">
                    {item.consequence}
                  </p>
                </div>
                
                <div className="bg-red-500/5 border border-red-500/10 p-3 flex items-center gap-2 text-[11px] font-mono text-neutral-400">
                  <span className="text-red-500 font-bold shrink-0">CRUCIAL LOSS:</span>
                  <span>Limits conversion metrics and burns local customer interest.</span>
                </div>
              </div>

              {/* Solution Pathway (Cols 7-12) */}
              <div className="lg:col-span-6 p-6 flex flex-col justify-between space-y-4 bg-yellow-400/[0.01]">
                <div>
                  <div className="flex items-center gap-2.5 text-yellow-400 mb-3 font-mono text-xs uppercase tracking-wider">
                    <Lightbulb className="h-5 w-5" />
                    <span>THE GROWTH HUB SHIFT</span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white uppercase">
                    Our Visibility Resolution
                  </h3>
                  <p className="mt-2 text-neutral-400 text-xs sm:text-sm leading-relaxed font-sans">
                    {item.solution}
                  </p>
                </div>

                <div className="bg-yellow-400/5 border border-yellow-400/10 p-3 flex items-center gap-2 text-[11px] font-mono text-yellow-400">
                  <span className="font-bold shrink-0">5-DAY OUTCOME:</span>
                  <span>Instant credibility on search engines with zero admin efforts.</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Beautiful Comparison Card Block */}
        <div className="mt-16 bg-neutral-900/40 border border-neutral-800 p-6 md:p-8">
          <h3 className="font-heading text-xl font-bold text-center text-white mb-6 uppercase">
            Let's Contrast Your Options:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Old Agency */}
            <div className="border border-neutral-900 p-5 rounded-sm bg-neutral-950">
              <span className="font-mono text-[10px] text-red-500 uppercase font-bold block mb-2">The Legacy Slow Route</span>
              <ul className="space-y-2.5 text-xs text-neutral-400">
                <li className="flex items-center gap-2"><span className="text-red-500 font-bold">❌</span> ₦150k - ₦300k pricing tags</li>
                <li className="flex items-center gap-2"><span className="text-red-500 font-bold">❌</span> 30 to 60 days delayed builds</li>
                <li className="flex items-center gap-2"><span className="text-red-500 font-bold">❌</span> You source hosting, SSL, and domain</li>
                <li className="flex items-center gap-2"><span className="text-red-500 font-bold">❌</span> Zero Google profile support or SEO setup</li>
              </ul>
            </div>

            {/* Growth Hub */}
            <div className="border border-yellow-400/20 p-5 rounded-sm bg-yellow-400/[0.02]">
              <span className="font-mono text-[10px] text-yellow-400 uppercase font-bold block mb-2">SME Growth Hub Solution</span>
              <ul className="space-y-2.5 text-xs text-neutral-200">
                <li className="flex items-center gap-2"><span className="text-yellow-400 font-bold">✔</span> Pay only ₦10,000 upfront commitment</li>
                <li className="flex items-center gap-2"><span className="text-yellow-400 font-bold">✔</span> Guaranteed delivery in 5 working days</li>
                <li className="flex items-center gap-2"><span className="text-yellow-400 font-bold">✔</span> Hosting, .com.ng & Security integrated free</li>
                <li className="flex items-center gap-2"><span className="text-yellow-400 font-bold">✔</span> Full Google maps registry setup included</li>
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
