import React from "react";
import { Zap, ShieldCheck, Mail, Phone, MapPin, ExternalLink, Copyright, Sparkles } from "lucide-react";

interface FooterProps {
  onClaimClick: () => void;
}

export default function Footer({ onClaimClick }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-neutral-950 text-left border-t border-neutral-900" id="app-footer">
      
      {/* FINAL TRANSFORMATION / CTA ENGRAVING SECTION */}
      <div className="relative overflow-hidden py-16 lg:py-24 bg-gradient-to-b from-neutral-900/10 via-neutral-950 to-neutral-950 border-b border-neutral-900" id="final-cta">
        {/* Glowing backdrop spotlight */}
        <div className="absolute bottom-0 left-1/2 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-yellow-400/[0.03] blur-3xl" />

        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-8">
          
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400/5 border border-yellow-400/20">
            <Sparkles className="h-6 w-6 text-yellow-400" />
          </div>

          <div className="space-y-4">
            <span className="block font-mono text-xs font-bold uppercase tracking-widest text-yellow-400">
              Your Day 5 Digital Coronation
            </span>
            <h2 className="font-heading text-4xl font-black text-white sm:text-5xl uppercase tracking-tight">
              Stop Losing Sales To <br className="hidden sm:block" />
              <span className="text-yellow-400">Invisible Online Presence</span>
            </h2>
            <p className="mx-auto max-w-xl text-sm sm:text-base text-neutral-400 leading-relaxed font-sans">
              High-street storefront rents cost millions. Traditional consultants drag schedules for months. With SME Growth Hub, secure your premium layout sitemap in 5 business days for only <strong className="text-white">₦10,000 Upfront commitment.</strong>
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              onClick={onClaimClick}
              className="group flex w-full sm:w-auto items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black px-8 py-4 font-mono text-xs font-bold uppercase tracking-widest transition-all shadow-[0_4px_20px_rgba(250,204,21,0.2)] cursor-pointer"
              id="final-cta-btn"
            >
              CLAIM OFFER NOW
              <Zap className="h-4 w-4 fill-black text-black" />
            </button>
            <button
              onClick={handleScrollToTop}
              className="w-full sm:w-auto border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
            >
              Verify Guarantee Seal ▲
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-neutral-500 font-mono uppercase">
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-yellow-500" /> Pay balance on complete staging approval</span>
            <span>•</span>
            <span>Only 25 limited promo slots globally</span>
          </div>

        </div>
      </div>

      {/* CORPORATE FOOTER LINKS & DETAILS */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Logo / Brand Details (5 cols) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center bg-gradient-to-br from-yellow-400 to-amber-500 rounded-sm font-heading font-black text-black text-xl">
                S
              </div>
              <div>
                <span className="font-heading text-lg font-bold tracking-tight text-white block">
                  SME <span className="text-yellow-400">Growth Hub</span>
                </span>
                <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest block -mt-1">
                  Visibility Engine
                </span>
              </div>
            </div>
            
            <p className="text-xs text-neutral-500 font-sans leading-relaxed">
              SME Growth Hub delivers high-converting bespoke layout sitemaps, localized Google searches mapping, and domain architecture bundles for small to medium scale enterprises across fast-growing emerging markets.
            </p>
          </div>

          {/* Quick Contact & Addresses (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <span className="block font-mono text-[10px] text-neutral-400 uppercase font-black tracking-widest">
              Digital Operations Command
            </span>
            
            <ul className="space-y-2.5 text-xs text-neutral-400 font-sans">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-neutral-500 shrink-0 mt-0.5" />
                <span>Ground Level Wing, No 4 Commercial Blvd, Ikeja Central, Lagos State, Nigeria.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-neutral-500 shrink-0" />
                <a href="mailto:onboarding@smegrowthhub.com.ng" className="hover:text-yellow-400 transition-colors">onboarding@smegrowthhub.com.ng</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-neutral-500 shrink-0" />
                <span>+234 803 123 4567 • WhatsApp Active</span>
              </li>
            </ul>
          </div>

          {/* Quick Policy Affirmation Details (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <span className="block font-mono text-[10px] text-neutral-400 uppercase font-black tracking-widest">
              Integrity Affirmation
            </span>
            <p className="text-xs text-neutral-500 leading-relaxed font-sans">
              SME Growth Hub is a registered trade registry division. All hosting packages, SSL certificates, and .com.ng domains are operated through premium Cloudflare & Google Cloud infrastructure. Our 5-day delivery guarantee starts immediately upon sitemap questionnaire submission.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-neutral-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-neutral-500 font-mono">
          <div className="flex items-center gap-1">
            <Copyright className="h-3.5 w-3.5" />
            <span>2026 SME Growth Hub. All Digital Integrity Rights Appointed.</span>
          </div>

          <div className="flex gap-4">
            <span className="hover:text-neutral-400 cursor-pointer">Security Scheme</span>
            <span>•</span>
            <span className="hover:text-neutral-400 cursor-pointer">Consumer Guarantee Act</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
