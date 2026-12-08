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
      className="fixed bottom-4 left-4 sm:bottom-5 sm:left-6 z-40 inline-flex items-center gap-2 bg-[#F8F6F0] hover:bg-white text-[#171717] border border-[#171717]/15 rounded-full px-3.5 py-2 shadow-lg transition-transform hover:-translate-y-0.5"
    >
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#25D366] text-white shrink-0">
        <MessageCircle className="w-3.5 h-3.5" />
      </span>
      <span className="text-xs font-semibold tracking-wide whitespace-nowrap">
        WhatsApp us
      </span>
    </a>
  );
}
