import { useState } from "react";
import { Facebook, Instagram, MessageCircle, X } from "lucide-react";
import { SERVICES_DATA, SITE_CONFIG, TERMS_CONDITIONS } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";

export function Footer() {
  const [legalDoc, setLegalDoc] = useState<"privacy" | "terms" | null>(null);

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#projects" },
    { label: "Pricing & Rates", href: "#pricing" },
    { label: "Cost Estimator", href: "#calculator" },
    { label: "Our Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ];

  const showcaseCategories = [
    { label: "House Plans", href: "#projects" },
    { label: "Architectural Designs", href: "#projects" },
    { label: "3D Elevations", href: "#projects" },
    { label: "Interior Designs", href: "#projects" },
    { label: "Exterior Designs", href: "#projects" },
    { label: "Construction Projects", href: "#projects" },
  ];

  return (
    <footer className="bg-[#171717] text-[#F8F6F0] pt-10 sm:pt-12 pb-16 sm:pb-8 border-t border-[#F8F6F0]/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-[#F8F6F0]/15">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4 space-y-3.5">
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src="/assets/disha-logo.png"
                alt="Disha Construction And Consultancy logo"
                className="h-10 sm:h-12 w-auto object-contain shrink-0 drop-shadow-[0_1px_6px_rgba(248,246,240,0.35)]"
              />
              <span className="font-serif text-lg sm:text-2xl font-semibold text-[#F8F6F0] leading-tight">
                {SITE_CONFIG.brandName}
              </span>
            </a>
            <p className="text-xs tracking-[0.16em] uppercase text-[#C5A04D]">
              {SITE_CONFIG.serviceIndicator}
            </p>
            <p className="text-sm text-[#E8E3D8]/75 leading-relaxed max-w-sm">
              {SITE_CONFIG.businessCategories}. Focused on thoughtful house planning, architectural
              designing, Vastu consultancy, interiors, exteriors, and construction.
            </p>

            {/* Social Media Integration */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.contact.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Disha Construction And Consultancy on Facebook"
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#F8F6F0]/20 hover:border-[#C5A04D] text-xs font-medium text-[#E8E3D8] hover:text-[#C5A04D] transition-colors"
              >
                <Facebook className="w-4 h-4" />
                Facebook
              </a>

              {SITE_CONFIG.contact.socials.instagram ? (
                <a
                  href={SITE_CONFIG.contact.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Disha Construction And Consultancy on Instagram"
                  className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#F8F6F0]/20 hover:border-[#C5A04D] text-xs font-medium text-[#E8E3D8] hover:text-[#C5A04D] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  Instagram
                </a>
              ) : (
                <a
                  href="#connect"
                  aria-label="Scan Disha Construction And Consultancy Instagram QR code"
                  className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#F8F6F0]/20 hover:border-[#C5A04D] text-xs font-medium text-[#E8E3D8] hover:text-[#C5A04D] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  Instagram QR
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base text-[#F8F6F0] mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-[#E8E3D8]/75">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-[#C5A04D] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base text-[#F8F6F0] mb-4">Services</h3>
            <ul className="space-y-2.5 text-sm text-[#E8E3D8]/75">
              {SERVICES_DATA.map((svc) => (
                <li key={svc.id}>
                  <a href="#services" className="hover:text-[#C5A04D] transition-colors">
                    {svc.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Portfolio Categories */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base text-[#F8F6F0] mb-4">Portfolio</h3>
            <ul className="space-y-2.5 text-sm text-[#E8E3D8]/75">
              {showcaseCategories.map((cat) => (
                <li key={cat.label}>
                  <a href={cat.href} className="hover:text-[#C5A04D] transition-colors">
                    {cat.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & WhatsApp CTA */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-base text-[#F8F6F0]">Consultancy Desk</h3>
            <div className="space-y-2 text-xs text-[#E8E3D8]/75 leading-relaxed">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="tabular-nums hover:text-[#C5A04D] transition-colors block"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
              <p className="break-all">{SITE_CONFIG.contact.email}</p>
              <p>{SITE_CONFIG.contact.officeAddress}</p>
            </div>
            <a
              href={buildWhatsAppUrl(
                `Hello ${SITE_CONFIG.brandName}, I visited your website and would like to enquire about your architectural and construction services.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C5A04D] hover:bg-[#b5903f] text-[#171717] text-xs font-semibold px-4 py-2.5 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8E3D8]/60">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalDoc("privacy")}
              className="hover:text-[#F8F6F0] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc("terms")}
              className="hover:text-[#F8F6F0] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Legal Modal */}
      {legalDoc && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="bg-[#F8F6F0] text-[#171717] max-w-2xl w-full max-h-[85vh] overflow-y-auto p-7 sm:p-9 border border-[#171717]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#171717]/10">
              <h3 className="font-serif text-2xl">
                {legalDoc === "privacy" ? "Privacy Policy" : TERMS_CONDITIONS.title}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Close legal notice"
                className="p-1.5 text-[#171717] hover:text-[#C5A04D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-5 space-y-3 text-sm text-[#282828] leading-relaxed">
              {legalDoc === "privacy" ? (
                <>
                  <p>
                    {SITE_CONFIG.brandName} collects project enquiry details (name, mobile number,
                    email, plot size, and location) solely to respond to your architectural, Vastu,
                    interior, or construction consultation requests.
                  </p>
                  <p>
                    Enquiries initiated via WhatsApp connect directly with our configured studio
                    number. We do not sell or share client information with third parties.
                  </p>
                </>
              ) : (
                <>
                  <ol className="space-y-3">
                    {TERMS_CONDITIONS.items.map((term, i) => (
                      <li key={term.label}>
                        <span className="font-semibold text-[#171717]">
                          {i + 1}. {term.label}:{" "}
                        </span>
                        <span>{term.detail}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="pt-3 border-t border-[#171717]/10 text-xs text-[#282828]/80">
                    {TERMS_CONDITIONS.note}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
