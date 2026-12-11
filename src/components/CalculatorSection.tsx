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
    <section id="calculator" className="py-8 sm:py-10 lg:py-12 bg-[#F8F6F0] border-b border-[#171717]/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 mb-5">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-1">
              Interactive Cost Estimator
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.15] text-[#171717] text-balance">
              Estimate Your Design &amp; Project Budget.
            </h2>
          </div>
          <p className="text-xs text-[#282828]/85 max-w-md leading-relaxed">
            Enter your area and service details below to view your horizontal estimate and send on
            WhatsApp.
          </p>
        </div>

        {/* Compact Horizontal Input Strip */}
        <div className="bg-[#F8F6F0] border border-[#171717]/15 p-4 sm:p-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div>
              <label
                htmlFor="calc-plot-area"
                className="block text-[10px] font-semibold uppercase tracking-wider text-[#171717]/75 mb-1"
              >
                Plot Area (sq.ft.)
              </label>
              <input
                id="calc-plot-area"
                type="number"
                min="0"
                value={plotArea}
                onChange={(e) => setPlotArea(e.target.value)}
                placeholder="1500"
                className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-3 py-2 text-xs sm:text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D] tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="calc-builtup-area"
                className="block text-[10px] font-semibold uppercase tracking-wider text-[#171717]/75 mb-1"
              >
                Built-up Area (sq.ft.)
              </label>
              <input
                id="calc-builtup-area"
                type="number"
                min="0"
                value={builtUpArea}
                onChange={(e) => setBuiltUpArea(e.target.value)}
                placeholder="1800"
                className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-3 py-2 text-xs sm:text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D] tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="calc-floors"
                className="block text-[10px] font-semibold uppercase tracking-wider text-[#171717]/75 mb-1"
              >
                Floors
              </label>
              <select
                id="calc-floors"
                value={floors}
                onChange={(e) => setFloors(e.target.value)}
                className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-2.5 py-2 text-xs sm:text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D]"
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
                className="block text-[10px] font-semibold uppercase tracking-wider text-[#171717]/75 mb-1"
              >
                Service Required
              </label>
              <select
                id="calc-service"
                value={serviceRequired}
                onChange={(e) => setServiceRequired(e.target.value)}
                className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-2.5 py-2 text-xs sm:text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D]"
              >
                {ESTIMATOR_SERVICES.map((svc) => (
                  <option key={svc.label} value={svc.label}>
                    {svc.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="calc-location"
                className="block text-[10px] font-semibold uppercase tracking-wider text-[#171717]/75 mb-1"
              >
                Location
              </label>
              <input
                id="calc-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City / Locality"
                className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-3 py-2 text-xs sm:text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D]"
              />
            </div>

            <div>
              <label
                htmlFor="calc-rate"
                className="block text-[10px] font-semibold uppercase tracking-wider text-[#171717]/75 mb-1"
              >
                Custom Rate (₹/sq.ft.)
              </label>
              <input
                id="calc-rate"
                type="number"
                min="0"
                value={customRate}
                onChange={(e) => setCustomRate(e.target.value)}
                placeholder="Optional"
                className="w-full border border-[#171717]/20 bg-[#F8F6F0] px-3 py-2 text-xs sm:text-sm text-[#171717] focus:outline-none focus:border-[#C5A04D] tabular-nums"
              />
            </div>
          </div>
        </div>

        {/* Horizontal Indicative Project Estimate Strip */}
        <div className="bg-[#171717] text-[#F8F6F0] p-4 sm:p-5 mt-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#F8F6F0]/15">
            <div>
              <div className="flex items-center gap-1.5 text-[#C5A04D] text-[11px] font-semibold uppercase tracking-[0.16em]">
                <Calculator className="w-3.5 h-3.5 shrink-0" />
                <span>Indicative Project Estimate</span>
              </div>
              <div className="font-serif text-xl sm:text-2xl text-[#F8F6F0] mt-0.5 tabular-nums">
                {estimateDisplay}
              </div>
            </div>

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#C5A04D] hover:bg-[#b5903f] text-[#171717] font-semibold text-xs py-2.5 px-5 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Send Requirements on WhatsApp
            </a>
          </div>

          <dl className="flex lg:grid lg:grid-cols-4 gap-4 overflow-x-auto lg:overflow-visible py-3 text-xs thin-scrollbar">
            <div className="min-w-[165px] lg:min-w-0 shrink-0 pr-3 border-r border-[#F8F6F0]/12">
              <dt className="text-[#E8E3D8]/65 uppercase tracking-wider text-[10px]">
                Service Required
              </dt>
              <dd className="font-semibold text-[#F8F6F0] mt-1">{serviceRequired}</dd>
            </div>
            <div className="min-w-[160px] lg:min-w-0 shrink-0 pr-3 border-r border-[#F8F6F0]/12">
              <dt className="text-[#E8E3D8]/65 uppercase tracking-wider text-[10px]">
                Plot / Built-up Area
              </dt>
              <dd className="font-semibold text-[#F8F6F0] tabular-nums mt-1">
                {plotArea ? `${plotArea} sq.ft.` : "—"} /{" "}
                {numericBuiltUp > 0 ? `${numericBuiltUp.toLocaleString("en-IN")} sq.ft.` : "—"}
              </dd>
            </div>
            <div className="min-w-[155px] lg:min-w-0 shrink-0 pr-3 border-r border-[#F8F6F0]/12">
              <dt className="text-[#E8E3D8]/65 uppercase tracking-wider text-[10px]">
                Floors &amp; Location
              </dt>
              <dd className="font-medium text-[#F8F6F0] mt-1">
                {floors}
                {location.trim() ? ` · ${location.trim()}` : ""}
              </dd>
            </div>
            <div className="min-w-[165px] lg:min-w-0 shrink-0">
              <dt className="text-[#E8E3D8]/65 uppercase tracking-wider text-[10px]">
                Applicable Rate
              </dt>
              <dd className="font-semibold text-[#F8F6F0] tabular-nums mt-1">
                {numericCustomRate > 0
                  ? `₹${numericCustomRate.toLocaleString("en-IN")} / sq.ft.`
                  : activeService.rateDisplay}
              </dd>
            </div>
          </dl>

          <div className="pt-2.5 border-t border-[#F8F6F0]/10 flex items-center gap-2 text-[11px] text-[#E8E3D8]/70">
            <Info className="w-3.5 h-3.5 text-[#C5A04D] shrink-0" />
            <span>
              Indicative estimate requires site measurements and scope confirmation from{" "}
              {SITE_CONFIG.brandName}.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
