"use client";

import { useState } from "react";
import { Check, Sparkles, ArrowUpRight, Loader2, MessageSquare } from "lucide-react";

const PROGRAM_INTERESTS = [
  "Autonomous Robotics & AI (Grades 4–6)",
  "Autonomous Systems & Edge AI (Grades 7–9)",
  "Applied AI & Computer Vision (Grades 10–12)",
  "Turnkey Campus AI & Robotics Lab",
];

const WHATSAPP_URL =
  "https://wa.me/923000000000?text=Hello%20Intellion%20Tech%2C%20we%20just%20submitted%20a%20campus%20demo%20request%20for%20our%20school%20and%20would%20like%20to%20connect.";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    schoolName: "",
    contactPerson: "",
    email: "",
    cityStrength: "",
    phone: "",
  });

  const [selectedPrograms, setSelectedPrograms] = useState<string[]>([
    "Autonomous Robotics & AI (Grades 4–6)",
  ]);

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const toggleProgram = (prog: string) => {
    setSelectedPrograms((prev) =>
      prev.includes(prog) ? prev.filter((p) => p !== prog) : [...prev, prog],
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          programs: selectedPrograms,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit request.");
      }

      setIsSubmitted(true);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Failed to send request. Please try again.";
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="rounded-3xl bg-zinc-900/90 border border-lime-400/30 shadow-[0_0_30px_rgba(163,230,53,0.08)] p-8 sm:p-10 flex flex-col justify-center items-center text-center space-y-5 backdrop-blur-xl">
        <div className="size-14 rounded-full bg-lime-400/10 border border-lime-400 flex items-center justify-center text-lime-400">
          <Sparkles className="size-7" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight mb-2">
            Campus Demo Requested
          </h2>
          <p className="text-sm text-zinc-300 max-w-md leading-relaxed">
            Thank you for reaching out. Our Academic Partnerships Director will contact your office within 4 business hours to confirm kit logistics and demonstration dates.
          </p>
        </div>

        <div className="text-xs text-lime-400 font-mono bg-lime-400/10 px-3.5 py-1.5 rounded-full border border-lime-400/30">
          Status: Logged in Neon Database
        </div>

        {/* Direct WhatsApp Quick-Followup Link */}
        <div className="pt-2 w-full max-w-sm flex flex-col gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-lime-400 text-black font-sans font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-lime-300 shadow-[0_0_20px_rgba(163,230,53,0.35)] transition-all cursor-pointer"
          >
            <MessageSquare className="size-4" />
            <span>Chat on WhatsApp Now</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setIsSubmitted(false);
              setFormData({
                schoolName: "",
                contactPerson: "",
                email: "",
                cityStrength: "",
                phone: "",
              });
            }}
            className="text-xs font-mono uppercase text-zinc-400 underline underline-offset-4 hover:text-white pt-1 cursor-pointer"
          >
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-zinc-950/80 border border-white/[0.08] p-6 sm:p-8 space-y-4 shadow-[0_12px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl"
    >
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-1">
          Request a Campus Demo
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 mb-4">
          Free 40-minute live hardware demonstration for your school leadership.
        </p>
      </div>

      {/* 1. School / Institution Name */}
      <div>
        <label htmlFor="schoolName" className="sr-only">
          School / Institution Name
        </label>
        <input
          id="schoolName"
          type="text"
          required
          placeholder="School / Institution Name"
          value={formData.schoolName}
          onChange={(e) =>
            setFormData({ ...formData, schoolName: e.target.value })
          }
          className="w-full bg-zinc-900/90 border border-white/15 px-4 py-3.5 rounded-xl text-white placeholder:text-zinc-400 focus:border-lime-400 focus:ring-1 focus:ring-lime-400/50 focus:outline-none transition-all text-base sm:text-sm"
        />
      </div>

      {/* 2. Contact Person & Designation */}
      <div>
        <label htmlFor="contactPerson" className="sr-only">
          Contact Person &amp; Designation
        </label>
        <input
          id="contactPerson"
          type="text"
          required
          placeholder="Contact Person & Designation (Principal / Director)"
          value={formData.contactPerson}
          onChange={(e) =>
            setFormData({ ...formData, contactPerson: e.target.value })
          }
          className="w-full bg-zinc-900/90 border border-white/15 px-4 py-3.5 rounded-xl text-white placeholder:text-zinc-400 focus:border-lime-400 focus:ring-1 focus:ring-lime-400/50 focus:outline-none transition-all text-base sm:text-sm"
        />
      </div>

      {/* 3. Official Email Address */}
      <div>
        <label htmlFor="email" className="sr-only">
          Official Email Address
        </label>
        <input
          id="email"
          type="email"
          required
          placeholder="Official Email Address (e.g. principal@school.edu)"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full bg-zinc-900/90 border border-white/15 px-4 py-3.5 rounded-xl text-white placeholder:text-zinc-400 focus:border-lime-400 focus:ring-1 focus:ring-lime-400/50 focus:outline-none transition-all text-base sm:text-sm"
        />
      </div>

      {/* 4. City & Approximate Student Strength */}
      <div>
        <label htmlFor="cityStrength" className="sr-only">
          City &amp; Approximate Student Strength
        </label>
        <input
          id="cityStrength"
          type="text"
          required
          placeholder="City & Student Strength (e.g. Lahore, 1,200 Students)"
          value={formData.cityStrength}
          onChange={(e) =>
            setFormData({ ...formData, cityStrength: e.target.value })
          }
          className="w-full bg-zinc-900/90 border border-white/15 px-4 py-3.5 rounded-xl text-white placeholder:text-zinc-400 focus:border-lime-400 focus:ring-1 focus:ring-lime-400/50 focus:outline-none transition-all text-base sm:text-sm"
        />
      </div>

      {/* 5. Phone / WhatsApp Number */}
      <div>
        <label htmlFor="phone" className="sr-only">
          Phone / WhatsApp Number
        </label>
        <input
          id="phone"
          type="tel"
          required
          placeholder="Phone / WhatsApp Number"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="w-full bg-zinc-900/90 border border-white/15 px-4 py-3.5 rounded-xl text-white placeholder:text-zinc-400 focus:border-lime-400 focus:ring-1 focus:ring-lime-400/50 focus:outline-none transition-all text-base sm:text-sm"
        />
      </div>

      {/* 6. Program Interest Selection */}
      <div className="pt-2">
        <div
          id="program-interests-label"
          className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
        >
          Select Program Interests:
        </div>
        <div
          role="group"
          aria-labelledby="program-interests-label"
          className="grid grid-cols-1 sm:grid-cols-2 gap-2"
        >
          {PROGRAM_INTERESTS.map((prog) => {
            const isSelected = selectedPrograms.includes(prog);
            return (
              <button
                type="button"
                key={prog}
                aria-pressed={isSelected}
                onClick={() => toggleProgram(prog)}
                className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs cursor-pointer select-none text-left transition-all min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 ${
                  isSelected
                    ? "border-lime-400/80 bg-lime-400/10 text-white shadow-[0_0_15px_rgba(163,230,53,0.15)]"
                    : "border-white/10 bg-zinc-900/70 text-zinc-300 hover:border-white/25"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`size-4 shrink-0 rounded-md border flex items-center justify-center transition-colors ${
                    isSelected
                      ? "border-lime-400 bg-lime-400 text-black"
                      : "border-white/30"
                  }`}
                >
                  {isSelected && <Check className="size-3 stroke-[3]" />}
                </span>
                <span className="leading-snug">{prog}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Error Banner */}
      {errorMessage && (
        <div className="text-red-400 text-xs font-mono bg-red-950/40 border border-red-500/40 px-3.5 py-2.5 rounded-xl">
          {errorMessage}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="group w-full min-h-[50px] bg-lime-400 text-black font-sans font-bold text-xs sm:text-sm uppercase tracking-wider py-4 rounded-full hover:bg-lime-300 hover:shadow-[0_0_30px_rgba(163,230,53,0.45)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer mt-3 flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin text-black" />
            <span>Submitting Request...</span>
          </>
        ) : (
          <>
            <span>Request Free Campus Demo</span>
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </>
        )}
      </button>
    </form>
  );
}
