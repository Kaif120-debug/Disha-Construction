import { useEffect, useState } from "react";
import { FileText, MessageCircle, X } from "lucide-react";
import { SERVICE_RATES_DATA, SITE_CONFIG, TERMS_CONDITIONS } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";

export function PricingSection() {
  const [termsOpen, setTermsOpen] = useState(false);

  useEffect(() => {
    if (!termsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTermsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [termsOpen]);

  return (
    <section id="pricing" className="py-8 sm:py-10 lg:py-12 bg-[#E8E3D8]/50 border-b border-[#171717]/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 mb-5">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-1">
              Transparent Rate Card
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.15] text-[#171717] text-balance">
              Design, Consultancy &amp; Construction Pricing.
            </h2>
          </div>
          <a
            href={buildWhatsAppUrl(
              `Hello ${SITE_CONFIG.brandName}, I visited your pricing section and would like to get a custom quotation for my project.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#171717] hover:bg-[#282828] text-[#F8F6F0] px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <MessageCircle className="w-4 h-4 text-[#C5A04D]" />
            Get Your Custom Quotation
          </a>
        </div>

        {/* Horizontal Transparent Rate Card (Mobile & Desktop horizontal table) */}
        <div className="bg-[#F8F6F0] border border-[#171717]/15 mb-4">
          <div className="overflow-x-auto thin-scrollbar">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#171717]/15 text-[11px] uppercase tracking-[0.12em] text-[#171717]/70 bg-[#E8E3D8]/35">
                  <th className="py-2.5 px-3.5 sm:px-5 font-semibold whitespace-nowrap">
                    Service Category
                  </th>
                  <th className="py-2.5 px-3.5 sm:px-5 font-semibold whitespace-nowrap">
                    Indicative Rate
                  </th>
                  <th className="py-2.5 px-3.5 sm:px-5 font-semibold whitespace-nowrap">Unit</th>
                  <th className="py-2.5 px-3.5 sm:px-5 font-semibold">Scope Summary</th>
                  <th className="py-2.5 px-3.5 sm:px-5 font-semibold text-right whitespace-nowrap">
                    Enquiry
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171717]/10 text-xs sm:text-[13px]">
                {SERVICE_RATES_DATA.map((item) => (
                  <tr key={item.id} className="hover:bg-[#E8E3D8]/35 transition-colors">
                    <td className="py-2.5 px-3.5 sm:px-5 font-medium text-[#171717] whitespace-nowrap">
                      {item.service}
                    </td>
                    <td className="py-2.5 px-3.5 sm:px-5 font-semibold text-[#171717] whitespace-nowrap tabular-nums">
                      {item.ratePlaceholder}
                    </td>
                    <td className="py-2.5 px-3.5 sm:px-5 text-[#282828]/75 whitespace-nowrap">
                      {item.unit}
                    </td>
                    <td className="py-2.5 px-3.5 sm:px-5 text-[#282828]/85 min-w-[220px]">
                      {item.scopeNote}
                    </td>
                    <td className="py-2.5 px-3.5 sm:px-5 text-right whitespace-nowrap">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello ${SITE_CONFIG.brandName}, please share your quotation for ${item.service} (${item.ratePlaceholder}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#171717] hover:text-[#C5A04D] underline underline-offset-4"
                      >
                        Enquire
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-4 sm:px-5 py-2.5 bg-[#E8E3D8]/45 border-t border-[#171717]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-[11px] sm:text-xs text-[#282828]/80 leading-relaxed">
              Plan designing: ₹6–₹12 / sq.ft. · Commercial plan: ₹10–₹12 / sq.ft. · 3D design:
              ₹10,000–₹20,000 (One Time).
            </span>
            <a
              href={buildWhatsAppUrl(
                `Hello ${SITE_CONFIG.brandName}, please share a custom quotation covering planning, 3D design, and construction.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] hover:text-[#C5A04D] transition-colors shrink-0 whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              Get Your Custom Quotation
            </a>
          </div>
        </div>

        {/* Terms & Conditions Trigger Strip */}
        <div className="bg-[#F8F6F0] border border-[#171717]/15 px-4 py-3 sm:px-6 sm:py-3.5 flex flex-row items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A04D]">
              Consultancy &amp; Project Policy
            </p>
            <p className="text-xs text-[#282828]/85 truncate sm:whitespace-normal">
              Review pricing terms, site visit charges, revisions, and scope guidelines.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setTermsOpen(true)}
            className="inline-flex items-center justify-center gap-1.5 bg-[#171717] hover:bg-[#282828] text-[#F8F6F0] text-xs font-semibold tracking-wider uppercase px-4 py-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#C5A04D]" />
            Terms &amp; Conditions
          </button>
        </div>
      </div>

      {/* Terms & Conditions Modal */}
      {termsOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pricing-terms-title"
          onClick={() => setTermsOpen(false)}
        >
          <div
            className="bg-[#F8F6F0] border border-[#171717]/20 max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#171717]/10">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A04D]">
                  Consultancy &amp; Project Policy
                </p>
                <h3 id="pricing-terms-title" className="font-serif text-2xl text-[#171717] mt-1">
                  {TERMS_CONDITIONS.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setTermsOpen(false)}
                aria-label="Close terms and conditions"
                className="p-1.5 text-[#171717] hover:text-[#C5A04D] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ol className="space-y-3.5 mt-5 text-sm text-[#282828]">
              {TERMS_CONDITIONS.items.map((term, i) => (
                <li key={term.label} className="flex items-start gap-3">
                  <span className="text-xs font-semibold text-[#C5A04D] tabular-nums mt-0.5 shrink-0">
                    {String(i + 1).padStart(2, "0")}.
                  </span>
                  <div>
                    <span className="font-semibold text-[#171717]">{term.label}: </span>
                    <span className="text-[#282828]/85 leading-relaxed">{term.detail}</span>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-6 pt-4 border-t border-[#171717]/10 text-xs text-[#282828]/75">
              {TERMS_CONDITIONS.note}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
