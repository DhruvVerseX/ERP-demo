import React, { useState } from "react";
import {
  ShieldCheck,
  Zap,
  ArrowRight,
  Info,
  X,
  Building2,
  Stethoscope,
  Microscope,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

interface LoginProps {
  onLogin: () => void;
}

export function Login({ onLogin }: LoginProps) {
  const [step, setStep] = useState<"login" | "onboarding" | "invitation">(
    "login",
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-surface">
      {/* Left Side: Branding & Visuals */}
      <div className="hidden md:flex md:w-1/2 lg:w-3/5 bg-primary relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 opacity-20">
          <img
            className="w-full h-full object-cover"
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&h=800&fit=crop"
            alt="Modern Hospital Corridor"
          />
        </div>
        <div className="relative z-10 max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <span className="text-white text-3xl font-semi-bold headline tracking-tighter">
              Viruj Health
            </span>
            <div className="h-1 w-12 bg-secondary mt-2"></div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white text-5xl font-extrabold headline leading-tight mb-6"
          >
            Precision health records for the modern clinic.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-primary-container text-lg font-medium leading-relaxed"
          >
            Reducing cognitive load for clinicians through intentional design
            and structural clarity. Built for hospitals, doctors, and labs.
          </motion.p>
          <div className="mt-12 flex gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center gap-4"
            >
              <ShieldCheck className="text-secondary-container" size={24} />
              <div>
                <p className="text-white text-sm font-bold">HIPAA Compliant</p>
                <p className="text-primary-container text-xs">
                  Standard encryption
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
              className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center gap-4"
            >
              <Zap className="text-secondary-container" size={24} />
              <div>
                <p className="text-white text-sm font-bold">0.4s Latency</p>
                <p className="text-primary-container text-xs">
                  Real-time updates
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Right Side: Forms */}
      <div className="flex-grow flex items-center justify-center p-6 md:p-12 lg:p-24">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            {step === "login" && (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <header>
                  <h2 className="headline text-3xl font-bold text-on-surface">
                    Welcome back
                  </h2>
                  <p className="text-on-surface-variant mt-2">
                    Access your clinical ecosystem
                  </p>
                </header>
                <div className="grid grid-cols-3 gap-2 p-1 bg-surface-container-low rounded-lg">
                  <button className="flex flex-col items-center justify-center py-3 rounded-lg bg-surface-container-lowest shadow-sm border border-outline-variant/20">
                    <span className="text-primary mb-1">
                      <Building2 size={20} />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                      Hospital
                    </span>
                  </button>
                  <button className="flex flex-col items-center justify-center py-3 rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant">
                    <span className="mb-1">
                      <Stethoscope size={20} />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      Doctor
                    </span>
                  </button>
                  <button className="flex flex-col items-center justify-center py-3 rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant">
                    <span className="mb-1">
                      <Microscope size={20} />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      Lab
                    </span>
                  </button>
                </div>
                <form
                  className="space-y-5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    onLogin();
                  }}
                >
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest px-1">
                      Institutional ID / Email
                    </label>
                    <input
                      className="w-full px-4 py-3 bg-surface-container-highest rounded-lg border-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                      placeholder="admin@hospital-group.com"
                      type="text"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest px-1">
                        Password
                      </label>
                      <button
                        type="button"
                        className="text-xs text-primary font-semibold"
                      >
                        Forgot Access?
                      </button>
                    </div>
                    <input
                      className="w-full px-4 py-3 bg-surface-container-highest rounded-lg border-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                      placeholder="••••••••"
                      type="password"
                      required
                    />
                  </div>
                  <button
                    className="w-full bg-gradient-to-r from-primary to-primary-container text-white font-bold py-3 rounded-lg shadow-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                    type="submit"
                  >
                    Authorize Session
                    <ArrowRight size={18} />
                  </button>
                </form>
                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-outline-variant/30"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase font-bold text-on-surface-variant bg-surface px-4">
                    New Facility?
                  </div>
                </div>
                <button
                  className="w-full border border-outline-variant/30 text-on-surface font-semibold py-3 rounded-lg hover:bg-surface-container-low transition-colors"
                  onClick={() => setStep("onboarding")}
                >
                  Initialize New Organization
                </button>
              </motion.div>
            )}

            {step === "onboarding" && (
              <motion.div
                key="onboarding"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <header className="flex items-center justify-between">
                  <div>
                    <h2 className="headline text-3xl font-bold text-on-surface">
                      Organization Setup
                    </h2>
                    <p className="text-on-surface-variant mt-2 italic">
                      Step 1 of 3: Identity
                    </p>
                  </div>
                  <button
                    className="p-2 hover:bg-surface-container-low rounded-full"
                    onClick={() => setStep("login")}
                  >
                    <X size={20} />
                  </button>
                </header>
                <div className="bg-primary-fixed/30 p-4 rounded-xl flex gap-4 border border-primary-fixed">
                  <Info className="text-primary mt-1" size={18} />
                  <p className="text-xs leading-relaxed text-on-primary-fixed">
                    Creating a new organization requires institutional
                    verification. If you were invited, please use the{" "}
                    <strong>Invitation Code</strong> instead.
                  </p>
                </div>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">
                        Org Name
                      </label>
                      <input
                        className="w-full px-4 py-3 bg-surface-container-highest rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm"
                        placeholder="St. Mary's General"
                        type="text"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">
                        Type
                      </label>
                      <select className="w-full px-4 py-3 bg-surface-container-highest rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm appearance-none">
                        <option>Multi-specialty Hospital</option>
                        <option>Diagnostic Center</option>
                        <option>Private Clinic</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">
                      Institutional Address
                    </label>
                    <input
                      className="w-full px-4 py-3 bg-surface-container-highest rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm mb-2"
                      placeholder="Street, Building, Floor"
                      type="text"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        className="w-full px-4 py-3 bg-surface-container-highest rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm"
                        placeholder="City"
                        type="text"
                      />
                      <input
                        className="w-full px-4 py-3 bg-surface-container-highest rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm"
                        placeholder="Postal Code"
                        type="text"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">
                      Contact Head
                    </label>
                    <input
                      className="w-full px-4 py-3 bg-surface-container-highest rounded-lg border-none focus:ring-2 focus:ring-primary/20 text-sm"
                      placeholder="chief.admin@viruj.health"
                      type="email"
                    />
                  </div>
                  <div className="flex gap-4 pt-4">
                    <button
                      className="flex-1 py-3 text-sm font-bold text-primary hover:bg-primary/5 rounded-lg transition-colors"
                      onClick={() => setStep("invitation")}
                    >
                      I have a code
                    </button>
                    <button
                      className="flex-1 bg-primary text-white font-bold py-3 rounded-lg shadow-md hover:opacity-90 transition-opacity"
                      onClick={onLogin}
                    >
                      Create Organization
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === "invitation" && (
              <motion.div
                key="invitation"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <header>
                  <h2 className="headline text-3xl font-bold text-on-surface">
                    Enter Code
                  </h2>
                  <p className="text-on-surface-variant mt-2">
                    Join an existing clinical institution
                  </p>
                </header>
                <div className="flex justify-between gap-2">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <input
                      key={i}
                      className="w-14 h-16 text-center text-2xl font-bold bg-surface-container-highest rounded-xl border-none focus:ring-2 focus:ring-secondary"
                      maxLength={1}
                      type="text"
                    />
                  ))}
                </div>
                <p className="text-xs text-on-surface-variant text-center leading-relaxed">
                  The 6-digit code was sent to your official clinical email or
                  provided by your hospital administrator.
                </p>
                <button
                  className="w-full bg-primary text-white font-bold py-3 rounded-lg shadow-md hover:opacity-90 transition-opacity"
                  onClick={onLogin}
                >
                  Verify & Connect
                </button>
                <button
                  className="w-full text-sm font-semibold text-on-surface-variant hover:text-primary py-2 transition-colors"
                  onClick={() => setStep("onboarding")}
                >
                  Back to Organization Creation
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
