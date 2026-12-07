import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { FAQ_DATA, SITE_CONFIG } from "../config/siteConfig";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-24 lg:py-32 bg-[#E8E3D8]/50 border-b border-[#171717]/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-3">
              Frequently Asked Questions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#171717] text-balance">
              Clarity Before You Begin.
            </h2>
            <p className="mt-4 text-sm text-[#282828]/85 leading-relaxed">
              Answers to common questions about {SITE_CONFIG.brandName} services, Vastu planning,
              2D/3D designs, approvals, and project quotations.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#171717]/15 border-y border-[#171717]/15 bg-[#F8F6F0]">
            {FAQ_DATA.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="px-4 sm:px-8">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 sm:gap-6 text-left cursor-pointer"
                  >
                    <span className="font-serif text-base sm:text-xl text-[#171717]">
                      {item.question}
                    </span>
                    <span className="shrink-0 w-8 h-8 border border-[#171717]/15 flex items-center justify-center text-[#171717]">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-sm text-[#282828]/90 leading-relaxed max-w-2xl">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
