import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "../config/siteConfig";
import { SafeImage } from "./ArchitecturalVisuals";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative bg-[#171717] pt-16 md:pt-[72px] md:min-h-[680px] lg:min-h-[750px] flex flex-col justify-end pb-7 sm:pb-9 lg:pb-11 overflow-hidden border-b border-[#F8F6F0]/10"
    >
      {/* Mobile Background Studio Photograph: full unobstructed view below header with smooth dark fade */}
      <div className="md:hidden relative w-full aspect-[1919/820] overflow-hidden">
        <SafeImage
          src={SITE_CONFIG.heroImage}
          alt="Disha Construction And Consultancy studio interior showcasing the golden skyline emblem"
          className="w-full h-full object-cover object-center brightness-[0.95] contrast-[1.03] saturate-[0.92]"
          fallbackTitle={SITE_CONFIG.brandName}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#171717] via-[#171717]/60 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Desktop Background Studio Photograph: unobstructed upper wall, gentle dark lower scrim for text legibility */}
      <motion.div
        initial={{ scale: 1.02, opacity: 0.94 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="hidden md:block absolute md:top-[72px] inset-x-0 bottom-0 overflow-hidden"
      >
        <SafeImage
          src={SITE_CONFIG.heroImage}
          alt="Disha Construction And Consultancy studio interior showcasing the golden skyline emblem"
          className="w-full h-full object-cover object-center brightness-[0.93] contrast-[1.03] saturate-[0.92]"
          fallbackTitle={SITE_CONFIG.brandName}
        />

        <div
          className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#171717]/95 via-[#171717]/72 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-y-0 left-0 w-[56%] bg-gradient-to-r from-[#171717]/65 via-[#171717]/25 to-transparent"
          aria-hidden="true"
        />
      </motion.div>

      {/* Foreground Copy & Shortened Buttons */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-5 sm:px-8 pt-3.5 md:pt-0 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-md">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-[9px] sm:text-[10px] font-semibold tracking-[0.16em] text-[#E5B84B] uppercase mb-1.5"
          >
            {SITE_CONFIG.serviceIndicator}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif font-medium leading-[1.15] tracking-tight text-balance text-[1.2rem] sm:text-[1.5rem] lg:text-[1.85rem] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
          >
            <span className="block text-[#F8F6F0]">{SITE_CONFIG.heroHeadlineWhite}</span>
            <span className="block text-[#E5B84B] mt-0.5">{SITE_CONFIG.heroHeadlineGold}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 text-[11px] sm:text-xs text-[#F8F6F0]/85 leading-relaxed max-w-sm"
          >
            {SITE_CONFIG.heroSubheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3.5 sm:mt-4 flex flex-wrap items-center gap-2"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-1.5 bg-[#E5B84B] hover:bg-[#C5A04D] text-[#171717] font-semibold text-[10px] sm:text-[11px] tracking-[0.1em] uppercase px-3.5 sm:px-4 py-2 transition-colors whitespace-nowrap shrink-0"
            >
              Get Free Quote
              <ArrowRight className="w-3 h-3" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-1.5 border border-[#F8F6F0]/50 bg-[#171717]/65 hover:border-[#E5B84B] text-[#F8F6F0] font-semibold text-[10px] sm:text-[11px] tracking-[0.1em] uppercase px-3.5 sm:px-4 py-2 transition-colors whitespace-nowrap shrink-0"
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
