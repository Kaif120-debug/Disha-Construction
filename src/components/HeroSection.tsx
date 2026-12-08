import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "../config/siteConfig";
import { SafeImage } from "./ArchitecturalVisuals";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative bg-[#141414] min-h-[100svh] pt-16 md:pt-[72px] flex flex-col justify-end pb-20 sm:pb-14 lg:pb-16 overflow-hidden border-b border-[#F8F6F0]/10"
    >
      {/* Full-Viewport Extended Background Photo Layer */}
      <motion.div
        initial={{ scale: 1.02, opacity: 0.94 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-14 md:top-[68px] inset-x-0 bottom-0 overflow-hidden"
      >
        {/* Mobile ambient lower extension matching sofa/wall warmth across full viewport */}
        <SafeImage
          src={SITE_CONFIG.heroImage}
          alt=""
          className="md:hidden absolute inset-0 w-full h-full object-cover object-bottom brightness-[0.38] contrast-[1.08] blur-[2px] scale-105"
          fallbackTitle={SITE_CONFIG.brandName}
        />

        {/* Crisp studio emblem centerpiece (upper unobstructed wall on mobile, full canvas on desktop) */}
        <div className="relative w-full h-[54%] sm:h-[58%] md:h-full">
          <SafeImage
            src={SITE_CONFIG.heroImage}
            alt="Disha Construction And Consultancy studio interior showcasing the golden skyline emblem"
            className="w-full h-full object-cover object-[51%_top] md:object-center brightness-[0.76] contrast-[1.06] saturate-[0.88]"
            fallbackTitle={SITE_CONFIG.brandName}
          />
          <div
            className="absolute inset-0 bg-[#141414]/18 pointer-events-none"
            aria-hidden="true"
          />
          {/* Smooth bottom feather merging studio sofa seamlessly into full-height dark canvas */}
          <div
            className="md:hidden absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141414] via-[#141414]/65 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Contrast scrim behind lower overlaid text block while leaving upper skyline wall open */}
        <div
          className="absolute inset-x-0 bottom-0 h-[66%] sm:h-[60%] bg-gradient-to-t from-[#141414]/95 via-[#141414]/78 to-transparent"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute inset-y-0 left-0 w-[56%] bg-gradient-to-r from-[#141414]/60 via-[#141414]/22 to-transparent"
          aria-hidden="true"
        />
      </motion.div>

      {/* Lowered Foreground Copy & Buttons overlaid directly on the photo */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-5 sm:px-8 pt-44 sm:pt-56 md:pt-0 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-lg">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-[10px] sm:text-[11px] font-medium tracking-[0.18em] text-[#E5B84B] uppercase mb-2.5"
          >
            {SITE_CONFIG.serviceIndicator}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif font-medium leading-[1.15] tracking-tight text-balance text-[1.45rem] sm:text-[1.95rem] lg:text-[2.35rem] drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
          >
            <span className="block text-[#F8F6F0]">{SITE_CONFIG.heroHeadlineWhite}</span>
            <span className="block text-[#E5B84B] mt-0.5">{SITE_CONFIG.heroHeadlineGold}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 text-xs sm:text-sm text-[#F8F6F0]/90 leading-relaxed max-w-md drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]"
          >
            {SITE_CONFIG.heroSubheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-3"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-1.5 bg-[#E5B84B] hover:bg-[#C5A04D] text-[#171717] font-semibold text-[11px] tracking-[0.12em] uppercase w-[196px] sm:w-auto px-6 py-3 rounded-[3px] transition-colors whitespace-nowrap shrink-0"
            >
              Get Free Quote
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-1.5 border border-[#F8F6F0]/45 bg-[#141414]/55 hover:border-[#E5B84B] text-[#F8F6F0] font-semibold text-[11px] tracking-[0.12em] uppercase w-[196px] sm:w-auto px-6 py-3 rounded-[3px] transition-colors whitespace-nowrap shrink-0"
            >
              View Our Projects
            </a>
          </motion.div>
        </div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.4 }}
          className="hidden md:inline-flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase text-[#F8F6F0]/80 hover:text-[#E5B84B] transition-colors shrink-0 pb-1"
        >
          Scroll to explore
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
