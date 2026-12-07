import { useState } from "react";
import { motion } from "motion/react";
import { WORK_PROCESS_STEPS } from "../config/siteConfig";

export function JourneySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStep = WORK_PROCESS_STEPS[activeIdx];

  return (
    <section id="process" className="py-16 sm:py-24 lg:py-32 bg-[#171717] text-[#F8F6F0]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-3">
              Our Work Process
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.15] text-[#F8F6F0] text-balance">
              From First Consultation to Final Handover.
            </h2>
          </div>
          <p className="text-sm text-[#E8E3D8]/80 max-w-md leading-relaxed">
            A clear, collaborative ten-step workflow uniting requirement analysis, architectural
            design, approvals, construction, and interior-exterior finishing.
          </p>
        </div>

        {/* Desktop Interactive Timeline */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-10 border-y border-[#F8F6F0]/15">
            {WORK_PROCESS_STEPS.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`text-left p-4 border-r last:border-r-0 border-[#F8F6F0]/15 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#C5A04D] text-[#171717]"
                      : "hover:bg-[#F8F6F0]/5 text-[#F8F6F0]"
                  }`}
                >
                  <div
                    className={`text-xs font-semibold tabular-nums ${
                      isActive ? "text-[#171717]" : "text-[#C5A04D]"
                    }`}
                  >
                    {item.step}
                  </div>
                  <div className="text-xs font-medium mt-2 leading-snug line-clamp-2">
                    {item.title}
                  </div>
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeStep.step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 bg-[#F8F6F0]/5 border border-[#F8F6F0]/15 p-10 grid grid-cols-12 gap-8 items-center"
          >
            <div className="col-span-2">
              <span className="font-serif text-5xl text-[#C5A04D] tabular-nums">
                {activeStep.step}
              </span>
            </div>
            <div className="col-span-6">
              <h3 className="font-serif text-2xl text-[#F8F6F0] mb-2">{activeStep.title}</h3>
              <p className="text-sm text-[#E8E3D8]/85 leading-relaxed">{activeStep.summary}</p>
            </div>
            <div className="col-span-4 border-l border-[#F8F6F0]/15 pl-8">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#C5A04D]">
                Stage Output
              </p>
              <p className="text-sm font-medium text-[#F8F6F0] mt-1.5">{activeStep.deliverable}</p>
            </div>
          </motion.div>
        </div>

        {/* All 10 Steps Cards (Desktop overview + Mobile vertical timeline) */}
        <div className="mt-10 lg:mt-14 grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {WORK_PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (idx % 5) * 0.05 }}
              onClick={() => setActiveIdx(idx)}
              className={`p-5 border transition-colors cursor-pointer ${
                activeIdx === idx
                  ? "border-[#C5A04D] bg-[#F8F6F0]/8"
                  : "border-[#F8F6F0]/12 hover:border-[#F8F6F0]/30"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#C5A04D] tabular-nums">
                  {item.step}
                </span>
                <span className="text-[11px] text-[#E8E3D8]/55">Step {idx + 1}/10</span>
              </div>
              <h3 className="font-serif text-base font-medium text-[#F8F6F0] mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs text-[#E8E3D8]/75 leading-relaxed">{item.summary}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
