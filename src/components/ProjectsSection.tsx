import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Layers, MapPin, MessageCircle, X } from "lucide-react";
import {
  PROJECTS_DATA,
  ProjectCategory,
  ProjectItem,
  SITE_CONFIG,
} from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { ArchitecturalDiagram, SafeImage } from "./ArchitecturalVisuals";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "3D Elevations",
  "Exterior Designs",
  "Interior Designs",
  "House Plans",
  "Architectural Designs",
  "Construction Projects",
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [showAll, setShowAll] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeViewMode, setActiveViewMode] = useState<"gallery" | "floorplan">("gallery");
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  const desktopVisibleProjects =
    activeCategory === "All" && !showAll ? filteredProjects.slice(0, 6) : filteredProjects;

  const openProjectModal = (project: ProjectItem) => {
    setActiveProject(project);
    setActiveViewMode("gallery");
    setActiveImageIdx(0);
  };

  return (
    <section id="projects" className="py-8 sm:py-10 lg:py-12 bg-[#F8F6F0] border-b border-[#171717]/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 mb-4 sm:mb-5">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C5A04D] mb-1">
              Design &amp; Project Showcase
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.15] text-[#171717] text-balance">
              Our Work. Our Commitment.
            </h2>
          </div>

          <p className="text-xs text-[#282828]/85 max-w-md leading-relaxed">
            Selected 3D elevations, luxury interiors, house plans, and construction work
            <span className="lg:hidden"> · Swipe cards horizontally</span>.
          </p>
        </div>

        {/* Category Filters (single horizontal scroll row on mobile, wrapping neatly on desktop) */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto lg:flex-wrap border-b border-[#171717]/10 pb-3 mb-5 thin-scrollbar"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setShowAll(false);
                }}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-[#171717] text-[#F8F6F0]"
                    : "bg-transparent text-[#282828] hover:text-[#171717] hover:bg-[#E8E3D8]/70"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Horizontal scroll carousel on phone/tablet, 3-col grid on desktop */}
        <div className="flex lg:grid lg:grid-cols-3 gap-3.5 lg:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-2 lg:pb-0 thin-scrollbar">
          {filteredProjects.map((project, idx) => {
            const isContainedPlan = project.imageFit === "contain";
            const hiddenOnDesktop = !desktopVisibleProjects.some((p) => p.id === project.id);

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.35, delay: (idx % 3) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`group w-[265px] sm:w-[290px] lg:w-auto shrink-0 snap-start border border-[#171717]/10 bg-[#F8F6F0] flex flex-col justify-between transition-colors hover:border-[#C5A04D] ${
                  hiddenOnDesktop ? "lg:hidden" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => openProjectModal(project)}
                  className="text-left w-full flex-1 flex flex-col cursor-pointer"
                >
                  <div
                    className={`w-full overflow-hidden relative aspect-[4/3] ${
                      isContainedPlan ? "bg-white p-2.5 border-b border-[#171717]/10" : "bg-[#E8E3D8]"
                    }`}
                  >
                    <SafeImage
                      src={project.image}
                      alt={`${project.name} — ${project.category}`}
                      className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                        isContainedPlan
                          ? "object-contain"
                          : `object-cover ${project.objectPosition || "object-center"}`
                      }`}
                      fallbackTitle={project.name}
                    />
                  </div>

                  <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#282828]/75 mb-1">
                        <span className="font-semibold text-[#C5A04D]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.status}</span>
                      </div>

                      <h3 className="font-serif text-base sm:text-lg text-[#171717] group-hover:text-[#C5A04D] transition-colors leading-snug">
                        {project.name}
                      </h3>

                      <p className="mt-1 text-[11px] text-[#282828]/75 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#C5A04D] shrink-0" />
                        <span className="truncate">{project.configuration}</span>
                      </p>

                      <p className="mt-2 text-xs text-[#282828]/85 leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-[#171717]/10 flex items-center justify-between text-xs font-semibold text-[#171717]">
                      <span>View Project Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>

        {activeCategory === "All" && filteredProjects.length > 6 && (
          <div className="hidden lg:flex mt-6 justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 border border-[#171717]/25 hover:border-[#171717] bg-[#F8F6F0] hover:bg-[#171717] hover:text-[#F8F6F0] text-[#171717] text-xs font-semibold tracking-wider uppercase px-6 py-2.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              {showAll ? "Show Fewer Projects" : "View All Our Projects"}
            </button>
          </div>
        )}
      </div>

      {/* Individual Project Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-[#F8F6F0] max-w-4xl w-full max-h-[92vh] overflow-y-auto border border-[#171717]/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-[#F8F6F0]/95 backdrop-blur-sm border-b border-[#171717]/10 px-5 sm:px-9 py-4 sm:py-5 flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#282828]/75">
                  <span className="font-semibold text-[#C5A04D]">{activeProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.status}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-serif text-xl sm:text-3xl text-[#171717] mt-1"
                >
                  {activeProject.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project showcase"
                className="p-2 text-[#171717] hover:text-[#C5A04D] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-9 space-y-8">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveViewMode("gallery")}
                    className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      activeViewMode === "gallery"
                        ? "bg-[#171717] text-[#F8F6F0]"
                        : "bg-[#E8E3D8]/70 text-[#171717] hover:bg-[#E8E3D8]"
                    }`}
                  >
                    Project Visual / Drawing
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveViewMode("floorplan")}
                    className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      activeViewMode === "floorplan"
                        ? "bg-[#171717] text-[#F8F6F0]"
                        : "bg-[#E8E3D8]/70 text-[#171717] hover:bg-[#E8E3D8]"
                    }`}
                  >
                    Architectural Schematic
                  </button>
                </div>

                <span className="text-xs text-[#282828]/75">{activeProject.location}</span>
              </div>

              {activeViewMode === "gallery" ? (
                <div className="space-y-3">
                  <div className="w-full bg-white border border-[#171717]/10 overflow-hidden flex items-center justify-center">
                    <SafeImage
                      src={activeProject.galleryImages[activeImageIdx] || activeProject.image}
                      alt={`${activeProject.name} view ${activeImageIdx + 1}`}
                      className="max-h-[65vh] w-full object-contain"
                      fallbackTitle={activeProject.name}
                    />
                  </div>
                </div>
              ) : (
                <div className="aspect-[16/9] w-full">
                  <ArchitecturalDiagram
                    type={activeProject.diagramType}
                    label={`Architectural Concept · ${activeProject.configuration}`}
                    className="w-full h-full"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 border-y border-[#171717]/10">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#282828]/65 flex items-center gap-1">
                    <Layers className="w-3 h-3 text-[#C5A04D]" />
                    Configuration
                  </p>
                  <p className="text-sm font-semibold text-[#171717] mt-1">
                    {activeProject.configuration}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#282828]/65">Category</p>
                  <p className="text-sm font-semibold text-[#171717] mt-1">
                    {activeProject.category}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#282828]/65">Project Stage</p>
                  <p className="text-sm font-semibold text-[#171717] mt-1">
                    {activeProject.status}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-5">
                  <div>
                    <h4 className="font-serif text-xl text-[#171717] mb-2">Project Overview</h4>
                    <p className="text-sm text-[#282828] leading-relaxed">
                      {activeProject.description}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-[#171717] mb-1.5">Planning &amp; Zoning</h4>
                    <p className="text-sm text-[#282828]/85 leading-relaxed">
                      {activeProject.floorPlanNotes}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-[#171717] mb-1.5">
                      Detailing &amp; Finish Notes
                    </h4>
                    <p className="text-sm text-[#282828]/85 leading-relaxed">
                      {activeProject.elevationNotes}
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-[#E8E3D8]/50 p-6 border border-[#171717]/10">
                    <h4 className="font-serif text-lg text-[#171717] mb-4">Project Summary</h4>
                    <dl className="divide-y divide-[#171717]/10 text-sm">
                      {activeProject.specifications.map((spec) => (
                        <div key={spec.label} className="py-2.5 flex justify-between gap-4">
                          <dt className="text-[#282828]/75">{spec.label}</dt>
                          <dd className="font-medium text-[#171717] text-right">{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div>
                    <h4 className="font-serif text-lg text-[#171717] mb-2.5">Design Highlights</h4>
                    <ul className="space-y-2 text-sm text-[#282828]/90">
                      {activeProject.constructionDetails.map((detail) => (
                        <li key={detail} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 bg-[#C5A04D] mt-2 shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#171717]/10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#282828]/75">
                  Interested in a customized house plan, 3D elevation, or construction project
                  inspired by this work?
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${SITE_CONFIG.brandName}, I viewed "${activeProject.name}" (${activeProject.category}) on your website and would like to enquire about a similar project.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#171717] text-[#F8F6F0] hover:bg-[#282828] text-sm font-medium px-6 py-3 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A04D]" />
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
