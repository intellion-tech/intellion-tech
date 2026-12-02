import Preloader from "@/components/Preloader";
import Hero from "@/components/Hero";
import FeaturedPartnerStrip from "@/components/FeaturedPartnerStrip";
import ValuePillarsBento from "@/components/ValuePillarsBento";
import ProgramsPreviewGrid from "@/components/ProgramsPreviewGrid";
import AboutSection from "@/components/AboutSection";
import HomePartnersAndCta from "@/components/HomePartnersAndCta";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full max-w-full overflow-x-clip bg-black text-white selection:bg-lime-300 selection:text-lime-900 scrollbar-none">
      {/* Fast Curtain Preloader */}
      <Preloader />

      {/* Main Content Flow */}
      <div className="relative w-full max-w-full overflow-x-clip bg-black">
        {/* Ambient Subtle Glows */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <div className="absolute top-[25vh] left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-lime-400/[0.04] blur-[140px] rounded-full" />
          <div className="absolute top-[120vh] -left-48 w-[600px] h-[400px] bg-lime-400/[0.025] blur-[150px] rounded-full" />
          <div className="absolute top-[200vh] -right-48 w-[600px] h-[400px] bg-lime-400/[0.03] blur-[160px] rounded-full" />
        </div>

        {/* 1. Interactive 3D Canvas Gimbal Hero (Tightened B2B Copy) */}
        <Hero />

        {/* 2. Featured Partner Strip (Allied Schools) */}
        <FeaturedPartnerStrip />

        {/* 3. Compact 3-Column Bento Grid: Why Schools Partner With Intellion Tech */}
        <ValuePillarsBento showTopBorder={false} />

        {/* 4. Compact 4-Card Flagship Programs Preview Grid */}
        <ProgramsPreviewGrid />

        {/* 5. About Us: Mission, Leadership, Advisory & Legal */}
        <AboutSection />

        {/* 6. Strategic Partners Strip & Clean Bottom Banner CTA */}
        <HomePartnersAndCta />
      </div>
    </div>
  );
}
