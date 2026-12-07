import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { SITE_CONFIG } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#projects" },
  { label: "Pricing", href: "#pricing" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I visited your website and would like to enquire about your architectural and construction services.`
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#F8F6F0]/95 backdrop-blur-md border-b border-[#171717]/10 py-3"
          : "bg-[#171717] border-b border-[#F8F6F0]/10 py-3.5 md:py-4"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-2.5 lg:gap-8">
        {/* Zone 1: Transparent Disha logo + crisp readable brand name */}
        <a
          href="#home"
          className={`inline-flex items-center gap-2 sm:gap-3 min-w-0 flex-1 lg:flex-initial font-serif text-[13px] sm:text-lg lg:text-xl font-semibold leading-[1.15] tracking-tight transition-colors ${
            scrolled || mobileOpen ? "text-[#171717]" : "text-[#F8F6F0]"
          }`}
        >
          <img
            src="/assets/disha-logo.png"
            alt="Disha Construction And Consultancy logo"
            className={`h-8 sm:h-9 lg:h-10 w-auto object-contain shrink-0 transition-all ${
              scrolled || mobileOpen ? "" : "drop-shadow-[0_1px_6px_rgba(248,246,240,0.45)]"
            }`}
          />
          <span className="sm:whitespace-nowrap">{SITE_CONFIG.shortBrandName}</span>
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#C5A04D] after:transition-all after:duration-200 hover:after:w-full ${
                scrolled
                  ? "text-[#282828] hover:text-[#171717]"
                  : "text-[#F8F6F0]/90 hover:text-[#F8F6F0]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: WhatsApp enquiry & Quote CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Enquiry"
            title="WhatsApp Enquiry"
            className={`inline-flex items-center justify-center w-10 h-10 border transition-colors ${
              scrolled
                ? "border-[#171717]/20 text-[#171717] hover:border-[#C5A04D] hover:text-[#C5A04D]"
                : "border-[#F8F6F0]/35 text-[#F8F6F0] hover:border-[#C5A04D] hover:text-[#C5A04D]"
            }`}
          >
            <MessageCircle className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className={`px-5 py-2.5 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors ${
              scrolled
                ? "bg-[#171717] text-[#F8F6F0] hover:bg-[#282828]"
                : "bg-[#C5A04D] text-[#171717] hover:bg-[#b5903f]"
            }`}
          >
            Get a Quote
          </a>
        </div>

        {/* Mobile Controls (Compact, guaranteed never to overflow 320px+ screens) */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Enquiry"
            className={`inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 border transition-colors ${
              scrolled || mobileOpen
                ? "border-[#171717]/20 text-[#171717]"
                : "border-[#F8F6F0]/35 text-[#F8F6F0]"
            }`}
          >
            <MessageCircle className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 border transition-colors ${
              scrolled || mobileOpen
                ? "border-[#171717]/20 text-[#171717]"
                : "border-[#F8F6F0]/35 text-[#F8F6F0]"
            }`}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F8F6F0] border-b border-[#171717]/10 px-5 py-5">
          <nav className="flex flex-col divide-y divide-[#171717]/10" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-medium text-[#171717] hover:text-[#C5A04D] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center px-5 py-3 text-sm font-medium bg-[#171717] text-[#F8F6F0]"
            >
              Get a Quote
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium border border-[#171717] text-[#171717]"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
