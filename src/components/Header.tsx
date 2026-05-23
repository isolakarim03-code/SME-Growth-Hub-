import React from "react";
import { Zap, Timer } from "lucide-react";

interface HeaderProps {
  onClaimClick: () => void;
  remainingSlots: number;
}

export default function Header({ onClaimClick, remainingSlots }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-900/80 bg-black/80 backdrop-blur-md" id="app-header">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        
        {/* Brand identity */}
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

        {/* Live status indicators & urgent actions */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2 rounded-full bg-neutral-950 px-3.5 py-1.5 border border-neutral-900 text-xs font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-400"></span>
            </span>
            <span className="text-neutral-400">
              PROMOTIONAL PROGRAM LIMIT: <strong id="slots-header-count" className="text-yellow-400">{remainingSlots} / 25 Slots Free</strong>
            </span>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-xs text-neutral-400">
            <Timer className="h-4 w-4 text-neutral-500 animate-pulse" />
            <span>Guaranteed 5-Day Delivery</span>
          </div>
        </div>

        {/* Urgent CTA header button */}
        <div>
          <button
            onClick={onClaimClick}
            className="group flex items-center gap-1.5 bg-yellow-400 hover:bg-yellow-300 text-black px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-all shadow-lg hover:shadow-yellow-400/15 cursor-pointer"
            id="header-cta-btn"
          >
            Claim Offer
            <Zap className="h-3.5 w-3.5 fill-black text-black group-hover:scale-110 transition-transform" />
          </button>
        </div>

      </div>
    </header>
  );
}
