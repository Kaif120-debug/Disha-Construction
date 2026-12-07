import { useState } from "react";
import { ExternalLink, Facebook, Instagram, MapPin, Maximize2, Star, X } from "lucide-react";
import { CONNECT_QR_CHANNELS, ConnectQrItem, SITE_CONFIG } from "../config/siteConfig";

function PlatformIcon({ id }: { id: ConnectQrItem["id"] }) {
  switch (id) {
    case "google-maps":
      return <MapPin className="w-4 h-4 text-[#C5A04D] shrink-0" />;
    case "google-reviews":
      return <Star className="w-4 h-4 text-[#C5A04D] shrink-0" />;
    case "facebook":
      return <Facebook className="w-4 h-4 text-[#C5A04D] shrink-0" />;
    case "instagram":
      return <Instagram className="w-4 h-4 text-[#C5A04D] shrink-0" />;
  }
}

export function ConnectSection() {
  const [activeQr, setActiveQr] = useState<ConnectQrItem | null>(null);

  return (
    <section
      id="connect"
      className="py-16 sm:py-24 bg-[#E8E3D8]/55 border-t border-[#171717]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-3">
              Connect With Us
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.15] text-[#171717] text-balance">
              Scan &amp; Connect Instantly.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#282828]/85 max-w-md leading-relaxed">
            Point your smartphone camera at any QR code below to open{" "}
            <span className="font-medium text-[#171717]">{SITE_CONFIG.shortBrandName}</span> on
            Google Maps, leave a Google Review, or follow us on Facebook and Instagram.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {CONNECT_QR_CHANNELS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between bg-[#F8F6F0] border border-[#171717]/12 p-5 sm:p-6 transition-colors hover:border-[#C5A04D]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-3 mb-5 border-b border-[#171717]/10">
                  <div className="inline-flex items-center gap-2 min-w-0">
                    <PlatformIcon id={item.id} />
                    <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#171717] truncate">
                      {item.platform}
                    </span>
                  </div>
                  <span className="text-xs font-serif text-[#C5A04D] tabular-nums shrink-0">
                    {item.index}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveQr(item)}
                  aria-label={`Enlarge ${item.platform} QR code`}
                  className="group relative w-full bg-white border border-[#171717]/10 p-4 aspect-square flex items-center justify-center overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A04D]"
                >
                  <img
                    src={item.qrImage}
                    alt={`${item.platform} QR code for ${SITE_CONFIG.brandName}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 bg-[#F8F6F0]/95 border border-[#171717]/15 text-[#171717] opacity-90 group-hover:border-[#C5A04D] group-hover:text-[#C5A04D] transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </button>

                <h3 className="font-serif text-xl text-[#171717] mt-5">{item.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-[#282828]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#171717]/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveQr(item)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] hover:text-[#C5A04D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#C5A04D]" />
                  Scan / Enlarge
                </button>

                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#171717] hover:bg-[#282828] text-[#F8F6F0] text-xs font-semibold px-3.5 py-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    {item.actionLabel}
                    <ExternalLink className="w-3 h-3 text-[#C5A04D]" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Enlarged QR Code Lightbox for crisp mobile/desktop scanning */}
      {activeQr && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeQr.platform} QR code preview`}
          onClick={() => setActiveQr(null)}
        >
          <div
            className="bg-[#F8F6F0] border border-[#171717]/20 max-w-md w-full p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#171717]/10">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A04D]">
                  {activeQr.index} · {activeQr.platform}
                </p>
                <h3 className="font-serif text-2xl text-[#171717] mt-1">{activeQr.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveQr(null)}
                aria-label="Close QR preview"
                className="p-1.5 text-[#171717] hover:text-[#C5A04D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 bg-white border border-[#171717]/10 p-5 aspect-square flex items-center justify-center">
              <img
                src={activeQr.qrImage}
                alt={`${activeQr.platform} QR code for ${SITE_CONFIG.brandName}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <p className="mt-4 text-xs sm:text-sm text-[#282828]/85 leading-relaxed text-center">
              {activeQr.description}
            </p>

            {activeQr.href && (
              <div className="mt-5 flex justify-center">
                <a
                  href={activeQr.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#171717] hover:bg-[#282828] text-[#F8F6F0] text-xs font-semibold px-6 py-3 transition-colors whitespace-nowrap"
                >
                  {activeQr.actionLabel}
                  <ExternalLink className="w-3.5 h-3.5 text-[#C5A04D]" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
