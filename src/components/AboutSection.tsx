import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { OPENING_GALLERY, SITE_CONFIG } from "../config/siteConfig";
import { SafeImage } from "./ArchitecturalVisuals";

const ABOUT_HIGHLIGHTS = [
  {
    label: "Architectural Planning",
    text: "Thoughtfully planned layouts balancing space efficiency, light, and modern style.",
  },
  {
    label: "Interior & Exterior Solutions",
    text: "Premium finishes, false ceilings, lighting, and custom exteriors crafted for everyday comfort.",
  },
  {
    label: "Client-Focused Approach",
    text: "Transparent communication and tailored planning built around your vision and lifestyle.",
  },
  {
    label: "Complete Project Assistance",
    text: "Seamless support from Vastu planning and cost estimation to map approvals and construction.",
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
  const marqueePhotos = [...OPENING_GALLERY, ...OPENING_GALLERY];

  return (
    <section id="about" className="py-8 sm:py-10 lg:py-12 bg-[#F8F6F0] border-b border-[#171717]/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Left compact editorial column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <img
                  src="/assets/disha-logo.png"
                  alt="Disha Construction And Consultancy logo"
                  className="h-7 sm:h-8 w-auto object-contain shrink-0"
                />
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C5A04D]">
                  About {SITE_CONFIG.shortBrandName}
                </p>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.15] text-[#171717] text-balance">
                {SITE_CONFIG.aboutHeading}
              </h2>
              <p className="mt-2.5 text-xs sm:text-sm text-[#282828]/90 leading-relaxed max-w-xl">
                {SITE_CONFIG.aboutDescription}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-3 pt-4 border-t border-[#171717]/10">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item.label}>
                  <h3 className="font-serif text-sm sm:text-base font-medium text-[#171717] mb-0.5">
                    {item.label}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#282828]/80 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            {SITE_CONFIG.companyStats.length > 0 && (
              <div className="mt-4 pt-4 border-t border-[#171717]/10 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {SITE_CONFIG.companyStats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-serif text-lg sm:text-xl text-[#171717] tabular-nums">
                      {stat.value}
                    </div>
                    <div className="text-xs text-[#282828]/75 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4">
              <a
                href="#process"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] hover:text-[#C5A04D] transition-colors border-b border-[#171717] hover:border-[#C5A04D] pb-0.5"
              >
                Explore our 10-stage work process
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right architectural imagery column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative h-[190px] sm:h-[230px] lg:flex-1 lg:h-full overflow-hidden bg-[#E8E3D8]">
              <SafeImage
                src={SITE_CONFIG.aboutImage}
                alt="Architectural courtyard study representing Disha Construction And Consultancy"
                className="w-full h-full object-cover"
                fallbackTitle={SITE_CONFIG.brandName}
              />
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#282828]/75">
              <span>{SITE_CONFIG.serviceIndicator}</span>
              <span>{SITE_CONFIG.shortBrandName}</span>
            </div>
          </motion.div>
        </div>

        {/* Studio Opening & Inauguration: Single Continuous Right-to-Left Auto-Scrolling Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 pt-6 border-t border-[#171717]/15"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-0.5">
                Studio Opening &amp; Inauguration
              </p>
              <h3 className="font-serif text-lg sm:text-xl text-[#171717]">
                Our Grand Opening in Purnia
              </h3>
            </div>
            <p className="text-xs text-[#282828]/80 max-w-md flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C5A04D] shrink-0" />
              <span className="truncate sm:whitespace-normal">{SITE_CONFIG.contact.officeAddress}</span>
            </p>
          </div>

          <div
            className="studio-marquee-wrap relative overflow-hidden"
            aria-label="Studio opening photographs scrolling continuously"
          >
            <div className="studio-marquee-track gap-3.5">
              {marqueePhotos.map((photo, idx) => {
                const realIdx = idx % OPENING_GALLERY.length;
                return (
                  <button
                    key={`${photo.id}-${idx}`}
                    type="button"
                    onClick={() => setLightboxIdx(realIdx)}
                    className="group w-[240px] sm:w-[270px] shrink-0 flex flex-col overflow-hidden border border-[#171717]/15 bg-[#171717] text-left cursor-pointer transition-colors hover:border-[#C5A04D]"
                  >
                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#171717]">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className={`w-full h-full object-cover ${
                          photo.objectPosition || "object-center"
                        } contrast-[1.06] brightness-[0.96] saturate-[0.86] sepia-[0.06] transition-transform duration-500 group-hover:scale-[1.03]`}
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#171717]/30 via-transparent to-[#C5A04D]/8 pointer-events-none"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="p-3 bg-[#171717] border-t border-[#F8F6F0]/10 flex items-center justify-between gap-2 w-full">
                      <p className="text-[11px] text-[#E8E3D8]/90 leading-snug line-clamp-2">
                        {photo.caption}
                      </p>
                      <span className="text-[10px] font-semibold tracking-wider uppercase text-[#C5A04D] shrink-0">
                        View
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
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
