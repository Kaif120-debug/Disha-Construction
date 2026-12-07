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
    <section className="py-16 sm:py-24 lg:py-32 bg-[#E8E3D8]/50 border-b border-[#171717]/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-3">
              Our Approach
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.15] text-[#171717] text-balance">
              Why Choose {SITE_CONFIG.brandName}?
            </h2>
          </div>
          <p className="text-sm text-[#282828]/85 max-w-md leading-relaxed">
            Focused architectural thinking, personalized planning, and transparent project guidance
            from initial concept to handover.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_DISHA.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (idx % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`bg-[#F8F6F0] border border-[#171717]/10 p-5 sm:p-7 flex flex-col justify-between hover:border-[#C5A04D] transition-colors ${
                  idx === WHY_CHOOSE_DISHA.length - 1 ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <Icon className="w-5 h-5 text-[#C5A04D] stroke-[1.5]" />
                    <span className="text-xs font-medium text-[#282828]/45 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-medium text-[#171717] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#282828]/85 leading-relaxed">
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
