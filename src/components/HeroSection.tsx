import { motion } from "motion/react";
import { ArrowDown, ArrowRight, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { SafeImage } from "./ArchitecturalVisuals";

export function HeroSection() {
  const whatsappHeroUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I visited your website and would like to enquire about your architectural and construction services.`
  );

  return (
    <section
      id="home"
      className="relative bg-[#171717] pt-16 md:pt-[72px] md:min-h-[640px] lg:min-h-[700px] flex items-end pb-10 sm:pb-14 lg:pb-16 overflow-hidden border-b border-[#F8F6F0]/10"
    >
      {/* Mobile Background Studio Photograph: proportional uncropped frame blended seamlessly behind text */}
      <div className="md:hidden absolute top-16 inset-x-0 overflow-hidden pointer-events-none">
        <div className="relative w-full aspect-[1919/820]">
          <SafeImage
            src={SITE_CONFIG.heroImage}
            alt="Disha Construction And Consultancy studio interior showcasing the golden skyline emblem"
            className="w-full h-full object-cover object-center contrast-[1.06] brightness-[0.78] saturate-[0.75] sepia-[0.1]"
            fallbackTitle={SITE_CONFIG.brandName}
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#171717]/45 via-[#171717]/65 to-[#171717]"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Desktop Background Studio Photograph positioned cleanly below the fixed header */}
      <motion.div
        initial={{ scale: 1.03, opacity: 0.9 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="hidden md:block absolute md:top-[72px] inset-x-0 bottom-0 overflow-hidden"
      >
        <SafeImage
          src={SITE_CONFIG.heroImage}
          alt="Disha Construction And Consultancy studio interior showcasing the golden skyline emblem"
          className="w-full h-full object-cover object-center contrast-[1.06] brightness-[0.84] saturate-[0.76] sepia-[0.1]"
          fallbackTitle={SITE_CONFIG.brandName}
        />

        {/* Atmospheric contrast scrims: strong luxury black behind left/bottom text, clearer reveal toward right */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#171717]/95 via-[#171717]/68 to-[#171717]/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/45 to-[#171717]/25"
          aria-hidden="true"
        />
      </motion.div>

      {/* Foreground Copy & CTAs sitting cleanly in front of the background photo */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-5 sm:px-8 pt-10 sm:pt-14 lg:pt-20">
        <div className="max-w-xl lg:max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[10.5px] sm:text-[13px] font-semibold tracking-[0.16em] sm:tracking-[0.22em] text-[#C5A04D] uppercase mb-3 sm:mb-4"
          >
            {SITE_CONFIG.serviceIndicator}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[#F8F6F0] font-medium leading-[1.08] tracking-tight text-balance whitespace-pre-line text-[2rem] sm:text-5xl lg:text-[4rem] drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
          >
            {SITE_CONFIG.heroHeadline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3.5 sm:mt-5 text-sm sm:text-lg text-[#F8F6F0]/90 leading-relaxed max-w-xl"
          >
            {SITE_CONFIG.heroSubheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-4"
          >
            <a
              href="#calculator"
              className="inline-flex items-center justify-center gap-2.5 bg-[#C5A04D] hover:bg-[#b5903f] text-[#171717] font-semibold text-sm px-6 sm:px-7 py-3 sm:py-3.5 transition-colors whitespace-nowrap shrink-0"
            >
              Start Your Project
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 border border-[#F8F6F0]/55 bg-[#171717]/50 hover:border-[#C5A04D] text-[#F8F6F0] font-medium text-sm px-6 sm:px-7 py-3 sm:py-3.5 transition-colors whitespace-nowrap shrink-0"
            >
              Explore Our Work
            </a>

            <a
              href={whatsappHeroUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-[#F8F6F0]/90 hover:text-[#C5A04D] text-sm font-medium px-3 py-2 sm:py-3.5 transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Enquiry
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-7 sm:mt-10 pt-4 sm:pt-5 border-t border-[#F8F6F0]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pr-14 sm:pr-0"
        >
          <p className="text-[11.5px] sm:text-[13px] text-[#E8E3D8]/85 max-w-2xl leading-relaxed">
            {SITE_CONFIG.brandName} · {SITE_CONFIG.businessCategories}
          </p>
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[#F8F6F0]/80 hover:text-[#C5A04D] transition-colors shrink-0"
          >
            Scroll to explore
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
