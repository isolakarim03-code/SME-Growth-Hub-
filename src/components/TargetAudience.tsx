import React from "react";
import { UserCheck, MapPin, BadgePercent, Coins, HelpCircle, Store, Cpu } from "lucide-react";

export default function TargetAudience() {
  const AUDIENCES = [
    {
      role: "Boutique & Retail Fashion Brands",
      scenario: "You're sharing gorgeous catalog designs on Instagram, but losing sales from buyers DMing to ask for prices and delivery fees. Customers slip away because there is no fast online checkout.",
      need: "Secure a polished catalog pages linking directly on your social bios with standard contact/booking channels."
    },
    {
      role: "Logistics & Delivery Operations",
      scenario: "You have dispatcher guys, but no digital face to show corporate clients that you are a serious, trusted standard courier company. Quotations take hours instead of a clean form submission.",
      need: "Establish a corporate sitemap listing transit networks, quote estimators, and digital customer support."
    },
    {
      role: "Medical, Dental & Spa Creators",
      scenario: "Local customers in your estate are looking for professional, certified experts, but searching maps or Google brings up older clinics because your business profile is not optimized.",
      need: "Secure a localized search framework pushing your map location right inside top local recommendations."
    },
    {
      role: "Agribusiness & Export Traders",
      scenario: "You want international or regional distributors to buy bulk orders, but they look you up online and see zero digital assets, doubting the legitimacy of your operation.",
      need: "Set up professional emails (e.g., mail@brand.com.ng) backed by a heavy desktop layout showing off-take capabilities."
    }
  ];

  return (
    <section className="bg-neutral-900/40 py-16 border-y border-neutral-900 text-left" id="target-audience">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4 mb-12">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-yellow-400">
            WHO IS THIS FOR?
          </span>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white md:text-4xl uppercase">
            If You Fall Under These Categories, We Crafted This <span className="text-yellow-400">Specifically For You</span>
          </h2>
          <p className="text-neutral-400 text-sm md:text-base">
            No massive corporate budgets or complicated infrastructure needed. Designed for growing, ambitious operators struggling to cross the digital trust barrier.
          </p>
        </div>

        {/* Audience Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {AUDIENCES.map((aud, index) => (
            <div 
              key={index}
              className="group border border-neutral-900 bg-neutral-950 p-6 hover:border-yellow-400/20 transition-all relative flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 bg-yellow-400/[0.02] h-24 w-24 rounded-bl-full group-hover:bg-yellow-400/[0.04] transition-all" />
              
              <div className="space-y-4 relative">
                
                {/* Visual Indicator of target */}
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-yellow-400" />
                  <h3 className="font-heading text-lg font-bold text-white uppercase group-hover:text-yellow-400 transition-colors">
                    {aud.role}
                  </h3>
                </div>

                <p className="text-neutral-400 text-sm leading-relaxed font-sans">
                  {aud.scenario}
                </p>

              </div>

              {/* Specific need aligned outcome */}
              <div className="mt-6 pt-4 border-t border-neutral-900 flex items-center gap-2 text-xs font-mono text-neutral-300">
                <span className="text-yellow-400">► NEED:</span>
                <span>{aud.need}</span>
              </div>

            </div>
          ))}
        </div>

        {/* Emotion Trigger Hook */}
        <div className="mt-12 text-center border-t border-neutral-900 pt-8 max-w-xl mx-auto space-y-3">
          <p className="font-mono text-xs text-neutral-500 uppercase">
            THE DIGITAL GULF IS REAL
          </p>
          <p className="text-neutral-300 text-sm">
            Instagram posts evaporate. Facebook algorithms squeeze reach. A custom <strong className="text-white">.com.ng web footprint</strong> is your personal real estate. It works 24/7 to fetch local leads and register brand trust.
          </p>
        </div>

      </div>
    </section>
  );
}
