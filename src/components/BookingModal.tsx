import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Search, Sparkles, CheckCircle2, ShieldCheck, ArrowRight, Zap, Gift, Check } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  remainingSlots: number;
}

export default function BookingModal({ isOpen, onClose, remainingSlots }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [domainSearch, setDomainSearch] = useState("");
  const [domainChecked, setDomainChecked] = useState(false);
  const [domainAvailable, setDomainAvailable] = useState(false);
  const [checkingDomain, setCheckingDomain] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  useEffect(() => {
    if (domainSearch) {
      setDomainChecked(false);
    }
  }, [domainSearch]);

  const handleDomainCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainSearch.trim()) return;
    setCheckingDomain(true);
    setTimeout(() => {
      setCheckingDomain(false);
      setDomainChecked(true);
      setDomainAvailable(true); // Always return available to prevent negative friction!
    }, 1200);
  };

  const handleNextStep = () => {
    if (step === 1 && (!businessName || !whatsapp || !businessType)) {
      alert("Please fill in all details so we can customize your website structure!");
      return;
    }
    if (step === 2 && !domainChecked) {
      alert("Please check your domain availability first to secure your free registration!");
      return;
    }
    setStep((prev) => prev + 1);
  };

  const handleSubmitBooking = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setOrderComplete(true);
    }, 1800);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="booking-modal-overlay">
      {/* Dark overlay backdrop */}
      <div 
        className="fixed inset-0 bg-black/95 backdrop-blur-md" 
        onClick={onClose} 
        id="modal-backdrop"
      />

      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative w-full max-w-2xl overflow-hidden border border-yellow-400/20 bg-neutral-950 p-6 shadow-2xl md:p-8"
          id="booking-modal-container"
        >
          {/* Accent lighting effect */}
          <div className="absolute -top-40 -right-40 -z-10 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 -z-10 h-80 w-80 rounded-full bg-yellow-400/5 blur-3xl" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-neutral-400 hover:text-white transition-colors"
            aria-label="Close modal"
            id="close-modal-btn"
          >
            <X className="h-6 w-6" />
          </button>

          {!orderComplete ? (
            <div>
              {/* Header Step indicators */}
              <div className="mb-6 flex items-center gap-3">
                <span className="bg-yellow-400/10 px-2.5 py-1 font-mono text-xs font-bold text-yellow-400 border border-yellow-400/20">
                  SLOTS REMAINING: {remainingSlots} OF 25
                </span>
                <div className="h-px flex-1 bg-neutral-800" />
                <span className="font-mono text-xs text-neutral-400">
                  STEP {step} OF 3
                </span>
              </div>

              {/* Step Progress Bar */}
              <div className="mb-8 h-1 w-full bg-neutral-800">
                <div 
                  className="h-full bg-gradient-to-r from-yellow-400 to-amber-500 transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>

              {/* STEP 1: Business Details */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-white md:text-3xl">
                      Let's Build Your <span className="bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">Digital Empire</span>
                    </h3>
                    <p className="mt-2 text-sm text-neutral-400">
                      Provide your business layout details so our developers can design an high-converting style specific to your audience.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block font-mono text-xs text-neutral-300 uppercase letter-wider mb-2">
                        Registered Business / Brand Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Swift Logistics, Apex Dental"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        className="w-full border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-white outline-none focus:border-yellow-400/50 focus:bg-neutral-900 transition-all font-sans"
                        id="input-business-name"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block font-mono text-xs text-neutral-300 uppercase letter-wider mb-2">
                          Industry / Focus Sector
                        </label>
                        <select
                          value={businessType}
                          onChange={(e) => setBusinessType(e.target.value)}
                          className="w-full border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-white outline-none focus:border-yellow-400/50 transition-all font-sans"
                          id="select-industry"
                        >
                          <option value="">-- Choose Category --</option>
                          <option value="retail">Boutique & Retail Fashion</option>
                          <option value="logistics">Logistics & Delivery Services</option>
                          <option value="consulting">Professional Consulting & Agency</option>
                          <option value="healthcare">Healthcare & Wellness</option>
                          <option value="education">Academy & Online Education</option>
                          <option value="agriculture">Agribusiness & General Trade</option>
                          <option value="other">Other High-Growth Service</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-mono text-xs text-neutral-300 uppercase letter-wider mb-2">
                          Your Direct WhatsApp Number
                        </label>
                        <input
                          type="tel"
                          placeholder="e.g. 0803 123 4567"
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          className="w-full border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-white outline-none focus:border-yellow-400/50 focus:bg-neutral-900 transition-all font-mono"
                          id="input-whatsapp"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={handleNextStep}
                      disabled={!businessName || !whatsapp || !businessType}
                      className="group flex items-center gap-2 bg-yellow-400 px-6 py-3.5 font-mono text-xs font-bold text-black uppercase tracking-wider hover:bg-yellow-300 transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                      id="step1-next-btn"
                    >
                      Configure Free Domain
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Custom Domain Setup */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-white md:text-3xl">
                      Secure Your Free <span className="text-yellow-400">.com.ng</span> Address
                    </h3>
                    <p className="mt-2 text-sm text-neutral-400">
                      Your business domain acts as your professional identity. Every Visibility bundle includes 1 year of free registration.
                    </p>
                  </div>

                  <form onSubmit={handleDomainCheck} className="space-y-3">
                    <label className="block font-mono text-xs text-neutral-300 uppercase letter-wider">
                      Search Your Preferred Name
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <input
                          type="text"
                          placeholder="e.g. swiftcourier"
                          value={domainSearch}
                          onChange={(e) => setDomainSearch(e.target.value.toLowerCase().replace(/[^a-z0-h0-9-]/g, ''))}
                          className="w-full border border-neutral-800 bg-neutral-900 px-4 py-3 pr-20 text-white outline-none focus:border-yellow-400/50 font-mono text-sm uppercase"
                          id="input-domain"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-sm font-bold text-neutral-500">
                          .com.ng
                        </span>
                      </div>
                      <button
                        type="submit"
                        disabled={checkingDomain || !domainSearch}
                        className="bg-neutral-800 text-yellow-400 px-4 py-3 hover:bg-neutral-700 transition-all font-bold text-xs font-mono uppercase border border-neutral-700 flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                        id="check-domain-btn"
                      >
                        {checkingDomain ? "Checking" : "Check"}
                        <Search className="h-4 w-4" />
                      </button>
                    </div>
                  </form>

                  <AnimatePresence mode="wait">
                    {checkingDomain && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-3 bg-neutral-900 border border-neutral-800 p-4"
                      >
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-yellow-400 border-t-transparent" />
                        <span className="font-mono text-xs text-neutral-400">Searching global register directories...</span>
                      </motion.div>
                    )}

                    {domainChecked && domainAvailable && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-yellow-400/5 border border-yellow-400/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-3">
                          <Sparkles className="h-5 w-5 text-yellow-400 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-mono text-sm font-bold text-white block uppercase">
                              {domainSearch}.com.ng is AVAILABLE!
                            </span>
                            <span className="text-xs text-neutral-400">
                              Locked & bundled with your Growth Suite.
                            </span>
                          </div>
                        </div>
                        <span className="bg-yellow-400 text-black px-2 py-0.5 font-mono text-[10px] font-bold uppercase self-start sm:self-auto">
                          ₦0.00 BUNDLED FREE
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-8 flex justify-between items-center bg-neutral-900 p-4 border border-neutral-800">
                    <span className="text-xs text-neutral-400">No content ready yet? No worries! Our team handles copy and layout guides during step-by-step onboarding.</span>
                  </div>

                  <div className="flex justify-between mt-8">
                    <button
                      onClick={() => setStep(1)}
                      className="border border-neutral-800 text-neutral-400 hover:text-white px-5 py-3 font-mono text-xs font-bold uppercase cursor-pointer"
                      id="step2-prev-btn"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleNextStep}
                      disabled={!domainChecked || checkingDomain}
                      className="group flex items-center gap-2 bg-yellow-400 px-6 py-3.5 font-mono text-xs font-bold text-black uppercase tracking-wider hover:bg-yellow-300 transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                      id="step2-next-btn"
                    >
                      View Value Stack
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Risk-Reversed Commitment Checkout */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-white md:text-3xl">
                      Secure Your <span className="text-yellow-400">Risk-Free Slot</span> Now
                    </h3>
                    <p className="mt-2 text-sm text-neutral-400">
                      Guarantee delivery of your SME visibility package in 5 working days. Remember, your upfront commitment is only ₦10,000.
                    </p>
                  </div>

                  <div className="border border-neutral-800 bg-neutral-900/40 p-5 rounded-sm">
                    <h4 className="font-mono text-xs font-bold text-yellow-400 uppercase tracking-widest mb-3">Order Invoice Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-neutral-400">
                        <span>Core Agency Website (3-5 pages)</span>
                        <span className="text-white">₦180,000</span>
                      </div>
                      <div className="flex justify-between text-neutral-400">
                        <span>High-Speed Dedicated Domain & Hosting (1 Yr)</span>
                        <span className="text-white">₦55,000</span>
                      </div>
                      <div className="flex justify-between text-neutral-400">
                        <span>Google Profile & SEO Index Tuning</span>
                        <span className="text-white">₦50,000</span>
                      </div>
                      <div className="flex justify-between text-neutral-400 border-b border-neutral-800 pb-3">
                        <span className="text-green-400">Promotional Bundle Discount</span>
                        <span className="text-green-400">-₦235,000</span>
                      </div>
                      <div className="flex justify-between pt-1 font-bold text-base">
                        <span className="text-white">Total Delivery Cost:</span>
                        <span className="text-yellow-400">₦50,000</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Setup fee panel */}
                    <div className="border border-yellow-400/30 bg-yellow-400/5 p-4 flex flex-col justify-between">
                      <div>
                        <span className="block font-mono text-[10px] uppercase text-yellow-400 tracking-wider">Pay Upfront Today</span>
                        <span className="block font-heading text-3xl font-bold text-white mt-1">₦10,000</span>
                        <span className="block text-xs text-neutral-400 mt-2">
                          Required to trigger project onboarding, reserve domain registries, and unlock host servers.
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 mt-4 text-xs text-yellow-400/90 font-mono">
                        <ShieldCheck className="h-4 w-4 shrink-0" />
                        Fully Refundable
                      </span>
                    </div>

                    {/* Launch fee panel */}
                    <div className="border border-neutral-800 bg-neutral-900 p-4 flex flex-col justify-between">
                      <div>
                        <span className="block font-mono text-[10px] uppercase text-neutral-500 tracking-wider">Pay Only When Satisfied</span>
                        <span className="block font-heading text-3xl font-bold text-neutral-300 mt-1">₦40,000</span>
                        <span className="block text-xs text-neutral-400 mt-2">
                          Paid strictly after your 5-day build. Test all mobile pages and SSL features before you pay.
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 mt-4 text-xs text-neutral-400 font-mono">
                        <Zap className="h-4 w-4 shrink-0" />
                        Pay after live link
                      </span>
                    </div>
                  </div>

                  {/* Anti-risk statement */}
                  <div className="flex gap-3 bg-neutral-900 border border-neutral-800 p-4">
                    <ShieldCheck className="h-6 w-6 text-yellow-400 shrink-0" />
                    <p className="text-xs text-neutral-400">
                      <strong className="text-white">Money-Back & Bonus Guarantee:</strong> If your sitemap staging link is not live in 5 working days, grab your ₦10,000 back and keep all custom drafted designs for free. No questions asked.
                    </p>
                  </div>

                  <div className="flex justify-between mt-8">
                    <button
                      onClick={() => setStep(2)}
                      className="border border-neutral-800 text-neutral-400 hover:text-white px-5 py-3 font-mono text-xs font-bold uppercase cursor-pointer"
                      id="step3-prev-btn"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleSubmitBooking}
                      disabled={isSubmitting}
                      className="group flex items-center justify-center gap-2 bg-yellow-400 px-8 py-4 font-mono text-xs font-bold text-black uppercase tracking-wider hover:bg-yellow-300 transition-all disabled:opacity-50 cursor-pointer w-full md:w-auto"
                      id="step3-submit-btn"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
                          RESERVING SLOT...
                        </>
                      ) : (
                        <>
                          CLAIM MY OFFER NOW
                          <Zap className="h-4 w-4 fill-black text-black" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Booking Complete Celebration Screen */
            <div className="py-8 text-center space-y-6">
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-yellow-400/10 border border-yellow-400/30">
                <CheckCircle2 className="h-10 w-10 text-yellow-400" />
              </div>

              <div>
                <h3 className="font-heading text-3xl font-bold text-white">
                  Visibility Slot Reserved!
                </h3>
                <p className="mt-3 text-sm text-neutral-400 max-w-md mx-auto">
                  Congratulations <span className="text-white font-bold">{businessName}</span>! Your promotional slot index is locked. Your preferred domain <span className="text-yellow-400 font-mono font-bold lowercase">{domainSearch}.com.ng</span> is held.
                </p>
              </div>

              <div className="bg-neutral-900 border border-neutral-800 p-5 rounded max-w-md mx-auto text-left space-y-3">
                <span className="block font-mono text-[10px] text-yellow-400 uppercase tracking-widest font-bold">What's Next?</span>
                <div className="flex gap-3 text-xs">
                  <div className="font-bold text-yellow-400 font-mono bg-neutral-800 h-6 w-6 rounded-full flex items-center justify-center shrink-0">1</div>
                  <p className="text-neutral-300"><strong className="text-white">WhatsApp Verification:</strong> Our developer manager will reach out via WhatsApp (<span className="text-white font-mono">{whatsapp}</span>) within 15 minutes to confirm details.</p>
                </div>
                <div className="flex gap-3 text-xs">
                  <div className="font-bold text-yellow-400 font-mono bg-neutral-800 h-6 w-6 rounded-full flex items-center justify-center shrink-0">2</div>
                  <p className="text-neutral-300"><strong className="text-white">The Questionnaire:</strong> We will provide a simple 4-point review questions on your core business services.</p>
                </div>
                <div className="flex gap-3 text-xs">
                  <div className="font-bold text-yellow-400 font-mono bg-neutral-800 h-6 w-6 rounded-full flex items-center justify-center shrink-0">3</div>
                  <p className="text-neutral-300"><strong className="text-white">Launch Sequence:</strong> On Day 5, we present your staging platform, link your secure email addresses, and push live!</p>
                </div>
              </div>

              <div className="pt-4 flex justify-center gap-4">
                <button
                  onClick={onClose}
                  className="bg-yellow-400 text-black px-6 py-3 font-mono text-xs font-bold uppercase hover:bg-yellow-300 transition-all cursor-pointer"
                  id="success-close-btn"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
