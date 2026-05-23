import React from "react";
import { ShieldCheck, CalendarRange, Scale, Award, HeartHandshake, FileText, Lock } from "lucide-react";

interface RiskReversalProps {
  onClaimClick: () => void;
}

export default function RiskReversal({ onClaimClick }: RiskReversalProps) {
  const PROMISES = [
    {
      title: "No Live Sitemap, No Balance Paid",
      desc: "Our financial core model is simple. Pay ₦10,000 now to activate hosting configurations. The outer balance of ₦40,000 is held safely by you. You only pay when you see, test, and sign-off on your finished website.",
      icon: <Lock className="h-5 w-5 text-yellow-400" />
    },
    {
      title: "The 5-Day Delivery Deadline or We Pay",
      desc: "If we fail to send you the staging feedback link of your bespoke 3-5 pages layout in 5 standard working days, we refund your ₦10,000 upfront commitment and push the final finished hub live completely free of charge.",
      icon: <CalendarRange className="h-5 w-5 text-yellow-400" />
    },
    {
      title: "Absolute Business Ownership Rights",
      desc: "Once launched, you own 100% of your domain and assets. We register details with your email credentials, and you can export or transfer files to other servers immediately. No contractual lock-in traps.",
      icon: <Scale className="h-5 w-5 text-yellow-400" />
    }
  ];

  return (
    <section className="bg-neutral-950 py-16 lg:py-24 text-left relative overflow-hidden" id="risk-reversal">
      
      {/* Visual lighting background */}
      <div className="absolute top-1/2 left-0 -z-10 h-96 w-96 rounded-full bg-yellow-400/[0.03] blur-3xl -translate-y-1/2" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Bordered Central Hero Pledge Box */}
        <div className="relative border-2 border-yellow-400/20 bg-[#060606] p-6 md:p-12 shadow-2xl rounded-sm">
          
          {/* Top corner Seal Graphic */}
          <div className="md:absolute top-8 right-8 flex flex-col items-center justify-center p-4 bg-yellow-400/5 border border-yellow-400/20 max-w-[170px] text-center shrink-0 mb-6 md:mb-0">
            <ShieldCheck className="h-10 w-10 text-yellow-400 mb-2 animate-pulse" />
            <span className="block font-mono text-[9px] text-yellow-400 uppercase font-black tracking-widest leading-none">
              GUARANTEE OF SATISFACTION
            </span>
            <span className="block text-[10px] text-neutral-400 mt-1 font-sans">
              100% Risk Protected
            </span>
          </div>

          {/* Guarantee Title */}
          <div className="max-w-2xl space-y-4 mb-10">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-yellow-400">
              SAFETY COVENANT
            </span>
            <h2 className="font-heading text-3xl font-black text-white md:text-4xl uppercase tracking-tight">
              We Unconditionally <br className="hidden sm:block" />
              Adopt <span className="text-yellow-400">100% of Your Buying Risk</span>
            </h2>
            <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
              We are so confident in our high-conversions engineering and 5-day cycle structure that we carry the financial burden. This is not a request to 'take a chance.' It is a professional promise.
            </p>
          </div>

          {/* Three Promises List layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-neutral-900">
            {PROMISES.map((p, idx) => (
              <div 
                key={idx}
                className="space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-yellow-400/10 flex items-center justify-center">
                    {p.icon}
                  </div>
                  <h3 className="font-heading text-sm font-bold text-white uppercase">
                    {p.title}
                  </h3>
                </div>
                
                <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-sans">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Secure Commitment Action Button trigger panel */}
          <div className="mt-10 pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-3 max-w-lg">
              <HeartHandshake className="h-6 w-6 text-yellow-400 shrink-0 mt-0.5" />
              <p className="text-xs text-neutral-400 leading-normal">
                <strong className="text-neutral-200">Our Reputation is Our Equity:</strong> SME Growth Hub was founded to help small scale enterprises scale without getting ripped off. This ₦10,000 program represents real, honest digital support.
              </p>
            </div>

            <button
              onClick={onClaimClick}
              className="group whitespace-nowrap bg-yellow-400 hover:bg-yellow-300 text-black px-6 py-4 font-mono text-xs font-extrabold uppercase tracking-widest transition-all cursor-pointer shadow-lg inline-flex items-center gap-2 border-none"
              id="reversal-cta-btn"
            >
              Secure My Slot Now
              <ShieldCheck className="h-4 w-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
