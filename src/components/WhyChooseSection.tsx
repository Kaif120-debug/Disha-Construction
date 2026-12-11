import { motion } from "motion/react";
import {
  Compass,
  Home,
  Layers,
  MessageSquare,
  PenTool,
  Settings2,
  UserCheck,
} from "lucide-react";
import { SITE_CONFIG, WHY_CHOOSE_DISHA } from "../config/siteConfig";

const ICONS = [
  Layers,
  Home,
  Compass,
  PenTool,
  MessageSquare,
  Settings2,
  UserCheck,
];

export function WhyChooseSection() {
  return (
    <section className="py-8 sm:py-10 lg:py-12 bg-[#E8E3D8]/50 border-b border-[#171717]/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 mb-5">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-1">
              Our Approach
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.15] text-[#171717] text-balance">
              Why Choose {SITE_CONFIG.brandName}?
            </h2>
          </div>
          <p className="text-xs text-[#282828]/85 max-w-md leading-relaxed">
            Focused architectural thinking, personalized planning, and transparent project guidance.
          </p>
        </div>

        <div className="flex lg:grid lg:grid-cols-4 gap-3 lg:gap-3.5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-2 lg:pb-0 thin-scrollbar">
          {WHY_CHOOSE_DISHA.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.35, delay: (idx % 4) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`w-[225px] sm:w-[245px] lg:w-auto shrink-0 snap-start bg-[#F8F6F0] border border-[#171717]/10 p-3.5 sm:p-4 flex flex-col justify-between hover:border-[#C5A04D] transition-colors ${
                  idx === WHY_CHOOSE_DISHA.length - 1 ? "lg:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Icon className="w-4 h-4 text-[#C5A04D] stroke-[1.6]" />
                    <span className="text-[11px] font-medium text-[#282828]/45 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-serif text-base font-medium text-[#171717] mb-1 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#282828]/85 leading-relaxed line-clamp-3">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
