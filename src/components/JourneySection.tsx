import { useState } from "react";
import { motion } from "motion/react";
import { WORK_PROCESS_STEPS } from "../config/siteConfig";

export function JourneySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStep = WORK_PROCESS_STEPS[activeIdx];

  return (
    <section id="process" className="py-8 sm:py-10 lg:py-12 bg-[#171717] text-[#F8F6F0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 mb-5">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-1">
              Our Work Process
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.15] text-[#F8F6F0] text-balance">
              From First Consultation to Final Handover.
            </h2>
          </div>
          <p className="text-xs text-[#E8E3D8]/80 max-w-md leading-relaxed">
            Ten-stage workflow uniting planning, approvals, construction, and finishing. Tap any
            step to inspect deliverables.
          </p>
        </div>

        {/* Single Horizontal Interactive 10-Step Bar (scrollable on mobile, 5/10 grid on desktop) */}
        <div className="flex lg:grid lg:grid-cols-5 xl:grid-cols-10 overflow-x-auto lg:overflow-visible border border-[#F8F6F0]/15 thin-scrollbar">
          {WORK_PROCESS_STEPS.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`min-w-[132px] lg:min-w-0 shrink-0 text-left p-2.5 sm:p-3 border-r last:border-r-0 border-[#F8F6F0]/15 transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#C5A04D] text-[#171717]"
                    : "hover:bg-[#F8F6F0]/5 text-[#F8F6F0]"
                }`}
              >
                <div
                  className={`text-[11px] font-semibold tabular-nums ${
                    isActive ? "text-[#171717]" : "text-[#C5A04D]"
                  }`}
                >
                  {item.step}
                </div>
                <div className="text-xs font-medium mt-1 leading-snug line-clamp-2">
                  {item.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Compact Active Step Summary Strip */}
        <motion.div
          key={activeStep.step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 bg-[#F8F6F0]/5 border border-[#F8F6F0]/15 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-5 items-center"
        >
          <div className="md:col-span-2 flex items-baseline gap-2.5">
            <span className="font-serif text-3xl sm:text-4xl text-[#C5A04D] tabular-nums">
              {activeStep.step}
            </span>
            <span className="text-[11px] text-[#E8E3D8]/60 uppercase tracking-wider md:hidden">
              of 10
            </span>
          </div>
          <div className="md:col-span-6">
            <h3 className="font-serif text-lg sm:text-xl text-[#F8F6F0] mb-1">
              {activeStep.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#E8E3D8]/85 leading-relaxed">
              {activeStep.summary}
            </p>
          </div>
          <div className="md:col-span-4 pt-2.5 md:pt-0 border-t md:border-t-0 border-[#F8F6F0]/15">
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#C5A04D]">Stage Output</p>
            <p className="text-xs sm:text-sm font-medium text-[#F8F6F0] mt-1">
              {activeStep.deliverable}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
