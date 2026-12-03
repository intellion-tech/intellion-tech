import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative min-h-[calc(100dvh-5rem)] w-full bg-black text-white flex items-center justify-center py-24 px-4 sm:px-6 md:px-10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[260px] bg-lime-400/[0.04] blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-2xl w-full rounded-3xl bg-zinc-950/80 border border-white/[0.08] p-8 sm:p-12 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-lime-400 mb-3">
          Error 404 · Route Not Found
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
          Page Not Found
        </h1>

        <p className="text-zinc-400 text-xs sm:text-sm md:text-base leading-relaxed max-w-md mx-auto mb-8">
          The page you are looking for does not exist or has been moved. Return to the homepage or explore our turnkey school lab programs.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-lime-400 text-black font-sans font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-lime-300 shadow-[0_0_24px_rgba(163,230,53,0.35)] hover:shadow-[0_0_35px_rgba(163,230,53,0.55)] transition-all cursor-pointer"
          >
            <ArrowLeft className="size-4" />
            <span>Back to Homepage</span>
          </Link>

          <Link
            href="/partner"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full border border-white/20 bg-black/40 hover:bg-white/10 text-white font-sans font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer"
          >
            <span>Book a Campus Demo</span>
            <ArrowUpRight className="size-4 text-lime-400" />
          </Link>
        </div>
      </div>
    </div>
  );
}
