import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, MessageCircle, X } from "lucide-react";
import { SERVICES_DATA, ServiceItem, SITE_CONFIG } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { ArchitecturalDiagram, SafeImage } from "./ArchitecturalVisuals";

export function ServicesSection() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="py-8 sm:py-10 lg:py-12 bg-[#E8E3D8]/50 border-b border-[#171717]/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 mb-5 sm:mb-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-1">
              Our Services
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.15] text-[#171717] text-balance">
              Architectural Planning, Design &amp; Construction Services.
            </h2>
          </div>
          <p className="text-xs text-[#282828]/85 max-w-md leading-relaxed">
            Led by Er. Imtiyaz Ahmad, M.Tech (Structural Engineer) · Click any box for full scope
            <span className="lg:hidden"> · Swipe horizontally</span>.
          </p>
        </div>

        {/* Horizontal scroll carousel on phone/tablet, crisp 4-column box grid on desktop */}
        <div className="flex lg:grid lg:grid-cols-4 gap-3 lg:gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-2 lg:pb-0 thin-scrollbar">
          {SERVICES_DATA.map((service, idx) => (
            <motion.button
              key={service.id}
              type="button"
              onClick={() => setSelectedService(service)}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                duration: 0.35,
                delay: (idx % 4) * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group w-[235px] sm:w-[255px] lg:w-auto shrink-0 snap-start text-left bg-[#F8F6F0] border border-[#171717]/12 hover:border-[#C5A04D] p-4 flex flex-col justify-between transition-colors cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[#171717]/10">
                  <span className="text-xs font-semibold tracking-widest text-[#C5A04D] tabular-nums">
                    {service.index}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#171717]/50 group-hover:text-[#C5A04D] group-hover:translate-x-0.5 transition-all" />
                </div>

                <h3 className="font-serif text-base sm:text-[17px] font-medium text-[#171717] group-hover:text-[#C5A04D] transition-colors leading-snug">
                  {service.title}
                </h3>

                <p className="mt-1.5 text-xs text-[#282828]/80 leading-relaxed line-clamp-2">
                  {service.description}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-[#171717]/8 flex items-center justify-between text-[11px] font-semibold text-[#171717]">
                <span className="tabular-nums text-[#282828]/70">
                  {service.deliverables.length} Deliverables
                </span>
                <span className="text-[#C5A04D] group-hover:underline whitespace-nowrap">
                  View Scope
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Detailed Service Scope Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-[#F8F6F0] max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#171717]/15 p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#171717]/10">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C5A04D]">
                  Service {selectedService.index} · {SITE_CONFIG.shortBrandName}
                </p>
                <h3
                  id="service-modal-title"
                  className="font-serif text-2xl sm:text-3xl text-[#171717] mt-1"
                >
                  {selectedService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="p-2 text-[#171717] hover:text-[#C5A04D] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {selectedService.image && (
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#E8E3D8] border border-[#171717]/10">
                  <SafeImage
                    src={selectedService.image}
                    alt={selectedService.title}
                    className="w-full h-full object-cover"
                    fallbackTitle={selectedService.title}
                  />
                </div>
              )}

              {!selectedService.image && selectedService.diagramType && (
                <div className="aspect-[16/9] w-full overflow-hidden border border-[#171717]/10">
                  <ArchitecturalDiagram
                    type={selectedService.diagramType}
                    label={`${selectedService.index}. ${selectedService.title}`}
                    className="w-full h-full"
                  />
                </div>
              )}

              <div className="space-y-3">
                <p className="text-base text-[#282828] leading-relaxed">
                  {selectedService.detailedScope.overview}
                </p>
                {selectedService.secondaryDescription && (
                  <p className="text-sm sm:text-base text-[#282828]/85 leading-relaxed">
                    {selectedService.secondaryDescription}
                  </p>
                )}
              </div>

              {selectedService.philosophyText && (
                <div className="bg-[#171717] text-[#F8F6F0] p-5 border border-[#C5A04D]/45">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A04D] mb-1.5">
                    {selectedService.philosophyLabel || "Our Design Philosophy"}
                  </p>
                  <p className="font-serif text-lg sm:text-xl leading-snug text-[#F8F6F0]">
                    {selectedService.philosophyText}
                  </p>
                  {selectedService.promiseTagline && (
                    <p className="mt-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#C5A04D]">
                      {selectedService.promiseTagline}
                    </p>
                  )}
                </div>
              )}

              <div>
                <h4 className="font-serif text-lg text-[#171717] mb-3">Complete Service Scope</h4>
                <div className="grid sm:grid-cols-2 gap-2.5 text-sm text-[#282828]">
                  {selectedService.deliverables.map((d) => (
                    <div key={d} className="flex items-start gap-2 py-1">
                      <Check className="w-4 h-4 text-[#C5A04D] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#171717]/10">
                <h4 className="font-serif text-lg text-[#171717] mb-3">Consultancy Approach</h4>
                <ul className="space-y-2.5 text-sm text-[#282828]/90">
                  {selectedService.detailedScope.standards.map((std) => (
                    <li key={std} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#C5A04D] mt-2 shrink-0" />
                      <span>{std}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-[#282828]/80 bg-[#E8E3D8]/65 px-4 py-3">
                {selectedService.detailedScope.timelineNote}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${SITE_CONFIG.brandName}, I viewed your ${selectedService.title} service and would like to enquire about my project.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#171717] text-[#F8F6F0] hover:bg-[#282828] text-sm font-medium px-6 py-3 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A04D]" />
                  Enquire About {selectedService.title} on WhatsApp
                </a>
                <a
                  href="#contact"
                  onClick={() => setSelectedService(null)}
                  className="inline-flex items-center gap-2 border border-[#171717]/25 hover:border-[#171717] text-[#171717] text-sm font-medium px-6 py-3 transition-colors"
                >
                  Request Custom Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
