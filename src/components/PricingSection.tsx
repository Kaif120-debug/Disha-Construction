import { MessageCircle } from "lucide-react";
import { SERVICE_RATES_DATA, SITE_CONFIG, TERMS_CONDITIONS } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";

export function PricingSection() {
  return (
    <section id="pricing" className="py-16 sm:py-24 lg:py-32 bg-[#E8E3D8]/50 border-b border-[#171717]/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-3">
              Transparent Rate Card
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.15] text-[#171717] text-balance">
              Design, Consultancy &amp; Construction Pricing.
            </h2>
          </div>
          <a
            href={buildWhatsAppUrl(
              `Hello ${SITE_CONFIG.brandName}, I visited your pricing section and would like to get a custom quotation for my project.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#171717] hover:bg-[#282828] text-[#F8F6F0] px-6 py-3.5 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <MessageCircle className="w-4 h-4 text-[#C5A04D]" />
            Get Your Custom Quotation
          </a>
        </div>

        {/* Disha Service & Design Rate List */}
        <div className="bg-[#F8F6F0] border border-[#171717]/15 mb-12">
          {/* Mobile Stacked Cards */}
          <div className="md:hidden divide-y divide-[#171717]/10">
            {SERVICE_RATES_DATA.map((item) => (
              <div key={item.id} className="p-5 space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-lg text-[#171717] leading-snug">{item.service}</h3>
                  <span className="text-xs font-semibold text-[#C5A04D] shrink-0">{item.unit}</span>
                </div>
                <p className="text-xs text-[#282828]/85 leading-relaxed">{item.scopeNote}</p>
                <div className="pt-2 flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-[#171717] tabular-nums">
                    {item.ratePlaceholder}
                  </span>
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
                </div>
              </div>
            ))}
          </div>

          {/* Desktop / Tablet Rate Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#171717]/15 text-[11px] uppercase tracking-[0.14em] text-[#171717]/65">
                  <th className="py-4 px-6 font-semibold">Service / Rate Category</th>
                  <th className="py-4 px-6 font-semibold">Scope Summary</th>
                  <th className="py-4 px-6 font-semibold">Unit</th>
                  <th className="py-4 px-6 font-semibold text-right">Indicative Rate</th>
                  <th className="py-4 px-6 font-semibold text-right">Enquiry</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171717]/10 text-sm">
                {SERVICE_RATES_DATA.map((item) => (
                  <tr key={item.id} className="hover:bg-[#E8E3D8]/35 transition-colors">
                    <td className="py-4 px-6 font-medium text-[#171717] whitespace-nowrap">
                      {item.service}
                    </td>
                    <td className="py-4 px-6 text-[#282828]/85 min-w-[260px]">{item.scopeNote}</td>
                    <td className="py-4 px-6 text-[#282828]/75 whitespace-nowrap">{item.unit}</td>
                    <td className="py-4 px-6 font-semibold text-[#171717] text-right whitespace-nowrap tabular-nums">
                      {item.ratePlaceholder}
                    </td>
                    <td className="py-4 px-6 text-right whitespace-nowrap">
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

          <div className="px-5 sm:px-6 py-4 bg-[#E8E3D8]/45 border-t border-[#171717]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs text-[#282828]/80 leading-relaxed">
              Plan designing charges: ₹6–₹12 / sq.ft. · Commercial plan charges: ₹10–₹12 / sq.ft. ·
              3D design charges: ₹10,000–₹20,000 (One Time). Contact us for tailored construction &amp;
              interior quotes.
            </span>
            <a
              href={buildWhatsAppUrl(
                `Hello ${SITE_CONFIG.brandName}, please share a custom quotation covering planning, 3D design, and construction.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#171717] hover:text-[#C5A04D] transition-colors shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              Get Your Custom Quotation
            </a>
          </div>
        </div>

        {/* Terms & Conditions */}
        <div className="bg-[#F8F6F0] border border-[#171717]/15 p-5 sm:p-10">
          <div className="pb-5 border-b border-[#171717]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A04D]">
                Consultancy &amp; Project Policy
              </p>
              <h3 className="font-serif text-2xl text-[#171717] mt-1">{TERMS_CONDITIONS.title}</h3>
            </div>
            <span className="text-xs text-[#282828]/70">Purnia &amp; Surrounding Locations</span>
          </div>

          <ol className="grid md:grid-cols-2 gap-x-10 gap-y-5 mt-6 text-sm text-[#282828]">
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

          <p className="mt-6 pt-5 border-t border-[#171717]/10 text-xs text-[#282828]/75">
            {TERMS_CONDITIONS.note}
          </p>
        </div>
      </div>
    </section>
  );
}
