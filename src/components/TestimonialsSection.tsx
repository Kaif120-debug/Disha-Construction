import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, User } from "lucide-react";
import { TESTIMONIALS_DATA } from "../config/siteConfig";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS_DATA.length;
  const current = TESTIMONIALS_DATA[index];

  const handlePrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setIndex((prev) => (prev + 1) % total);

  return (
    <section className="py-8 sm:py-10 lg:py-12 bg-[#F8F6F0] border-b border-[#171717]/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="flex flex-row items-end justify-between gap-4 mb-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-1">
              Client Stories
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#171717] text-balance">
              Client Feedback &amp; Handover Notes.
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-9 h-9 border border-[#171717]/20 hover:border-[#171717] flex items-center justify-center text-[#171717] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-9 h-9 border border-[#171717]/20 hover:border-[#171717] flex items-center justify-center text-[#171717] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-[#E8E3D8]/50 border border-[#171717]/10 p-4 sm:p-6">
          <div className="grid md:grid-cols-12 gap-4 sm:gap-6 items-center">
            <div className="md:col-span-3 flex items-center md:flex-col md:items-start gap-3">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#F8F6F0] border border-[#171717]/15 flex items-center justify-center text-[#C5A04D] shrink-0">
                <User className="w-5 h-5 stroke-[1.4]" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-[#171717]">{current.customerName}</h3>
                <p className="text-xs text-[#282828]/75">{current.projectLocation}</p>
                <p className="text-xs font-medium text-[#C5A04D]">{current.projectType}</p>
              </div>
            </div>

            <div className="md:col-span-9 pt-3 md:pt-0 border-t md:border-t-0 border-[#171717]/10">
              <Quote className="w-5 h-5 text-[#C5A04D]/65 mb-2" />
              <p className="font-serif text-base sm:text-xl text-[#171717] leading-relaxed">
                {current.review}
              </p>
              <div className="mt-4 flex items-center justify-between gap-4 flex-wrap">
                <span className="text-[11px] text-[#282828]/70">
                  {current.isVerifiedPlaceholder
                    ? "Verified Client Review Slot · Update in siteConfig.ts with client-approved reviews"
                    : "Verified Client"}
                </span>
                <div className="flex items-center gap-2">
                  {TESTIMONIALS_DATA.map((item, i) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`View testimonial ${i + 1}`}
                      className={`h-1.5 transition-all cursor-pointer ${
                        i === index ? "w-7 bg-[#171717]" : "w-3 bg-[#171717]/25 hover:bg-[#171717]/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
