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
    <section className="py-16 sm:py-24 lg:py-32 bg-[#F8F6F0] border-b border-[#171717]/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-3">
              Client Stories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#171717] text-balance">
              Client Feedback &amp; Handover Notes.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-11 h-11 border border-[#171717]/20 hover:border-[#171717] flex items-center justify-center text-[#171717] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-11 h-11 border border-[#171717]/20 hover:border-[#171717] flex items-center justify-center text-[#171717] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-[#E8E3D8]/50 border border-[#171717]/10 p-5 sm:p-12">
          <div className="grid md:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="md:col-span-3 flex flex-col items-start gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#F8F6F0] border border-[#171717]/15 flex items-center justify-center text-[#C5A04D]">
                <User className="w-6 h-6 sm:w-7 sm:h-7 stroke-[1.4]" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-[#171717]">{current.customerName}</h3>
                <p className="text-xs text-[#282828]/75 mt-1">{current.projectLocation}</p>
                <p className="text-xs font-medium text-[#C5A04D] mt-1">{current.projectType}</p>
              </div>
            </div>

            <div className="md:col-span-9 md:border-l md:border-[#171717]/10 md:pl-10">
              <Quote className="w-6 h-6 sm:w-7 sm:h-7 text-[#C5A04D]/65 mb-4" />
              <p className="font-serif text-lg sm:text-2xl text-[#171717] leading-relaxed">
                {current.review}
              </p>
              <div className="mt-6 flex items-center justify-between gap-4 flex-wrap">
                <span className="text-xs text-[#282828]/70">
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
                        i === index ? "w-8 bg-[#171717]" : "w-3 bg-[#171717]/25 hover:bg-[#171717]/50"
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
