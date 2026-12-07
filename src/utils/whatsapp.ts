export const WHATSAPP_NUMBER = "917004522371";

export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = WHATSAPP_NUMBER.replace(/[^\d]/g, "") || "917004522371";
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function openWhatsAppEnquiry(message: string): void {
  const url = buildWhatsAppUrl(message);
  window.location.assign(url);
}
