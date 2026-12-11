import { FormEvent, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SERVICES_DATA, SITE_CONFIG } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";

interface FormState {
  name: string;
  mobile: string;
  email: string;
  serviceRequired: string;
  location: string;
  plotSize: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  mobile: "",
  email: "",
  serviceRequired: "Premium House Plan Design",
  location: "",
  plotSize: "",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    const cleanDigits = form.mobile.replace(/[^\d]/g, "");
    if (cleanDigits.length < 10) {
      nextErrors.mobile = "Please enter a valid 10-digit mobile number.";
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.location.trim()) {
      nextErrors.location = "Please enter your project location.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payloadLines = [
      `Hello ${SITE_CONFIG.brandName}, I visited your website and would like to enquire about ${form.serviceRequired}:`,
      `• Name: ${form.name.trim()}`,
      `• Mobile Number: ${form.mobile.trim()}`,
      `• Email: ${form.email.trim() || "Not provided"}`,
      `• Service Required: ${form.serviceRequired}`,
      `• Project Location: ${form.location.trim()}`,
      `• Plot Size: ${form.plotSize.trim() || "Not specified"}`,
      `• Message: ${form.message.trim() || "Requesting initial consultation"}`,
    ];

    const url = buildWhatsAppUrl(payloadLines.join("\n"));
    setSubmittedUrl(url);

    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section id="contact" className="py-8 sm:py-10 lg:py-12 bg-[#F8F6F0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 mb-5">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-1">
              Contact Us
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.15] text-[#171717] text-balance">
              Let&apos;s Discuss Your Dream Project.
            </h2>
          </div>
          <p className="text-xs text-[#282828]/85 max-w-md leading-relaxed">
            Share your plot dimensions, location, and service below to open your enquiry directly in
            WhatsApp with {SITE_CONFIG.brandName}.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Contact Form */}
          <div className="lg:col-span-7 border border-[#171717]/15 bg-[#F8F6F0] p-4 sm:p-6">
            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-[#171717]/75 mb-1"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D]"
                  />
                  {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-mobile"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-[#171717]/75 mb-1"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="contact-mobile"
                    type="tel"
                    required
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D] tabular-nums"
                  />
                  {errors.mobile && <p className="text-xs text-red-700 mt-1">{errors.mobile}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-[#171717]/75 mb-1"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D]"
                  />
                  {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-[#171717]/75 mb-1"
                  >
                    Service Required
                  </label>
                  <select
                    id="contact-service"
                    value={form.serviceRequired}
                    onChange={(e) => setForm({ ...form, serviceRequired: e.target.value })}
                    className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D]"
                  >
                    <option value="Complete Design & Construction">
                      Complete Design &amp; Construction
                    </option>
                    {SERVICES_DATA.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="contact-location"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-[#171717]/75 mb-1"
                  >
                    Project Location *
                  </label>
                  <input
                    id="contact-location"
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="Locality / City"
                    className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D]"
                  />
                  {errors.location && (
                    <p className="text-xs text-red-700 mt-1">{errors.location}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-plotsize"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-[#171717]/75 mb-1"
                  >
                    Plot Size
                  </label>
                  <input
                    id="contact-plotsize"
                    type="text"
                    value={form.plotSize}
                    onChange={(e) => setForm({ ...form, plotSize: e.target.value })}
                    placeholder="e.g. 30 × 40 ft or 1,500 sq.ft."
                    className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#171717]/75 mb-1"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share number of floors, room preferences, Vastu requirements, or timeline..."
                  className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D]"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#171717] hover:bg-[#282828] text-[#F8F6F0] text-xs sm:text-sm font-semibold px-6 py-3 transition-colors cursor-pointer whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A04D]" />
                Send Enquiry on WhatsApp
              </button>

              {submittedUrl && (
                <div className="mt-3 p-3 bg-[#E8E3D8]/75 border border-[#C5A04D] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-[#171717]">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A04D] shrink-0" />
                    <span>
                      Your enquiry summary is ready. If WhatsApp did not open automatically, click
                      here:
                    </span>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold underline text-[#171717] shrink-0"
                  >
                    Open WhatsApp Enquiry
                  </a>
                </div>
              )}
            </form>
          </div>

          {/* Right Office Info + Socials + Google Maps Placeholder */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="bg-[#E8E3D8]/55 border border-[#171717]/10 p-4 sm:p-6 space-y-4">
              <h3 className="font-serif text-xl text-[#171717]">{SITE_CONFIG.brandName}</h3>

              <div className="space-y-3 text-xs sm:text-sm text-[#282828]">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C5A04D] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#171717]">Contact Number</p>
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="text-[#282828]/85 hover:text-[#C5A04D] mt-0.5 block tabular-nums transition-colors"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-[#C5A04D] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#171717]">WhatsApp</p>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${SITE_CONFIG.brandName}, I visited your website and would like to enquire about your architectural and construction services.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#282828]/85 hover:text-[#C5A04D] underline underline-offset-4 mt-0.5 inline-block"
                    >
                      Start a WhatsApp Conversation
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C5A04D] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#171717]">Office Address</p>
                    <p className="text-[#282828]/85 mt-0.5">{SITE_CONFIG.contact.officeAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#C5A04D] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#171717]">Email</p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="text-[#282828]/85 hover:text-[#171717] mt-0.5 block break-all"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#C5A04D] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#171717]">Consultation Hours</p>
                    <p className="text-[#282828]/85 mt-0.5">{SITE_CONFIG.contact.businessHours}</p>
                  </div>
                </div>

                {/* Social Channels */}
                <div className="pt-3 border-t border-[#171717]/10 flex flex-wrap items-center gap-3">
                  <a
                    href={SITE_CONFIG.contact.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#171717]/20 hover:border-[#C5A04D] bg-[#F8F6F0] px-3.5 py-2 text-xs font-semibold text-[#171717] transition-colors"
                  >
                    <Facebook className="w-3.5 h-3.5 text-[#C5A04D]" />
                    Facebook
                  </a>

                  {SITE_CONFIG.contact.socials.instagram ? (
                    <a
                      href={SITE_CONFIG.contact.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#171717]/20 hover:border-[#C5A04D] bg-[#F8F6F0] px-3.5 py-2 text-xs font-semibold text-[#171717] transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5 text-[#C5A04D]" />
                      Instagram
                    </a>
                  ) : (
                    <a
                      href="#connect"
                      className="inline-flex items-center gap-2 border border-[#171717]/20 hover:border-[#C5A04D] bg-[#F8F6F0] px-3.5 py-2 text-xs font-semibold text-[#171717] transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5 text-[#C5A04D]" />
                      Instagram QR
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Google Maps Location Placeholder */}
            <div className="flex-1 min-h-[148px] border border-[#171717]/15 bg-[#E8E3D8]/75 p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #171717 1px, transparent 1px), linear-gradient(to bottom, #171717 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
                aria-hidden="true"
              />
              <div className="relative z-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A04D]">
                  Google Maps Location
                </p>
                <p className="font-serif text-base sm:text-lg text-[#171717] mt-1">
                  {SITE_CONFIG.contact.mapEmbedLabel}
                </p>
              </div>

              <div className="relative z-10 mt-4 flex flex-wrap gap-2.5">
                <a
                  href={SITE_CONFIG.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#171717] hover:bg-[#282828] px-3.5 py-2 text-xs font-semibold text-[#F8F6F0] transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C5A04D]" />
                  Open in Google Maps
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${SITE_CONFIG.brandName}, I am planning to visit your office at ${SITE_CONFIG.contact.officeAddress}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#F8F6F0] border border-[#171717]/20 hover:border-[#171717] px-3.5 py-2 text-xs font-semibold text-[#171717] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#C5A04D]" />
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
