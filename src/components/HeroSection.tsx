import { motion } from "motion/react";
import { ArrowDown, ArrowRight, MapPin, MessageCircle } from "lucide-react";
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
      className="relative bg-[#171717] pt-[64px] md:pt-[74px] pb-12 sm:pb-14 lg:pb-16 overflow-hidden border-b border-[#F8F6F0]/10"
    >
      {/* Subtle luxury warm gold radial ambiance behind hero composition */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(197,160,77,0.12),transparent_62%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-5 sm:px-8 pt-6 sm:pt-10 lg:pt-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Editorial Copy & CTAs */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] sm:tracking-[0.2em] text-[#C5A04D] uppercase mb-3.5 sm:mb-4"
            >
              {SITE_CONFIG.serviceIndicator}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-[#F8F6F0] font-medium leading-[1.08] tracking-tight text-balance whitespace-pre-line text-3xl sm:text-5xl lg:text-[3.35rem] xl:text-[3.85rem]"
            >
              {SITE_CONFIG.heroHeadline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-[17px] text-[#E8E3D8]/90 leading-relaxed max-w-xl"
            >
              {SITE_CONFIG.heroSubheading}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
            >
              <a
                href="#calculator"
                className="inline-flex items-center justify-center gap-2.5 bg-[#C5A04D] hover:bg-[#b5903f] text-[#171717] font-semibold text-sm px-6 py-3.5 transition-colors whitespace-nowrap shrink-0"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 border border-[#F8F6F0]/40 hover:border-[#C5A04D] text-[#F8F6F0] font-medium text-sm px-6 py-3.5 transition-colors whitespace-nowrap shrink-0"
              >
                Explore Our Work
              </a>

              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 text-[#E8E3D8] hover:text-[#C5A04D] text-sm font-medium px-2 py-2.5 sm:py-3 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Enquiry
              </a>
            </motion.div>
          </div>

          {/* Uncropped Panoramic Studio Reception Photograph (1919x820 exact ratio) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 order-1 lg:order-2"
          >
            <div className="bg-[#1e1c19] border border-[#C5A04D]/35 p-2 sm:p-3 shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
              <div className="relative w-full aspect-[1919/820] overflow-hidden bg-[#171717]">
                <SafeImage
                  src={SITE_CONFIG.heroImage}
                  alt="Disha Construction And Consultancy studio interior showcasing the golden skyline emblem"
                  className="w-full h-full object-cover object-center contrast-[1.06] brightness-[0.93] saturate-[0.78] sepia-[0.1]"
                  fallbackTitle={SITE_CONFIG.brandName}
                />
                {/* Soft edge vignette harmonizing the outer studio panels with Luxury Black & Metallic Gold */}
                <div
                  className="pointer-events-none absolute inset-0 shadow-[inset_0_0_48px_rgba(23,23,23,0.55)] bg-gradient-to-t from-[#171717]/35 via-transparent to-[#171717]/15"
                  aria-hidden="true"
                />
              </div>

              <div className="pt-2.5 sm:pt-3 px-1 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-[#E8E3D8]/75">
                <span className="font-medium text-[#F8F6F0]/90">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#C5A04D]">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{SITE_CONFIG.contact.officeAddress}</span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Hero Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-8 lg:mt-12 pt-5 border-t border-[#F8F6F0]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <p className="text-xs sm:text-[13px] text-[#E8E3D8]/80 max-w-2xl leading-relaxed">
            {SITE_CONFIG.brandName} · {SITE_CONFIG.businessCategories}
          </p>
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#F8F6F0]/75 hover:text-[#C5A04D] transition-colors shrink-0"
          >
            Scroll to explore
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
