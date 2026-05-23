import React from "react";
import { TESTIMONIALS } from "../data";
import { Star, Shield, Award, Users, ThumbsUp, Quote } from "lucide-react";

export default function SocialProof() {
  return (
    <section className="bg-neutral-900/20 py-16 lg:py-24 border-y border-neutral-900 text-left" id="social-proof">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Core metrics and title grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Headline Copy (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-yellow-400">
              SOCIAL EVIDENCE & TRUST
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-white md:text-4xl uppercase">
              Proven Outcomes for Ambitious, <span className="text-yellow-400">Growing Businesses</span>
            </h2>
            <p className="text-neutral-400 text-sm">
              We focus on coding websites that generate actual calls, emails, and client reviews. Take a look at the success stories of SMEs that committed ₦10,000 upfront and transformed their online presence.
            </p>
          </div>

          {/* Quick Metrics Cards (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            
            <div className="border border-neutral-900 bg-neutral-950 p-4">
              <span className="block font-heading text-3xl font-black text-yellow-400">130+</span>
              <span className="block font-mono text-[10px] text-neutral-500 uppercase font-bold mt-1">SMEs Live</span>
            </div>

            <div className="border border-neutral-900 bg-neutral-950 p-4">
              <span className="block font-heading text-3xl font-black text-white">₦42M+</span>
              <span className="block font-mono text-[10px] text-neutral-500 uppercase font-bold mt-1">SME Net Sales Generated</span>
            </div>

          </div>

        </div>

        {/* Testimonials Listing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((test, idx) => (
            <div 
              key={idx}
              className="border border-neutral-900 bg-neutral-950 p-6 flex flex-col justify-between hover:border-yellow-400/10 transition-all relative"
            >
              
              {/* Quote icon banner background */}
              <Quote className="absolute top-4 right-4 h-12 w-12 text-neutral-900 -z-5 pointer-events-none" />

              <div className="space-y-4 relative z-10">
                
                {/* Visual Rating */}
                <div className="flex text-yellow-400">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial body */}
                <p className="text-neutral-300 text-sm font-sans italic leading-relaxed">
                  "{test.content}"
                </p>

              </div>

              {/* Client info footer */}
              <div className="mt-8 pt-4 border-t border-neutral-900 flex items-center justify-between">
                
                <div className="flex items-center gap-3">
                  <img 
                    src={test.image} 
                    alt={test.name}
                    referrerPolicy="no-referrer"
                    className="h-10 w-10 rounded-full object-cover border border-neutral-800"
                  />
                  <div>
                    <span className="block font-sans text-xs font-bold text-white">{test.name}</span>
                    <span className="block font-sans text-[10px] text-neutral-500">{test.role}, {test.company}</span>
                  </div>
                </div>

                {/* Specific metric outcome tag */}
                {test.metrics && (
                  <span className="bg-yellow-400/15 border border-yellow-400/25 text-yellow-400 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full uppercase shrink-0">
                    {test.metrics}
                  </span>
                )}

              </div>

            </div>
          ))}
        </div>

        {/* Stylized Local Industry Chamber logos */}
        <div className="mt-16 border-t border-neutral-900 pt-8 text-center space-y-4">
          <span className="block font-mono text-[10px] text-neutral-500 uppercase tracking-widest font-semibold">
            COMPATIBLE DIGITAL REVIEWS TRUST & SECURITY INTEGRATION
          </span>
          
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-35 grayscale contrast-200">
            <span className="font-heading font-black text-sm tracking-widest text-neutral-400 uppercase">LAGOS COMMERCE ASSOC</span>
            <span className="font-heading font-bold text-sm tracking-tighter text-neutral-400 uppercase">ABUJA TRADE HUB</span>
            <span className="font-mono text-sm tracking-widest text-neutral-400 font-bold uppercase">NIGERIAN WEB UNION</span>
            <span className="font-heading font-black text-sm tracking-widest text-neutral-400 uppercase">SME GUILD HUB</span>
          </div>
        </div>

      </div>
    </section>
  );
}
