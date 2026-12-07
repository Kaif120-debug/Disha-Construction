import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I visited your website and would like to enquire about your architectural and construction services.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Disha Construction And Consultancy on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-[#171717] hover:bg-[#282828] text-[#F8F6F0] border border-[#C5A04D]/70 px-4 py-3 shadow-lg transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="w-4 h-4 text-[#C5A04D]" />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
        WhatsApp Enquiry
      </span>
    </a>
  );
}
