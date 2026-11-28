import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import {
  MapPin,
  MessageSquare,
  Clock,
  CalendarCheck,
  FileSpreadsheet,
  GraduationCap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Book a Campus Demo & Institutional Partnership | Intellion Tech",
  description:
    "Request a free on-campus AI and robotics lab demonstration for your school leadership.",
};

const TRUST_POINTS = [
  {
    title: "Free On-Campus Demo Session",
    desc: "Our engineers bring working hardware kits to your campus for a live 40-minute executive demonstration.",
    icon: CalendarCheck,
  },
  {
    title: "Custom Lab Proposal by Student Strength",
    desc: "Turnkey equipment sizing and timetable scheduling tailored directly to your school's student count.",
    icon: FileSpreadsheet,
  },
  {
    title: "Full Trainer & Hardware Deployment",
    desc: "Certified engineers, hardware benches, and progressive curriculum deployed with zero teacher burden.",
    icon: GraduationCap,
  },
];

const WHATSAPP_DIRECT_URL =
  "https://wa.me/923000000000?text=Hello%20Intellion%20Tech%2C%20I%20am%20contacting%20you%20from%20school%20leadership%20regarding%20an%20AI%20%26%20Robotics%20lab%20partnership.";

export default function PartnerPage() {
  return (
    <div className="relative min-h-screen w-full bg-black text-white pt-24 pb-20 px-4 sm:px-6 md:px-10">
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-lime-400/[0.04] blur-[140px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* 2-Column Desktop Grid / 1-Column Stacked on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Unified Executive Trust & Regional Operations Card */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950/80 border border-white/[0.08] transition-colors duration-300 hover:border-lime-400/30 backdrop-blur-sm flex flex-col gap-6 shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
              {/* Header inside card */}
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-3 leading-tight">
                  Bring an <span className="text-lime-400">AI &amp; Robotics Lab</span> to Your Campus.
                </h1>

                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                  Partner with Intellion Tech to deliver industrial microcontrollers, sensors, and computer vision directly in your classrooms.
                </p>
              </div>

              {/* 3 Deployment Bullets */}
              <div className="flex flex-col gap-3.5 pt-4 border-t border-white/[0.08]">
                {TRUST_POINTS.map((point, idx) => {
                  const Icon = point.icon;
                  return (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="size-8 rounded-lg bg-lime-400/10 border border-lime-400/20 flex items-center justify-center text-lime-400 shrink-0 mt-0.5">
                        <Icon className="size-4" />
                      </div>
                      <div>
                        <h2 className="text-xs sm:text-sm font-bold text-white mb-0.5">
                          {point.title}
                        </h2>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {point.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Regional Operations & Direct WhatsApp Action */}
              <div className="pt-5 border-t border-white/[0.08] flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-widest text-lime-400">
                    Regional Operations
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-400">
                    <Clock className="size-3 text-lime-400" />
                    <span>Mon – Fri, 9am – 5pm</span>
                  </span>
                </div>

                <div className="flex items-start gap-3 text-xs text-zinc-300">
                  <MapPin className="size-4 text-lime-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">
                      Islamabad / Rawalpindi Regional Operations
                    </div>
                    <p className="text-zinc-400 text-[11px] mt-0.5">
                      On-site campus visits and physical demonstrations across the Twin Cities &amp; nationwide.
                    </p>
                  </div>
                </div>

                <div className="pt-1">
                  <a
                    href={WHATSAPP_DIRECT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-lime-400 text-black font-sans font-bold text-xs uppercase tracking-wider hover:bg-lime-300 transition-all duration-300 shadow-[0_0_18px_rgba(163,230,53,0.3)] hover:shadow-[0_0_25px_rgba(163,230,53,0.5)] cursor-pointer"
                  >
                    <MessageSquare className="size-4" />
                    <span>Chat on WhatsApp Directly</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Institutional Booking Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
