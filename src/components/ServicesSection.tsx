import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, MessageCircle, X } from "lucide-react";
import { SERVICES_DATA, ServiceItem, SITE_CONFIG } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { ArchitecturalDiagram, SafeImage } from "./ArchitecturalVisuals";

export function ServicesSection() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="py-16 sm:py-24 lg:py-32 bg-[#E8E3D8]/50 border-b border-[#171717]/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-3">
              Our Services
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.15] text-[#171717] text-balance">
              Architectural Planning, Design &amp; Construction Services.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#282828]/85 max-w-md leading-relaxed">
            Eight specialized services—House Plan, Interior, Exterior, Premium Villas, Architecture,
            Vastu Consultant, Turnkey Project, and Map Approval—led by Er. Imtiyaz Ahmad, M.Tech
            (Structural Engineer).
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service, idx) => {
            const serviceWhatsAppUrl = buildWhatsAppUrl(
              `Hello ${SITE_CONFIG.brandName}, I visited your website and would like to enquire about your ${service.title} service.`
            );

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: (idx % 3) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group bg-[#F8F6F0] border border-[#171717]/10 flex flex-col justify-between transition-colors hover:border-[#C5A04D]/70"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8E3D8]">
                    {service.image ? (
                      <SafeImage
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        fallbackTitle={service.title}
                      />
                    ) : (
                      <ArchitecturalDiagram
                        type={service.diagramType || "architectural"}
                        label={`${service.index}. ${service.title}`}
                        className="w-full h-full"
                      />
                    )}
                  </div>

                  <div className="p-5 pb-4">
                    <div className="flex items-baseline justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold tracking-widest text-[#C5A04D] tabular-nums">
                        SERVICE {service.index}
                      </span>
                      <span className="text-[11px] text-[#282828]/65">Disha Consultancy</span>
                    </div>

                    <h3 className="font-serif text-xl text-[#171717] mb-2">{service.title}</h3>
                    <p className="text-[13px] text-[#282828]/85 leading-relaxed mb-3 line-clamp-4">
                      {service.description}
                    </p>

                    {service.philosophyText && (
                      <p className="text-xs italic text-[#171717] bg-[#E8E3D8]/65 border-l-2 border-[#C5A04D] px-3 py-2 mb-4 leading-snug">
                        “{service.philosophyText}”
                      </p>
                    )}

                    <div className="pt-3.5 border-t border-[#171717]/10">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171717]/60 mb-2">
                        Service Scope
                      </p>
                      <ul className="grid grid-cols-1 gap-1.5 text-[13px] text-[#282828]">
                        {service.deliverables.slice(0, 6).map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span
                              className="w-1 h-1 bg-[#C5A04D] shrink-0 mt-2"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      {service.deliverables.length > 6 && (
                        <button
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className="mt-2.5 text-[11px] font-semibold text-[#C5A04D] hover:text-[#171717] transition-colors cursor-pointer"
                        >
                          + {service.deliverables.length - 6} more scope items · View all
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-5 py-4 border-t border-[#171717]/10 flex flex-wrap items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] hover:text-[#C5A04D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Explore Service
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={serviceWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171717] border border-[#171717]/20 hover:border-[#171717] hover:bg-[#171717] hover:text-[#F8F6F0] px-2.5 py-1.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp Enquiry
                  </a>
                </div>
              </motion.article>
            );
          })}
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
                <div className="bg-[#171717] text-[#F8F6F0] p-5 border-l-4 border-[#C5A04D]">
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
