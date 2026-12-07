import { useMemo, useState } from "react";
import { Calculator, Info, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";

const FLOOR_OPTIONS = ["Ground Floor Only", "G + 1", "G + 2", "G + 3", "Custom Multi-Level"];

interface ServiceEstimatorConfig {
  label: string;
  mode: "perSqFtRange" | "oneTimeRange" | "custom";
  minRate?: number;
  maxRate?: number;
  rateDisplay: string;
}

const ESTIMATOR_SERVICES: ServiceEstimatorConfig[] = [
  {
    label: "Plan Designing (Residential)",
    mode: "perSqFtRange",
    minRate: 6,
    maxRate: 12,
    rateDisplay: "₹6 – ₹12 / sq.ft.",
  },
  {
    label: "Commercial Plan Designing",
    mode: "perSqFtRange",
    minRate: 10,
    maxRate: 12,
    rateDisplay: "₹10 – ₹12 / sq.ft.",
  },
  {
    label: "3D Design & Elevation",
    mode: "oneTimeRange",
    minRate: 10000,
    maxRate: 20000,
    rateDisplay: "₹10,000 – ₹20,000 (One Time)",
  },
  {
    label: "Interior Design",
    mode: "custom",
    rateDisplay: "Contact for Pricing (or enter custom ₹ / sq.ft.)",
  },
  {
    label: "Exterior Design",
    mode: "custom",
    rateDisplay: "Contact for Pricing (or enter custom ₹ / sq.ft.)",
  },
  {
    label: "Construction And Consultancy",
    mode: "custom",
    rateDisplay: "Contact for Pricing (or enter custom ₹ / sq.ft.)",
  },
  {
    label: "Vastu Consultancy",
    mode: "custom",
    rateDisplay: "Contact for Pricing",
  },
];

function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function CalculatorSection() {
  const [plotArea, setPlotArea] = useState("1500");
  const [builtUpArea, setBuiltUpArea] = useState("1800");
  const [floors, setFloors] = useState("G + 1");
  const [serviceRequired, setServiceRequired] = useState(ESTIMATOR_SERVICES[0].label);
  const [customRate, setCustomRate] = useState("");
  const [location, setLocation] = useState("Purnia, Bihar");

  const activeService =
    ESTIMATOR_SERVICES.find((s) => s.label === serviceRequired) || ESTIMATOR_SERVICES[0];

  const numericBuiltUp = Math.max(0, Number(builtUpArea) || 0);
  const numericCustomRate = Math.max(0, Number(customRate) || 0);

  const estimateDisplay = useMemo(() => {
    if (numericCustomRate > 0 && numericBuiltUp > 0) {
      return formatINR(numericBuiltUp * numericCustomRate);
    }
    if (activeService.mode === "perSqFtRange" && activeService.minRate && activeService.maxRate) {
      if (numericBuiltUp <= 0) return "Enter built-up area";
      const low = numericBuiltUp * activeService.minRate;
      const high = numericBuiltUp * activeService.maxRate;
      return `${formatINR(low)} – ${formatINR(high)}`;
    }
    if (activeService.mode === "oneTimeRange" && activeService.minRate && activeService.maxRate) {
      return `${formatINR(activeService.minRate)} – ${formatINR(activeService.maxRate)}`;
    }
    return "Contact for Custom Quote";
  }, [activeService, numericBuiltUp, numericCustomRate]);

  const whatsappMessage = useMemo(() => {
    const lines = [
      `Hello ${SITE_CONFIG.brandName}, I used the Interactive Cost Estimator on your website and would like a detailed quotation:`,
      `• Service Required: ${serviceRequired}`,
      `• Plot Area: ${plotArea ? `${plotArea} sq.ft.` : "Not specified"}`,
      `• Required Built-up Area: ${numericBuiltUp > 0 ? `${numericBuiltUp.toLocaleString("en-IN")} sq.ft.` : "Not specified"}`,
      `• Number of Floors: ${floors}`,
      `• Applicable Rate: ${numericCustomRate > 0 ? `₹${numericCustomRate.toLocaleString("en-IN")} / sq.ft.` : activeService.rateDisplay}`,
      `• Indicative Estimate: ${estimateDisplay}`,
      `• Project Location: ${location.trim() || "Not specified"}`,
    ];
    return lines.join("\n");
  }, [
    serviceRequired,
    plotArea,
    numericBuiltUp,
    floors,
    numericCustomRate,
    activeService.rateDisplay,
    estimateDisplay,
    location,
  ]);

  return (
    <section id="calculator" className="py-16 sm:py-24 lg:py-32 bg-[#F8F6F0] border-b border-[#171717]/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-3">
            Interactive Cost Estimator
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.15] text-[#171717] text-balance">
            Estimate Your Design &amp; Project Budget.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#282828]/85 leading-relaxed">
            Select your service—such as Residential Plan Designing (₹6–12/sq.ft.), Commercial Plan
            (₹10–12/sq.ft.), or 3D Design (₹10k–20k)—enter your area, and send your brief directly
            via WhatsApp.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Estimator Inputs */}
          <div className="lg:col-span-7 bg-[#F8F6F0] border border-[#171717]/15 p-5 sm:p-10 space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="calc-plot-area"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/75 mb-2"
                >
                  Plot Area (sq.ft.)
                </label>
                <input
                  id="calc-plot-area"
                  type="number"
                  min="0"
                  value={plotArea}
                  onChange={(e) => setPlotArea(e.target.value)}
                  placeholder="e.g. 1500"
                  className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-4 py-3 text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="calc-builtup-area"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/75 mb-2"
                >
                  Required Built-up Area (sq.ft.)
                </label>
                <input
                  id="calc-builtup-area"
                  type="number"
                  min="0"
                  value={builtUpArea}
                  onChange={(e) => setBuiltUpArea(e.target.value)}
                  placeholder="e.g. 1800"
                  className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-4 py-3 text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D] tabular-nums"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="calc-floors"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/75 mb-2"
                >
                  Number of Floors
                </label>
                <select
                  id="calc-floors"
                  value={floors}
                  onChange={(e) => setFloors(e.target.value)}
                  className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-4 py-3 text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D]"
                >
                  {FLOOR_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="calc-service"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/75 mb-2"
                >
                  Service Required
                </label>
                <select
                  id="calc-service"
                  value={serviceRequired}
                  onChange={(e) => setServiceRequired(e.target.value)}
                  className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-4 py-3 text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D]"
                >
                  {ESTIMATOR_SERVICES.map((svc) => (
                    <option key={svc.label} value={svc.label}>
                      {svc.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="calc-location"
                className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/75 mb-2"
              >
                Project Location
              </label>
              <input
                id="calc-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City / Locality"
                className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-4 py-3 text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D]"
              />
            </div>

            <div>
              <label
                htmlFor="calc-rate"
                className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/75 mb-2"
              >
                Custom Rate Override per sq.ft. (₹ — Optional)
              </label>
              <input
                id="calc-rate"
                type="number"
                min="0"
                value={customRate}
                onChange={(e) => setCustomRate(e.target.value)}
                placeholder={`Standard rate: ${activeService.rateDisplay}`}
                className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-4 py-3 text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D] tabular-nums"
              />
              <p className="text-xs text-[#282828]/75 mt-1.5">
                Leave empty to calculate using our published range ({activeService.rateDisplay}) or
                request a tailored quote on WhatsApp.
              </p>
            </div>
          </div>

          {/* Right Live Output */}
          <div className="lg:col-span-5 bg-[#171717] text-[#F8F6F0] p-5 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#C5A04D] text-xs font-semibold uppercase tracking-[0.16em] mb-4">
                <Calculator className="w-4 h-4 shrink-0" />
                <span>Indicative Project Estimate</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl text-[#F8F6F0] mb-6 sm:mb-8">
                Requirement Summary
              </h3>

              <dl className="divide-y divide-[#F8F6F0]/15 text-sm">
                <div className="py-3.5 sm:py-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <dt className="text-[#E8E3D8]/75">Service Required</dt>
                  <dd className="font-semibold text-[#F8F6F0] sm:text-right">{serviceRequired}</dd>
                </div>
                <div className="py-3.5 sm:py-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <dt className="text-[#E8E3D8]/75">Plot / Built-up Area</dt>
                  <dd className="font-semibold text-[#F8F6F0] tabular-nums sm:text-right">
                    {plotArea ? `${plotArea} sq.ft.` : "—"} /{" "}
                    {numericBuiltUp > 0 ? `${numericBuiltUp.toLocaleString("en-IN")} sq.ft.` : "—"}
                  </dd>
                </div>
                <div className="py-3.5 sm:py-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <dt className="text-[#E8E3D8]/75">Floors &amp; Location</dt>
                  <dd className="font-medium text-[#F8F6F0] sm:text-right">
                    {floors}
                    {location.trim() ? ` · ${location.trim()}` : ""}
                  </dd>
                </div>
                <div className="py-3.5 sm:py-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <dt className="text-[#E8E3D8]/75">Applicable Rate</dt>
                  <dd className="font-semibold text-[#F8F6F0] tabular-nums sm:text-right">
                    {numericCustomRate > 0
                      ? `₹${numericCustomRate.toLocaleString("en-IN")} / sq.ft.`
                      : activeService.rateDisplay}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 pt-6 border-t border-[#F8F6F0]/20">
                <p className="text-xs uppercase tracking-[0.14em] text-[#C5A04D]">
                  Indicative Estimate
                </p>
                <div className="font-serif text-2xl sm:text-3xl text-[#F8F6F0] mt-2 tabular-nums">
                  {estimateDisplay}
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-2.5 text-xs text-[#E8E3D8]/80 bg-[#F8F6F0]/5 border border-[#F8F6F0]/10 p-4 leading-relaxed">
                <Info className="w-4 h-4 text-[#C5A04D] shrink-0 mt-0.5" />
                <span>
                  This indicative estimate requires site measurements and scope confirmation from{" "}
                  {SITE_CONFIG.brandName}.
                </span>
              </div>

              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#C5A04D] hover:bg-[#b5903f] text-[#171717] font-semibold text-sm py-4 px-6 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Send Requirements on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
