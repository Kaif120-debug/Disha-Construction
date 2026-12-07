export type ProjectCategory =
  | "All"
  | "House Plans"
  | "Architectural Designs"
  | "3D Elevations"
  | "Interior Designs"
  | "Exterior Designs"
  | "Construction Projects";

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  image?: string;
  diagramType?: "houseplan" | "architectural" | "vastu" | "elevation";
  detailedScope: {
    overview: string;
    standards: string[];
    timelineNote: string;
  };
}

export interface ProjectItem {
  id: string;
  name: string;
  location: string;
  category: Exclude<ProjectCategory, "All">;
  configuration: string;
  status: string;
  isDemo: boolean;
  image?: string;
  imageFit?: "cover" | "contain";
  objectPosition?: string;
  galleryImages: string[];
  diagramType: "floorplan" | "architectural" | "elevation" | "vastu";
  description: string;
  floorPlanNotes: string;
  elevationNotes: string;
  specifications: {
    label: string;
    value: string;
  }[];
  constructionDetails: string[];
}

export interface ConstructionPackage {
  id: string;
  name: string;
  subtitle: string;
  pricePlaceholder: string;
  recommendedFor: string;
  foundation: string;
  structural: string;
  walls: string;
  flooring: string;
  doorsWindows: string;
  electrical: string;
  plumbing: string;
  painting: string;
  includedMaterials: string[];
  exclusions: string[];
}

export interface DishaServiceRateItem {
  id: string;
  service: string;
  unit: string;
  ratePlaceholder: string;
  scopeNote: string;
}

export interface JourneyStep {
  step: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface TestimonialSlot {
  id: string;
  customerName: string;
  projectLocation: string;
  projectType: string;
  review: string;
  isVerifiedPlaceholder: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: "Disha Construction And Consultancy",
  shortBrandName: "Disha Construction & Consultancy",
  businessCategories:
    "Architectural Design | Construction | Building Planning | Interior & Exterior Design | Vastu Consultancy",
  serviceIndicator: "PLAN | DESIGN | APPROVAL | CONSTRUCTION",
  heroHeadline: "Turning Your Vision\nInto Reality.",
  heroSubheading:
    "From architectural planning and building design to construction and beautiful interiors, we provide complete solutions to bring your dream spaces to life.",
  heroImage: "/assets/aistudio/image_a7d5b221.png",
  aboutImage: "/src/assets/images/about_architectural_studio_1796580623181.jpg",
  aboutHeading: "Thoughtful Designs. Strong Foundations. Beautiful Spaces.",
  aboutDescription:
    "Disha Construction And Consultancy is focused on architectural planning and designing spaces that reflect the vision and requirements of our clients. From house planning and architectural design to interior and exterior design, we aim to provide comprehensive solutions for creating functional and beautiful spaces.",
  contact: {
    phoneDisplay: "+91 70045 22371",
    phoneHref: "tel:+917004522371",
    email: "enquiries@dishaconstruction.example",
    officeAddress: "Near Millan Press, Purnia, Bihar, India",
    businessHours: "Monday – Saturday · 9:30 AM to 6:30 PM",
    mapEmbedLabel: "Near Millan Press, Purnia, Bihar, India",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Near+Millan+Press,+Purnia,+Bihar,+India",
    socials: {
      facebook: "https://www.facebook.com/share/1Hv7jG2pbE/",
      instagram: "", // Pending confirmation of exact Instagram handle
      instagramNote: "Instagram handle pending confirmation — configure in siteConfig.ts",
    },
  },
  // Populate only when verified company data is supplied
  companyStats: [] as { label: string; value: string }[],
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "house-plan",
    index: "01",
    title: "House Plan",
    tagline: "Practical, light-filled residential layouts tailored to your family.",
    description:
      "Customized residential house plans designed around plot dimensions, natural ventilation, circulation flow, and day-to-day family living.",
    deliverables: [
      "Residential House Plans",
      "Floor Plan Design",
      "Space Planning",
      "Functional Layouts",
      "Customized House Planning",
    ],
    diagramType: "houseplan",
    detailedScope: {
      overview:
        "Every plot carries unique solar orientation, road access, and family needs. We craft clear, build-ready floor plans that eliminate wasted passages and maximize usable living area.",
      standards: [
        "Detailed room dimensions, furniture zoning, and circulation checks",
        "Natural daylighting and cross-ventilation orientation",
        "Parking, staircase, and utility placement tailored to plot width",
        "Iterative plan revisions aligned with client feedback",
      ],
      timelineNote: "Schedule and scope confirmed during initial requirement consultation.",
    },
  },
  {
    id: "architectural-designing",
    index: "02",
    title: "Architectural Designing",
    tagline: "Cohesive 2D precision and photorealistic 3D architectural vision.",
    description:
      "Complete architectural drawings, 2D floor plans, and modern 3D elevations turning conceptual space planning into buildable design documentation.",
    deliverables: [
      "Architectural Drawings",
      "2D Floor Plans",
      "3D Elevation",
      "Modern House Designs",
      "Building Layout Planning",
    ],
    diagramType: "architectural",
    detailedScope: {
      overview:
        "Our architectural designing practice bridges aesthetic proportion with construction clarity—producing working drawings and exterior elevation visualizations before execution starts.",
      standards: [
        "Accurate 2D working plans for masonry, openings, and levels",
        "Photorealistic 3D elevation modeling with material & lighting studies",
        "Modern residential and contemporary building layout planning",
        "Coordinated structural and elevation alignment",
      ],
      timelineNote: "Delivered sequentially across concept, 2D working, and 3D stages.",
    },
  },
  {
    id: "interior-design",
    index: "03",
    title: "Interior Design",
    tagline: "Calm, functional interiors crafted around your lifestyle.",
    description:
      "Thoughtful living rooms, bedrooms, modular kitchens, false ceilings, and layered lighting planned to optimize every square foot indoors.",
    deliverables: [
      "Living Room Interiors",
      "Bedroom Interiors",
      "Modular Kitchen",
      "False Ceiling",
      "Lighting Design",
      "Space Optimization",
    ],
    image: "/src/assets/images/service_luxury_interiors_1796580623279.jpg",
    detailedScope: {
      overview:
        "From cohesive material palettes and bespoke storage joinery to warm ambient lighting, our interior designs harmonize comfort, utility, and refined aesthetics.",
      standards: [
        "Living room & dining spatial styling with bespoke TV and display units",
        "Ergonomic modular kitchen layouts and bedroom wardrobe planning",
        "False ceiling profiles integrated with cove, ambient, and task lighting",
        "Smart space optimization for compact and spacious residences alike",
      ],
      timelineNote: "Interior concepts can begin alongside structural or finishing stages.",
    },
  },
  {
    id: "exterior-design",
    index: "04",
    title: "Exterior Design",
    tagline: "Distinctive modern building facades and lasting curb presence.",
    description:
      "Contemporary building elevations, front elevation articulation, facade detailing, and balanced exterior colour combinations engineered for weather durability.",
    deliverables: [
      "Modern Building Elevations",
      "Front Elevation",
      "Exterior Finishing",
      "Facade Design",
      "Exterior Colour Combinations",
    ],
    image: "/src/assets/images/project_duplex_residence_1796580623750.jpg",
    detailedScope: {
      overview:
        "Your building's exterior sets its architectural signature. We compose balanced volumes, projections, louvers, cladding textures, and colour schemes that age gracefully.",
      standards: [
        "3D front and corner elevation studies with proportional detailing",
        "Material specification across stone cladding, wood louvers, and textures",
        "Curated exterior colour palettes tested for daylight balance",
        "Weather-resilient balcony railings, pergolas, and boundary treatments",
      ],
      timelineNote: "Finalized prior to superstructure masonry and exterior plastering.",
    },
  },
  {
    id: "vastu-consultancy",
    index: "05",
    title: "Vastu Consultancy",
    tagline: "Balanced directional planning aligned with modern architecture.",
    description:
      "Practical Vastu-based planning, room placement consultation, and layout guidance integrated naturally into contemporary residential designs.",
    deliverables: [
      "Vastu-Based Planning",
      "Room Placement Consultation",
      "Layout Guidance",
    ],
    diagramType: "vastu",
    detailedScope: {
      overview:
        "We blend traditional Vastu principles with modern architectural functionality—ensuring natural light, airflow, and directional harmony without compromising spatial usability.",
      standards: [
        "Plot orientation and entrance placement assessment",
        "Directional zoning for kitchen, master suite, pooja room, and utilities",
        "Remedial layout guidance for existing floor plans or irregular plots",
        "Seamless integration with 2D architectural drawings",
      ],
      timelineNote: "Conducted during initial house planning or pre-construction review.",
    },
  },
  {
    id: "construction-consultancy",
    index: "06",
    title: "Construction And Consultancy",
    tagline: "Structured planning, approvals, estimation, and site execution.",
    description:
      "Complete residential construction, project estimation, building approval assistance, and end-to-end construction consultancy under clear communication.",
    deliverables: [
      "Residential Construction",
      "Construction Planning",
      "Building Approval Assistance",
      "Project Estimation",
      "Complete Construction Consultancy",
    ],
    image: "/src/assets/images/service_turnkey_construction_1796580622634.jpg",
    detailedScope: {
      overview:
        "We support homeowners through planning, estimation, statutory approvals, and residential construction—providing disciplined supervision and transparent guidance at every step.",
      standards: [
        "Detailed construction planning and milestone scheduling",
        "Drawing preparation and building approval assistance",
        "Transparent project estimation and itemized scope clarity",
        "Supervised residential construction from foundation to handover",
      ],
      timelineNote: "Project timelines and execution phases defined per approved drawings.",
    },
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "disha-louver-g2-elevation",
    name: "Box-Frame Louver G+2 Residence",
    location: "Disha Construction And Consultancy Studio",
    category: "3D Elevations",
    configuration: "G + 2 Independent Residence",
    status: "3D Elevation Design",
    isDemo: false,
    image: "/assets/projects/elev_disha_louver_g2.png",
    imageFit: "cover",
    objectPosition: "object-bottom",
    galleryImages: ["/assets/projects/elev_disha_louver_g2.png"],
    diagramType: "elevation",
    description:
      "Contemporary G+2 residential 3D elevation pairing crisp cantilevered white box balconies, backlit wood-finish balcony soffits, laser-cut metallic jaali screens, and full-height vertical fin louvers.",
    floorPlanNotes:
      "Ground-level covered stilt/porch parking bay with a stepped main entry foyer separated from perimeter planter beds.",
    elevationNotes:
      "Balanced espresso brown and warm cream plaster volumes accented by perforated CNC gates, stone-clad pier uplights, and recessed ceiling warm LEDs.",
    specifications: [
      { label: "Category", value: "3D Elevations" },
      { label: "Building Type", value: "G + 2 Independent Home" },
      { label: "Key Finishes", value: "Wooden Soffits, CNC Jaali & Louvers" },
      { label: "Scope", value: "3D Exterior Elevation & Lighting Study" },
    ],
    constructionDetails: [
      "Full-height vertical fin screening framing the left staircase & balcony bay.",
      "Double-height cantilevered balcony boxes with toughened glass balustrades.",
      "Coordinated boundary wall lighting and perforated double-leaf sliding gate.",
    ],
  },
  {
    id: "disha-brick-3story-elevation",
    name: "Brick Cladding & Timber Soffit Residence",
    location: "Disha Construction And Consultancy Studio",
    category: "3D Elevations",
    configuration: "G + 2 Contemporary Home",
    status: "3D Elevation Design",
    isDemo: false,
    image: "/assets/projects/elev_disha_brick_3story.png",
    imageFit: "cover",
    objectPosition: "object-bottom",
    galleryImages: ["/assets/projects/elev_disha_brick_3story.png"],
    diagramType: "elevation",
    description:
      "Three-story urban house elevation blending rustic exposed wire-cut brick cladding, floating white cantilever frames, warm timber-lined balcony ceilings, and top-level pergola louver detailing.",
    floorPlanNotes:
      "Covered driveway ramp with dedicated pedestrian entry steps, front planter strip, and upper stacked living balconies.",
    elevationNotes:
      "Warm linear cove lights outline every wooden balcony soffit, paired with a glowing backlit CNC jaali compound wall.",
    specifications: [
      { label: "Category", value: "3D Elevations" },
      { label: "Building Type", value: "G + 2 Urban Residence" },
      { label: "Facade Materials", value: "Exposed Brick, Plaster & Timber Louvers" },
      { label: "Scope", value: "Front 3D Elevation & Boundary Design" },
    ],
    constructionDetails: [
      "Asymmetrical cantilevered slab geometry creating covered outdoor sit-outs.",
      "CNC-cut decorative light screen integrated directly beside the pedestrian gate.",
      "Weather-resistant brick tile cladding contrasted against charcoal structural bands.",
    ],
  },
  {
    id: "slate-cnc-townhouse-elevation",
    name: "Slate Blue & CNC Courtyard Townhouse",
    location: "Urban Frontage Concept",
    category: "3D Elevations",
    configuration: "G + 2 Compact City Residence",
    status: "3D Elevation Design",
    isDemo: false,
    image: "/assets/projects/elev_slate_townhouse.png",
    imageFit: "cover",
    objectPosition: "object-[center_35%]",
    galleryImages: ["/assets/projects/elev_slate_townhouse.png"],
    diagramType: "elevation",
    description:
      "Refined vertical urban residence combining fluted slate-blue cladding, a double-height recessed window bay, delicate white geometric jaali screening, and a backlit CNC tree motif at the terrace parapet.",
    floorPlanNotes:
      "Separated pedestrian gate and wide metallic driveway gate leading into shaded ground-floor living and foyer spaces.",
    elevationNotes:
      "Louvered terrace pergola with lush parapet planters softens the crisp white horizontal bands and warm teak balcony soffit.",
    specifications: [
      { label: "Category", value: "3D Elevations" },
      { label: "Building Type", value: "G + 2 Townhouse" },
      { label: "Signature Accent", value: "CNC Tree Panel & Double-Height Glazing" },
      { label: "Scope", value: "Exterior Facade & Gate Detailing" },
    ],
    constructionDetails: [
      "Double-height vertical window shaft flooding the stairwell and upper foyer with daylight.",
      "Custom geometric jaali panel providing balcony privacy without blocking airflow.",
      "Warm architectural sconces highlighting the fluted dark blue feature wall.",
    ],
  },
  {
    id: "cantilever-terrace-duplex",
    name: "Cantilever Box & Timber Gate Duplex",
    location: "Residential Exterior Design",
    category: "Exterior Designs",
    configuration: "G + 1 Modern Duplex",
    status: "Exterior Elevation",
    isDemo: false,
    image: "/assets/projects/elev_cantilever_duplex.png",
    imageFit: "cover",
    objectPosition: "object-[center_35%]",
    galleryImages: ["/assets/projects/elev_cantilever_duplex.png"],
    diagramType: "elevation",
    description:
      "Duplex residential exterior featuring a bold white cantilevered balcony frame, perforated grey stone jaali screen wall, dark vertical side fins, and a warm wood-textured driveway gate.",
    floorPlanNotes:
      "Split upper terrace connecting an enclosed glass-railed master balcony with an open louvered lounge deck.",
    elevationNotes:
      "Textured concrete-finish blocks paired with warm wood slats and vertical security grills on the compound wall.",
    specifications: [
      { label: "Category", value: "Exterior Designs" },
      { label: "Building Type", value: "G + 1 Duplex Home" },
      { label: "Cladding & Screening", value: "Concrete Texture, Wood & Jaali" },
      { label: "Scope", value: "3D Exterior & Compound Wall Design" },
    ],
    constructionDetails: [
      "Projected upper terrace frame fitted with perimeter LED cove strip lighting.",
      "Dual-zone compound wall mixing vertical metal bars with wood-panel inserts.",
      "Balanced massing suited for independent family plots.",
    ],
  },
  {
    id: "modernist-white-cantilever-villa",
    name: "Modernist Cantilever & Garden Villa",
    location: "Residential Exterior Design",
    category: "Exterior Designs",
    configuration: "3-Level Contemporary Villa",
    status: "Exterior Elevation",
    isDemo: false,
    image: "/assets/projects/ext_modernist_villa.png",
    imageFit: "cover",
    objectPosition: "object-center",
    galleryImages: ["/assets/projects/ext_modernist_villa.png"],
    diagramType: "architectural",
    description:
      "Minimalist three-level luxury villa defined by sweeping white horizontal cantilevers, floor-to-ceiling black aluminum glazing, glass balustrades, and a planted timber-slat terrace pergola.",
    floorPlanNotes:
      "Seamless ground-floor indoor-outdoor living spaces opening directly onto a raised plinth walkway and manicured front lawn.",
    elevationNotes:
      "Deep recessed facade boxes protect full-height glass panes from harsh glare while showcasing warm interior illumination at dusk.",
    specifications: [
      { label: "Category", value: "Exterior Designs" },
      { label: "Building Type", value: "3-Level Contemporary Villa" },
      { label: "Key Elements", value: "Glazing, Cantilever Slabs & Rooftop Pergola" },
      { label: "Scope", value: "Architectural Exterior & Landscape Concept" },
    ],
    constructionDetails: [
      "Stepped concrete entry stairs integrated cleanly along the raised terrace plinth.",
      "Recessed rooftop timber-louver ceiling framing lush green terrace planters.",
      "Frameless glass balcony railings preserving unobstructed garden views.",
    ],
  },
  {
    id: "timber-stone-luxury-villa",
    name: "Natural Stone & Timber Louver Villa",
    location: "Residential Exterior Design",
    category: "Exterior Designs",
    configuration: "G + 2 Luxury Villa",
    status: "Exterior Elevation",
    isDemo: false,
    image: "/assets/projects/ext_timber_stone_villa.png",
    imageFit: "cover",
    objectPosition: "object-center",
    galleryImages: ["/assets/projects/ext_timber_stone_villa.png"],
    diagramType: "architectural",
    description:
      "Signature three-level villa combining stacked charcoal natural stone piers, angled cedar-wood window surrounds, double-height black grid glazing, vertical timber privacy louvers, and a shaded undercroft porch.",
    floorPlanNotes:
      "Central double-height grand wooden entry portal flanked by full-glass living bays and a covered vehicle porch on the right.",
    elevationNotes:
      "Architectural linear LED strips embedded into the concrete boundary wall complement warm up-down stone pier sconces.",
    specifications: [
      { label: "Category", value: "Exterior Designs" },
      { label: "Building Type", value: "G + 2 Luxury Villa" },
      { label: "Palette", value: "Split Slate Stone, Cedar Timber & Black Grid Glass" },
      { label: "Scope", value: "Architectural Concept & Exterior Styling" },
    ],
    constructionDetails: [
      "Deep bevelled wood-lined cantilever box framing the upper bedroom suites.",
      "Vertical timber louver screen shielding the upper-left private terrace.",
      "Integrated paved driveway leading beneath the cantilevered right wing.",
    ],
  },
  {
    id: "marble-cove-living-lounge",
    name: "Marble Feature Wall & Cove-Lit Living Lounge",
    location: "Residential Interior Design",
    category: "Interior Designs",
    configuration: "Living & Media Lounge Interior",
    status: "Interior Design Showcase",
    isDemo: false,
    image: "/assets/projects/interior_living_lounge.png",
    imageFit: "cover",
    objectPosition: "object-center",
    galleryImages: ["/assets/projects/interior_living_lounge.png"],
    diagramType: "floorplan",
    description:
      "Warm luxury living room interior anchored by a book-matched grey marble TV wall, dual backlit timber display niches, layered perimeter cove false ceiling, and floor-to-ceiling sliding patio doors.",
    floorPlanNotes:
      "Generous L-shaped neutral sectional sofa arranged around a stone-top coffee table to preserve open garden circulation.",
    elevationNotes:
      "3000K recessed strip lighting across both the stepped ceiling soffit and polished shelving creates a cohesive, inviting evening ambiance.",
    specifications: [
      { label: "Category", value: "Interior Designs" },
      { label: "Space", value: "Main Living & Entertainment Lounge" },
      { label: "Key Finishes", value: "Marble Cladding, Cove Ceiling & Custom Millwork" },
      { label: "Scope", value: "False Ceiling, Lighting, Wall & Furniture Layout" },
    ],
    constructionDetails: [
      "Recessed multi-level gypsum ceiling with concealed black HVAC/linear slit detailing.",
      "High-gloss veined stone flooring reflecting perimeter cove lighting cleanly.",
      "Full-height dark-framed glass sliders connecting the lounge to the side garden court.",
    ],
  },
  {
    id: "single-level-family-plan",
    name: "Single-Level Family Residence Plan",
    location: "2D House Plan Showcase",
    category: "House Plans",
    configuration: "2-Bedroom Residence, Study & Double Garage",
    status: "2D Floor Plan",
    isDemo: false,
    image: "/assets/projects/plan_single_level_home.png",
    imageFit: "contain",
    objectPosition: "object-center",
    galleryImages: ["/assets/projects/plan_single_level_home.png"],
    diagramType: "floorplan",
    description:
      "North-oriented single-level residential floor plan uniting an enclosed double car garage, sheltered entry foyer, spacious living-dining core opening to a rear alfresco patio, kitchen with pantry, private study, and two bedroom suites.",
    floorPlanNotes:
      "Clear functional zoning places the private master suite (with walk-in wardrobe and ensuite) and bedroom wing on the east side away from garage and service traffic.",
    elevationNotes:
      "Large rear sliding openings link the living room directly onto a covered 4.0m × 3.5m alfresco terrace for indoor-outdoor entertaining.",
    specifications: [
      { label: "Category", value: "House Plans" },
      { label: "Configuration", value: "2 Bed + Study + Alfresco + Double Garage" },
      { label: "Drawing Type", value: "Dimensioned Metric 2D Floor Plan" },
      { label: "Orientation", value: "North Arrow & Scale Reference Included" },
    ],
    constructionDetails: [
      "Dedicated kitchen pantry tucked conveniently between cooking and dining zones.",
      "Private study positioned near the foyer for quiet home-office use.",
      "Zero wasted passage space with direct cross-ventilation through living and alfresco doors.",
    ],
  },
  {
    id: "narrow-tapered-mixed-use-plan",
    name: "Linear Mixed-Use Plan (Shops + 5 Rooms)",
    location: "2D House & Commercial Plan",
    category: "House Plans",
    configuration: "2 Front Shops + 5-Bedroom Ground Layout",
    status: "2D CAD Layout",
    isDemo: false,
    image: "/assets/projects/plan_narrow_mixed_use.png",
    imageFit: "contain",
    objectPosition: "object-center",
    galleryImages: ["/assets/projects/plan_narrow_mixed_use.png"],
    diagramType: "floorplan",
    description:
      "Space-optimized architectural floor plan tailored for a narrow tapered site, integrating two street-facing commercial retail shops with a dedicated 5-foot side passage leading to a central staircase, shared bath utility, and five sequential bedrooms.",
    floorPlanNotes:
      "Independent 5'-0\" wide side corridor ensures residential privacy and continuous rear access completely separate from the two front shopfronts.",
    elevationNotes:
      "4'-0\" front structural projection overhangs the retail entrance, while angled rear planning maximizes usable bedroom geometry on the tapered boundary.",
    specifications: [
      { label: "Category", value: "House Plans" },
      { label: "Configuration", value: "2 Commercial Shops + 5 Bedrooms + Stair Core" },
      { label: "Circulation", value: "Dedicated 5'-0\" Wide Side Corridor" },
      { label: "Scope", value: "Custom Irregular-Site Space Planning" },
    ],
    constructionDetails: [
      "Efficient structural column grid aligned along corridor and room partition walls.",
      "Central staircase and toilet-cum-bath core placed to serve all five rooms cleanly.",
      "Precision angled rear bedroom layout converting an irregular plot edge into usable space.",
    ],
  },
  {
    id: "curved-corner-working-plan",
    name: "Curved-Corner Architectural Working Plan",
    location: "2D Architectural Working Drawing",
    category: "Architectural Designs",
    configuration: "Grid-Referenced Open Span Layout",
    status: "Technical Working Drawing",
    isDemo: false,
    image: "/assets/projects/plan_curved_corner.png",
    imageFit: "contain",
    objectPosition: "object-center",
    galleryImages: ["/assets/projects/plan_curved_corner.png"],
    diagramType: "architectural",
    description:
      "Detailed metric architectural floor plan drafted along numbered structural grid lines, highlighted by an expressive R3500 curved corner wall, recessed left-wing staircase core, and cross-referenced section/elevation markers.",
    floorPlanNotes:
      "Clear open structural spans organized along Axes 1, 2, and 3 with exact wall thicknesses, window opening widths, and staircase riser layouts.",
    elevationNotes:
      "Section callouts (A103 through A106) coordinate directly with architectural elevations and structural framing sheets.",
    specifications: [
      { label: "Category", value: "Architectural Designs" },
      { label: "Feature Geometry", value: "R3500 Curved Corner Radius" },
      { label: "Documentation", value: "Grid Axes & Section Callouts (A103–A106)" },
      { label: "Scope", value: "Metric 2D Working Drawing" },
    ],
    constructionDetails: [
      "Complete cumulative dimension chains around all four perimeters for site layout accuracy.",
      "Separated staircase enclosure preserving uninterrupted floor area in the main bay.",
      "Ready for structural coordination and elevation detailing.",
    ],
  },
  {
    id: "g2-rcc-column-structural-drawing",
    name: "G+2 Residential RCC Column Structural Layout",
    location: "Structural Working Drawing",
    category: "Architectural Designs",
    configuration: "G + 2 Column Grid & Reinforcement Schedule",
    status: "Structural Engineering Sheet",
    isDemo: false,
    image: "/assets/projects/struct_g2_column_layout.png",
    imageFit: "contain",
    objectPosition: "object-center",
    galleryImages: ["/assets/projects/struct_g2_column_layout.png"],
    diagramType: "architectural",
    description:
      "Comprehensive structural working drawing for a proposed G+2 residential building, presenting exact column grid centerlines (Axes A–D / 1–5), column sizing categories (C1–C5), stirrup/tie bending configurations, and vertical lap-splice details.",
    floorPlanNotes:
      "Color-coded structural schedule maps every column orientation and rebar count (Fe 500 grade steel, M20 concrete mix) for error-free contractor execution.",
    elevationNotes:
      "Includes both intermediate floor beam-column junction details and top-level anchorage hooks (Ld development length).",
    specifications: [
      { label: "Category", value: "Architectural Designs" },
      { label: "Structure Type", value: "Proposed G + 2 Residential Building" },
      { label: "Column Schedule", value: "C1 to C5 Rebar & Tie Detailing" },
      { label: "Scope", value: "Structural Column Centerline & Rebar Sheet" },
    ],
    constructionDetails: [
      "Clear reinforcement cover, lap length zone, and stirrup spacing (6\"/7\" c/c) specified.",
      "Dedicated cross-sections illustrating closed hook ties for every column dimension.",
      "Eliminates site ambiguity during footing excavation and column starter layout.",
    ],
  },
  {
    id: "commercial-showroom-workshop-plan",
    name: "Commercial Automobile Showroom & Workshop Master Plan",
    location: "Commercial CAD Planning",
    category: "Architectural Designs",
    configuration: "Showroom, Service Reception & Multi-Bay Workshop",
    status: "Commercial Master Layout",
    isDemo: false,
    image: "/assets/projects/plan_commercial_showroom.png",
    imageFit: "contain",
    objectPosition: "object-center",
    galleryImages: ["/assets/projects/plan_commercial_showroom.png"],
    diagramType: "architectural",
    description:
      "Large-scale commercial architectural CAD layout planned along a 25-foot survey road, organizing customer reception, service advisor desks, lounge, mechanical/EV/ADAS/alignment bays, paint booth, spare parts zoning, and structured vehicle parking.",
    floorPlanNotes:
      "19×13 structural grid coordinates customer-facing reception zones cleanly away from heavy mechanical workshop bays, washing bays, and ETP utilities.",
    elevationNotes:
      "Complete equipment & bay checklist verifies circulation clearances for two-post lifts, four-post wheel alignment, and multi-vehicle entry/exit ramps.",
    specifications: [
      { label: "Category", value: "Architectural Designs" },
      { label: "Facility Scope", value: "Commercial Showroom & Service Workshop" },
      { label: "Road Frontage", value: "Aligned to 25' Wide Survey Road" },
      { label: "Documentation", value: "Grid Plan & Functional Bay Matrix" },
    ],
    constructionDetails: [
      "Zoning integrates 25 parking bays, 6 commercial bays, EV bays, ADAS bay, and spare parts.",
      "Dedicated mechanical rooms: compressor room, used oil room, scrap yard, and ETP plant.",
      "Clear structural grid annotations and cross-referenced working notes.",
    ],
  },
  {
    id: "commercial-roof-stair-core-plan",
    name: "Multi-Axis Commercial Roof & Staircase Core Plan",
    location: "Commercial Architectural Drawing",
    category: "Architectural Designs",
    configuration: "Dual Lift/Staircase Lobby & Roof Slope Plan",
    status: "Technical Roof Drawing",
    isDemo: false,
    image: "/assets/projects/plan_commercial_roof.png",
    imageFit: "contain",
    objectPosition: "object-center",
    galleryImages: ["/assets/projects/plan_commercial_roof.png"],
    diagramType: "architectural",
    description:
      "Complex skewed-site commercial roof plan drafted across Grids 1–20 and A–Q, detailing dual vertical staircase blocks, a 2m-wide central lift lobby, directional rooftop rainwater slopes, skylight/cutout framing, and enlarged staircase roof details.",
    floorPlanNotes:
      "Handles non-orthogonal site boundaries cleanly by locking primary lift lobby axes orthogonal while adapting perimeter bays seamlessly.",
    elevationNotes:
      "Includes section markers (E2, E3, E4), finished roof levels (+23.55 to +26.20), and aluminum box-section parapet details.",
    specifications: [
      { label: "Category", value: "Architectural Designs" },
      { label: "Drawing Type", value: "Commercial Roof & Staircase Core Plan" },
      { label: "Grid System", value: "20-Axis Orthogonal + Skewed Boundary Grid" },
      { label: "Scope", value: "Terrace Slope, Cutout & Core Detailing" },
    ],
    constructionDetails: [
      "Precision slope arrows and rainwater drainage zoning across multiple terrace decks.",
      "Dual vertical circulation cores connected via a central 2m lift lobby.",
      "Enlarged detail callouts ensuring exact formwork accuracy on angled edges.",
    ],
  },
  {
    id: "ongoing-rcc-brick-site-execution",
    name: "On-Site G+2 RCC Frame & Masonry Execution",
    location: "Active Construction Site",
    category: "Construction Projects",
    configuration: "G + 2 Residential Structure (Masonry Stage)",
    status: "Ongoing Site Construction",
    isDemo: false,
    image: "/assets/projects/const_rcc_brick_site.png",
    imageFit: "cover",
    objectPosition: "object-center",
    galleryImages: ["/assets/projects/const_rcc_brick_site.png"],
    diagramType: "architectural",
    description:
      "Live residential construction project progressing through second-floor brick masonry and parapet work over an engineered RCC column-beam frame featuring symmetrically projected balconies and a central double-height staircase shaft.",
    floorPlanNotes:
      "Balanced dual-wing residential floor plate separated by a central vertical stairwell core and flanked by wide front balcony cantilevers.",
    elevationNotes:
      "Symmetrical front window apertures with subtle segmented-arch lintel profiles and clean cantilevered slab projections ready for exterior plastering.",
    specifications: [
      { label: "Category", value: "Construction Projects" },
      { label: "Structure Stage", value: "RCC Superstructure & Brick Masonry" },
      { label: "Structural System", value: "RCC Column-Beam Frame + Red Brick Masonry" },
      { label: "Status", value: "Active Site Execution" },
    ],
    constructionDetails: [
      "First-class red brick masonry laid in plumb lines with projected balcony cantilevers.",
      "Dedicated central staircase tower providing natural stairwell daylighting.",
      "Supervised structural execution transitioning smoothly from slab casting to finishing stages.",
    ],
  },
];

export const PACKAGES_DATA: ConstructionPackage[] = [
  {
    id: "basic",
    name: "Basic Package",
    subtitle: "Essential Residential Build",
    pricePlaceholder: "Starting from ₹____ / sq.ft.",
    recommendedFor: "Budget-focused independent houses & functional residential builds",
    foundation: "Earthwork excavation up to 5 ft; PCC 1:4:8 bed; RCC isolated footings per structural design.",
    structural: "IS-certified Fe 500/550 steel; M20 grade concrete; standard 10 ft floor height.",
    walls: "9-inch outer & 4.5-inch inner solid blocks or standard kiln bricks in cement mortar.",
    flooring: "Standard vitrified tiles (600×600mm) in living & bedrooms; anti-skid ceramic tiles in wet areas.",
    doorsWindows: "Seasoned hardwood main frame with flush/veneer shutter; UPVC/aluminium sliding windows.",
    electrical: "ISI FRLS concealed copper wiring; standard modular switches; DB & earthing provision.",
    plumbing: "ISI CPVC/UPVC concealed piping; standard white sanitary ware and chrome-plated fixtures.",
    painting: "2 coats interior putty, primer & economy emulsion; exterior primer & weather-coat emulsion.",
    includedMaterials: [
      "2D Floor Plan & Basic Elevation",
      "Standard Structural Drawings",
      "OPC/PPC Cement, M-Sand, P-Sand & Aggregate",
      "Plinth-level anti-termite treatment",
    ],
    exclusions: [
      "Statutory building approval fees & utility deposits",
      "Compound wall, borewell, sump & septic tank (quoted separately)",
      "Modular interiors, wardrobes & false ceilings",
    ],
  },
  {
    id: "standard",
    name: "Standard Package",
    subtitle: "Balanced Family Home Specification",
    pricePlaceholder: "Starting from ₹____ / sq.ft.",
    recommendedFor: "Modern family independent houses & duplex homes",
    foundation: "Verified soil-based excavation; PCC bed; RCC footings with plinth beam & damp-proof course.",
    structural: "Fe 550D primary steel; M20/M25 concrete; 10 ft floor-to-floor height.",
    walls: "First-class wire-cut bricks or AAC blocks; double-coat exterior plaster with joint mesh.",
    flooring: "Double-charged vitrified tiles (800×800mm); granite kitchen counter & staircase treads.",
    doorsWindows: "First-grade teak main door frame & shutter; engineered bedroom doors; UPVC windows with grills.",
    electrical: "FRLS concealed copper wiring; branded modular switches; AC, geyser & inverter points.",
    plumbing: "Branded CPVC & SWR pipes; standard luxury sanitary & CP fittings; terrace waterproofing.",
    painting: "2 coats putty, primer & washable interior emulsion; weatherproof exterior emulsion.",
    includedMaterials: [
      "House Plan, 3D Elevation & Structural Drawings",
      "Standard Underground Sump & Overhead Tank",
      "SS Staircase Handrail",
      "Dedicated site supervision & regular progress updates",
    ],
    exclusions: [
      "Government sanction charges & utility connection deposits",
      "Elevator shaft & lift machinery (if applicable)",
      "Custom interior woodwork & modular kitchen",
    ],
  },
  {
    id: "premium",
    name: "Premium Package",
    subtitle: "Refined Architectural & Material Tier",
    pricePlaceholder: "Starting from ₹____ / sq.ft.",
    recommendedFor: "Custom architect-designed homes & signature duplex residences",
    foundation: "Soil-tested foundation engineering; waterproofed RCC plinth beams & sub-soil termite barrier.",
    structural: "Primary Fe 550D steel; M25 concrete; 10.5–11 ft floor height with sunken wet slabs.",
    walls: "Premium wire-cut bricks / high-density AAC blocks; fiber-mesh crack-resistant plastering.",
    flooring: "Large-format glazed porcelain slabs; natural granite or marble foyer & staircase.",
    doorsWindows: "Burma/Ghana teak main door with brass hardware; veneer room doors; 3-track UPVC windows with mesh.",
    electrical: "Branded FRLS wires; designer modular switch series; EV & smart distribution readiness.",
    plumbing: "Premium concealed cisterns, diverters & rain showers; dual-coat terrace & bathroom waterproofing.",
    painting: "Luxury matte/velvet interior emulsion; textured exterior facade accents with elastomeric shield.",
    includedMaterials: [
      "Complete 2D/3D Architectural & Structural Drawings",
      "Toughened Glass Balcony Railings",
      "Solar Plumbing Provision & Rainwater Harvesting",
      "Front Compound Wall & Standard Entrance Gate",
    ],
    exclusions: [
      "Statutory authority fees & service connection charges",
      "Movable furniture, modular kitchen & bespoke wardrobes",
      "Landscape irrigation & swimming pool",
    ],
  },
  {
    id: "luxury",
    name: "Luxury Package",
    subtitle: "Bespoke Turnkey Architecture & Finishes",
    pricePlaceholder: "Starting from ₹____ / sq.ft.",
    recommendedFor: "Flagship luxury residences & end-to-end custom architecture",
    foundation: "Comprehensive geotechnical engineering; raft/pile options where needed; crystalline waterproofing.",
    structural: "Primary Fe 550D steel; M25/M30 concrete; double-height volumes & cantilevered slabs.",
    walls: "Thermal masonry paired with natural stone cladding & architectural exterior louvers.",
    flooring: "Italian marble / travertine in primary zones; engineered wood & honed stone decks.",
    doorsWindows: "Custom Burma teak main door; acoustic system aluminium glazing systems.",
    electrical: "Automation-ready concealed conduits; designer switch plates; surge protection.",
    plumbing: "Premium concealed bath fixtures; pressurized water supply & heat-pump provision.",
    painting: "Mineral limewash / luxury matte interiors; architectural stone & textured weather shield.",
    includedMaterials: [
      "Full Architectural, Interior Concept, Structural & MEP Drawings",
      "Building Approval Drawing & Liaison Assistance",
      "Glass Balustrades, Facade Louvers & Compound Wall",
      "Senior Project Supervision & Weekly Reporting",
    ],
    exclusions: [
      "Actual municipal/government fees & utility deposits",
      "Home elevator equipment & movable furnishings",
      "Bespoke interior carpentry (quoted via Interior Addendum)",
    ],
  },
];

export const SERVICE_RATES_DATA: DishaServiceRateItem[] = [
  {
    id: "house-plan-rates",
    service: "Plan Designing Charges (Residential)",
    unit: "sq.ft.",
    ratePlaceholder: "₹6 – ₹12 / sq.ft.",
    scopeNote: "Customized residential house plans, space planning & functional layout iterations.",
  },
  {
    id: "commercial-plan-rates",
    service: "Commercial Plan Charges",
    unit: "sq.ft.",
    ratePlaceholder: "₹10 – ₹12 / sq.ft.",
    scopeNote: "Commercial building layout planning, shop/office zoning & structural space planning.",
  },
  {
    id: "2d-floor-plan-rates",
    service: "2D Floor Plan Rates",
    unit: "sq.ft.",
    ratePlaceholder: "₹6 – ₹12 / sq.ft.",
    scopeNote: "Dimensioned 2D floor layouts, furniture placement & Vastu alignment.",
  },
  {
    id: "3d-elevation-rates",
    service: "3D Design & Elevation Charges",
    unit: "One Time",
    ratePlaceholder: "₹10,000 – ₹20,000",
    scopeNote: "Photorealistic front & corner 3D exterior elevation renders with material study.",
  },
  {
    id: "architectural-design-rates",
    service: "Architectural Design Rates",
    unit: "sq.ft.",
    ratePlaceholder: "₹6 – ₹12 / sq.ft.",
    scopeNote: "Complete architectural drawings, building layout planning, working & opening details.",
  },
  {
    id: "interior-design-rates",
    service: "Interior Design Rates",
    unit: "sq.ft. / Scope",
    ratePlaceholder: "Contact for Pricing",
    scopeNote: "Living room, bedrooms, modular kitchen, false ceiling, lighting & space optimization.",
  },
  {
    id: "exterior-design-rates",
    service: "Exterior Design Rates",
    unit: "sq.ft. / Facade",
    ratePlaceholder: "Contact for Pricing",
    scopeNote: "Modern building elevations, front facade detailing, finishing & exterior colour schemes.",
  },
  {
    id: "construction-rates",
    service: "Construction Rates",
    unit: "sq.ft.",
    ratePlaceholder: "Contact for Pricing",
    scopeNote: "Residential and commercial construction execution tailored to project specifications.",
  },
  {
    id: "consultancy-charges",
    service: "Consultancy & Approval Assistance",
    unit: "Project",
    ratePlaceholder: "Contact for Pricing",
    scopeNote: "Vastu consultancy, site feasibility, estimation & building approval assistance.",
  },
];

export const WHY_CHOOSE_DISHA = [
  {
    title: "Complete Design Solutions",
    detail: "House planning, 2D/3D architecture, Vastu, interiors, exteriors, and construction aligned under one roof.",
  },
  {
    title: "Personalized House Planning",
    detail: "Every layout is drawn around your plot geometry, family routines, light, and ventilation.",
  },
  {
    title: "Creative Architectural Designs",
    detail: "Balanced proportions, functional spatial flow, and timeless contemporary elevations.",
  },
  {
    title: "Interior and Exterior Expertise",
    detail: "Cohesive indoor rooms and exterior facades planned together so finishes feel unified.",
  },
  {
    title: "Transparent Communication",
    detail: "Clear estimates, documented specifications, and honest updates at every stage of work.",
  },
  {
    title: "Customized Project Solutions",
    detail: "Flexible engagement—choose standalone planning/design or complete construction consultancy.",
  },
  {
    title: "Professional Consultation",
    detail: "Guided technical and Vastu consultation from initial site visit through final handover.",
  },
];

export const WORK_PROCESS_STEPS: JourneyStep[] = [
  {
    step: "01",
    title: "Initial Consultation",
    summary: "Meet our team to discuss your vision, plot details, preferred style, and project scope.",
    deliverable: "Scope & consultation summary",
  },
  {
    step: "02",
    title: "Understanding Client Requirements",
    summary: "Document room count, family needs, Vastu preferences, functional priorities, and budget target.",
    deliverable: "Detailed design brief",
  },
  {
    step: "03",
    title: "Site Visit and Measurements",
    summary: "Physical plot inspection verifying exact dimensions, road levels, orientation, and surroundings.",
    deliverable: "Site measurement & survey notes",
  },
  {
    step: "04",
    title: "Architectural Planning",
    summary: "Space planning, circulation flow, natural ventilation zoning, and Vastu-based layout framing.",
    deliverable: "Conceptual architectural layout",
  },
  {
    step: "05",
    title: "2D and 3D Design",
    summary: "Detailed 2D floor plans, working architectural drawings, and photorealistic 3D exterior elevations.",
    deliverable: "Approved 2D plans & 3D views",
  },
  {
    step: "06",
    title: "Approval Assistance",
    summary: "Preparation of compliant sanction drawings and guidance through building plan approvals.",
    deliverable: "Sanction-ready drawing set",
  },
  {
    step: "07",
    title: "Estimation and Planning",
    summary: "Itemized project cost estimation, material specification schedule, and execution timeline.",
    deliverable: "Project estimate & work schedule",
  },
  {
    step: "08",
    title: "Construction",
    summary: "Disciplined foundation, structural RCC frame, masonry, and MEP execution with site checks.",
    deliverable: "Completed structural shell",
  },
  {
    step: "09",
    title: "Interior and Exterior Finishing",
    summary: "Modular kitchens, wardrobes, false ceiling, lighting, facade textures, and exterior colour finishes.",
    deliverable: "Finished interior & exterior spaces",
  },
  {
    step: "10",
    title: "Final Handover",
    summary: "Thorough quality walkthrough, systems verification, and formal handover of your finished space.",
    deliverable: "Handover & final documentation",
  },
];

export const TESTIMONIALS_DATA: TestimonialSlot[] = [
  {
    id: "slot-1",
    customerName: "Client Review Slot 01",
    projectLocation: "Location Pending Publication",
    projectType: "House Plan & Architectural Design",
    review:
      "Verified client feedback placeholder. Disha Construction And Consultancy publishes only genuine, client-approved testimonials following project delivery—never fabricated reviews or ratings.",
    isVerifiedPlaceholder: true,
  },
  {
    id: "slot-2",
    customerName: "Client Review Slot 02",
    projectLocation: "Location Pending Publication",
    projectType: "Interior & Exterior Design",
    review:
      "Verified client feedback placeholder. Ready to feature real homeowner notes covering layout clarity, 3D elevation accuracy, and interior finishing.",
    isVerifiedPlaceholder: true,
  },
  {
    id: "slot-3",
    customerName: "Client Review Slot 03",
    projectLocation: "Location Pending Publication",
    projectType: "Residential Construction & Consultancy",
    review:
      "Verified client feedback placeholder. Real project stories and photographs can be added directly in siteConfig.ts once authorized by clients.",
    isVerifiedPlaceholder: true,
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    question: "What services does Disha Construction And Consultancy provide?",
    answer:
      "We provide House Plans, Architectural Designing (2D floor plans & 3D elevations), Interior Design, Exterior Design, Vastu Consultancy, and Construction & Consultancy including building approval assistance and project estimation.",
  },
  {
    question: "Can I hire Disha only for house planning, 2D/3D design, or interiors?",
    answer:
      "Yes. You can engage us for standalone services such as house planning, 3D elevations, Vastu consultancy, or interior design, as well as complete end-to-end residential construction consultancy.",
  },
  {
    question: "Do you incorporate Vastu consultancy into modern house plans?",
    answer:
      "Yes. Our Vastu consultancy integrates directional room placement and layout guidance naturally into contemporary architectural plans without sacrificing daylight, ventilation, or usability.",
  },
  {
    question: "Do you provide 2D floor plans and 3D exterior elevations?",
    answer:
      "Yes. Every architectural design engagement includes detailed 2D floor plans and customized 3D elevations so you can visualize spatial proportions, facade finishes, and exterior colour combinations before construction.",
  },
  {
    question: "How are design, consultancy, and construction rates determined?",
    answer:
      "Rates depend on plot dimensions, built-up area, scope of services, and chosen material tier. We share transparent, itemized custom quotations after understanding your exact requirements.",
  },
  {
    question: "Do you assist with building plan approvals and project estimation?",
    answer:
      "Yes. Under our Construction And Consultancy service, we provide building approval assistance, sanction drawing preparation, and detailed project cost estimation.",
  },
  {
    question: "Do you handle interior and exterior design together?",
    answer:
      "Yes. Designing interiors (living room, bedrooms, modular kitchen, false ceiling, lighting) alongside exterior elevations ensures seamless visual and technical harmony across your home.",
  },
  {
    question: "How do I start my project with Disha Construction And Consultancy?",
    answer:
      "Click 'Start Your Project' or message us on WhatsApp with your plot location, size, and required service. We will schedule an initial consultation to understand your goals.",
  },
];

export const TERMS_CONDITIONS = {
  title: "Terms & Conditions",
  items: [
    {
      label: "Pricing",
      detail:
        "Service charges depend on plot size, design complexity, project requirements and scope of work.",
    },
    {
      label: "Customized Design",
      detail:
        "All architectural, interior and exterior designs will be prepared as per client requirements.",
    },
    {
      label: "Site Visit Charges",
      detail:
        "₹1,500 per visit within a 5 km radius of Purnia. Additional charges will apply for locations beyond 5 km, depending on distance.",
    },
    {
      label: "Additional Changes",
      detail:
        "Any revisions or additional services beyond the agreed scope may incur extra charges.",
    },
    {
      label: "Site Details",
      detail:
        "Clients must provide accurate plot dimensions and necessary site information.",
    },
    {
      label: "Payment Terms",
      detail:
        "Advance payment is required to initiate the project. Remaining payments will be made as mutually agreed.",
    },
    {
      label: "Design Approval",
      detail: "Final drawings will be delivered after client confirmation.",
    },
    {
      label: "Service Scope",
      detail:
        "Map approval, structural design, interior, exterior and other services will be charged separately unless included in the agreed package.",
    },
  ],
  note: "Note: All services and charges are subject to finalized project requirements and mutual confirmation.",
};

export interface OpeningPhotoItem {
  id: string;
  src: string;
  caption: string;
  alt: string;
  objectPosition?: string;
}

export const OPENING_GALLERY: OpeningPhotoItem[] = [
  {
    id: "opening-storefront",
    src: "/assets/aistudio/image_c3c861a3.png",
    caption: "Inauguration Day — Disha Studio Exterior, Near Millan Press, Purnia",
    alt: "Team and guests gathered outside the newly opened Disha Construction And Consultancy office in Purnia",
    objectPosition: "object-[center_25%]",
  },
  {
    id: "opening-welcome",
    src: "/assets/aistudio/image_8e0bfc9b.png",
    caption: "Welcoming Our Chief Guest at the Office Opening",
    alt: "Welcoming the chief guest with a bouquet during the Disha Construction And Consultancy inauguration",
    objectPosition: "object-[center_20%]",
  },
  {
    id: "opening-ribbon",
    src: "/assets/aistudio/image_a1fdcfd0.png",
    caption: "Official Ribbon-Cutting Ceremony",
    alt: "Ribbon-cutting ceremony marking the official opening of Disha Construction And Consultancy",
    objectPosition: "object-[center_18%]",
  },
  {
    id: "opening-felicitation",
    src: "/assets/aistudio/image_ff8f5f4d.png",
    caption: "Inaugural Felicitation Inside Our Studio",
    alt: "Traditional shawl felicitation inside the Disha Construction And Consultancy studio",
    objectPosition: "object-[center_18%]",
  },
  {
    id: "opening-desk",
    src: "/assets/aistudio/image_8584afcc.png",
    caption: "Inside Our Consultancy Desk — Purnia Studio",
    alt: "Disha Construction And Consultancy team at the studio consultation desk",
    objectPosition: "object-[center_22%]",
  },
];


