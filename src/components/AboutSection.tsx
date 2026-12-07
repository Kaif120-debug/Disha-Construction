import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { OPENING_GALLERY, SITE_CONFIG } from "../config/siteConfig";
import { SafeImage } from "./ArchitecturalVisuals";

const ABOUT_HIGHLIGHTS = [
  {
    label: "Architectural Planning",
    text: "Architectural Planning focuses on creating well-designed, functional, and aesthetically pleasing spaces. We transform your vision into thoughtfully planned architectural layouts. Every design balances space utilization, comfort, and modern aesthetics. Creating smart, elegant, and timeless spaces tailored to your lifestyle.",
  },
  {
    label: "Interior & Exterior Design Solutions",
    text: "We create modern, elegant, and premium interiors tailored to your lifestyle. From luxury wardrobes and false ceilings to designer lighting and sophisticated colour combinations. Our designs focus on premium finishes, perfect lighting, and aesthetic detailing. Transforming every space into a stylish, comfortable, and luxurious environment.",
  },
  {
    label: "Client-Focused Approach",
    text: "We believe every project begins with understanding our clients' vision, needs, and expectations. We prioritize transparent communication, personalized solutions, and thoughtful planning. Every detail is carefully considered to ensure quality, functionality, and satisfaction. Your vision inspires our design, and your satisfaction defines our success.",
  },
  {
    label: "Complete Project Assistance",
    text: "We provide comprehensive support throughout every stage of your construction journey. From Vastu-compliant planning and detailed cost estimation to building plan approval assistance and construction guidance. Our approach ensures seamless coordination, professional expertise, and efficient project management. Delivering a smooth, reliable, and hassle-free experience from concept to completion.",
  },
];

export function AboutSection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % OPENING_GALLERY.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + OPENING_GALLERY.length) % OPENING_GALLERY.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx]);

  const activePhoto = lightboxIdx !== null ? OPENING_GALLERY[lightboxIdx] : null;

  return (
    <section id="about" className="py-16 sm:py-24 lg:py-32 bg-[#F8F6F0] border-b border-[#171717]/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left editorial column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/assets/disha-logo.png"
                  alt="Disha Construction And Consultancy logo"
                  className="h-9 sm:h-11 w-auto object-contain shrink-0"
                />
                <p className="text-[11px] sm:text-xs font-semibold tracking-[0.14em] sm:tracking-[0.18em] uppercase text-[#C5A04D]">
                  About {SITE_CONFIG.brandName}
                </p>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.15] text-[#171717] text-balance">
                {SITE_CONFIG.aboutHeading}
              </h2>
              <p className="mt-6 text-base text-[#282828] leading-relaxed max-w-xl">
                {SITE_CONFIG.aboutDescription}
              </p>
            </div>

            <div className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-6 pt-8 border-t border-[#171717]/10">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item.label}>
                  <h3 className="font-serif text-lg font-medium text-[#171717] mb-1.5">
                    {item.label}
                  </h3>
                  <p className="text-sm text-[#282828]/85 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>

            {/* Only render verified stats if actual company metrics are populated */}
            {SITE_CONFIG.companyStats.length > 0 && (
              <div className="mt-10 pt-8 border-t border-[#171717]/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
                {SITE_CONFIG.companyStats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-serif text-2xl text-[#171717] tabular-nums">{stat.value}</div>
                    <div className="text-xs text-[#282828]/75 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-9">
              <a
                href="#process"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717] hover:text-[#C5A04D] transition-colors border-b border-[#171717] hover:border-[#C5A04D] pb-1"
              >
                Explore our 10-stage work process
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right architectural imagery column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="relative flex-1 min-h-[260px] sm:min-h-[380px] lg:min-h-full overflow-hidden bg-[#E8E3D8]">
              <SafeImage
                src={SITE_CONFIG.aboutImage}
                alt="Architectural courtyard study representing Disha Construction And Consultancy"
                className="w-full h-full object-cover"
                fallbackTitle={SITE_CONFIG.brandName}
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#282828]/75">
              <span>{SITE_CONFIG.serviceIndicator}</span>
              <span>{SITE_CONFIG.shortBrandName}</span>
            </div>
          </motion.div>
        </div>

        {/* Studio Opening & Inauguration Sub-section */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 pt-16 border-t border-[#171717]/15"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-2.5">
                Studio Opening &amp; Inauguration
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#171717] text-balance">
                Welcoming Purnia to Our New Architectural &amp; Consultancy Office.
              </h3>
            </div>
            <p className="text-sm text-[#282828]/85 max-w-md leading-relaxed flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#C5A04D] shrink-0 mt-0.5" />
              <span>
                Visit our newly inaugurated studio at {SITE_CONFIG.contact.officeAddress} for
                in-person house planning, 3D elevation previews, and Vastu consultations.
              </span>
            </p>
          </div>

          {/* 12-Photo Tonal-Harmonized Editorial Opening Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {OPENING_GALLERY.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group flex flex-col justify-between overflow-hidden border border-[#171717]/15 bg-[#171717] text-left cursor-pointer transition-colors hover:border-[#C5A04D]"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#171717]">
                  {/* Warm lighting & contrast color grading harmonized with cream/black/gold theme */}
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className={`w-full h-full object-cover ${
                      photo.objectPosition || "object-center"
                    } contrast-[1.06] brightness-[0.96] saturate-[0.86] sepia-[0.06] transition-all duration-700 group-hover:scale-[1.03] group-hover:contrast-[1.09] group-hover:saturate-[0.94]`}
                  />

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#171717]/35 via-transparent to-[#C5A04D]/8 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                <div className="p-4 flex items-start justify-between gap-3 bg-[#171717] border-t border-[#F8F6F0]/10 flex-1 w-full">
                  <p className="text-xs text-[#E8E3D8]/90 leading-relaxed">{photo.caption}</p>
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-[#C5A04D] shrink-0 mt-0.5">
                    View
                  </span>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Inauguration Gallery Lightbox */}
      {activePhoto && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#171717] border border-[#C5A04D]/35 p-3 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 px-1">
              <p className="text-xs sm:text-sm font-medium text-[#F8F6F0]">
                {activePhoto.caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photo viewer"
                className="p-1.5 text-[#E8E3D8] hover:text-[#C5A04D] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#171717] max-h-[75vh] flex items-center justify-center overflow-hidden">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto object-contain contrast-[1.06] brightness-[0.98] saturate-[0.88] sepia-[0.06]"
              />
            </div>

            <div className="pt-3 px-1 flex items-center justify-between text-xs text-[#E8E3D8]/75">
              <span className="tabular-nums">
                Photo {lightboxIdx + 1} of {OPENING_GALLERY.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + OPENING_GALLERY.length) % OPENING_GALLERY.length
                    )
                  }
                  aria-label="Previous opening photo"
                  className="inline-flex items-center gap-1 border border-[#F8F6F0]/20 hover:border-[#C5A04D] px-3 py-1.5 text-[#F8F6F0] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % OPENING_GALLERY.length)}
                  aria-label="Next opening photo"
                  className="inline-flex items-center gap-1 border border-[#F8F6F0]/20 hover:border-[#C5A04D] px-3 py-1.5 text-[#F8F6F0] transition-colors cursor-pointer"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
