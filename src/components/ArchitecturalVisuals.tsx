import { useState } from "react";
import { Building2 } from "lucide-react";

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackTitle,
  priority = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E8E3D8] text-[#171717]/75 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 mb-2 stroke-[1.25] text-[#C5A04D]" />
        <span className="font-serif text-sm text-center text-[#171717]/85">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

interface BrandEmblemProps {
  size?: number;
  className?: string;
}

/** Circular golden architectural skyline emblem inspired by Disha Construction And Consultancy */
export function BrandEmblem({ size = 36, className = "" }: BrandEmblemProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" stroke="#C5A04D" strokeWidth="1.75" />
      <circle cx="32" cy="32" r="26" stroke="#C5A04D" strokeOpacity="0.4" strokeWidth="0.75" />
      {/* Architectural skyline silhouette */}
      <path
        d="M15 44V29L22 25V44M22 44V18L32 14L38 19V44M38 44V26L47 29V44"
        stroke="#C5A04D"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <line x1="12" y1="44" x2="52" y2="44" stroke="#C5A04D" strokeWidth="1.5" />
      <line x1="27" y1="21" x2="27" y2="39" stroke="#C5A04D" strokeOpacity="0.65" strokeWidth="1" />
      <line x1="33" y1="21" x2="33" y2="39" stroke="#C5A04D" strokeOpacity="0.65" strokeWidth="1" />
    </svg>
  );
}

interface ArchitecturalDiagramProps {
  type: "houseplan" | "architectural" | "vastu" | "elevation" | "commercial" | "floorplan";
  label?: string;
  className?: string;
}

export function ArchitecturalDiagram({
  type,
  label,
  className = "w-full h-full",
}: ArchitecturalDiagramProps) {
  return (
    <div
      className={`relative overflow-hidden bg-[#E8E3D8]/75 border border-[#171717]/10 flex items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 400 280"
        className="w-full h-full text-[#171717]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${type}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.06"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="400" height="280" fill={`url(#grid-${type})`} />

        {(type === "houseplan" || type === "floorplan") && (
          <g stroke="currentColor" strokeWidth="1.2">
            <rect x="48" y="38" width="304" height="204" fill="#F8F6F0" fillOpacity="0.7" strokeWidth="1.8" />
            <line x1="172" y1="38" x2="172" y2="156" />
            <line x1="48" y1="156" x2="260" y2="156" />
            <line x1="260" y1="38" x2="260" y2="242" />
            <line x1="145" y1="156" x2="145" y2="242" />
            <path d="M 172 114 A 26 26 0 0 1 198 140" stroke="#C5A04D" strokeWidth="1.2" />
            <path d="M 145 186 A 24 24 0 0 0 121 210" stroke="#C5A04D" strokeWidth="1.2" />
            <line x1="48" y1="24" x2="352" y2="24" strokeOpacity="0.45" strokeDasharray="3 3" />
            <circle cx="48" cy="24" r="2.2" fill="#C5A04D" stroke="none" />
            <circle cx="352" cy="24" r="2.2" fill="#C5A04D" stroke="none" />
            <text x="62" y="62" fill="currentColor" fillOpacity="0.65" fontSize="8.5" stroke="none">
              LIVING HALL
            </text>
            <text x="272" y="62" fill="currentColor" fillOpacity="0.65" fontSize="8.5" stroke="none">
              SIT-OUT / COURT
            </text>
            <text x="62" y="178" fill="currentColor" fillOpacity="0.65" fontSize="8.5" stroke="none">
              KITCHEN &amp; DINING
            </text>
            <text x="156" y="178" fill="currentColor" fillOpacity="0.65" fontSize="8.5" stroke="none">
              MASTER BEDROOM
            </text>
          </g>
        )}

        {type === "architectural" && (
          <g stroke="currentColor" strokeWidth="1.2">
            {/* Elevation + plan orthographic study */}
            <rect x="64" y="42" width="272" height="196" fill="#F8F6F0" fillOpacity="0.65" strokeWidth="1.5" />
            <line x1="64" y1="186" x2="336" y2="186" strokeWidth="1.8" />
            <rect x="92" y="108" width="108" height="78" strokeWidth="1.6" />
            <rect x="176" y="68" width="132" height="118" fill="#E8E3D8" fillOpacity="0.55" strokeWidth="1.6" />
            <rect x="196" y="88" width="44" height="48" stroke="#C5A04D" strokeWidth="1.3" />
            <rect x="252" y="88" width="38" height="98" stroke="#C5A04D" strokeWidth="1.3" />
            <line x1="108" y1="126" x2="160" y2="126" stroke="#C5A04D" strokeWidth="1.2" />
            <text x="92" y="212" fill="currentColor" fillOpacity="0.65" fontSize="9" stroke="none">
              2D WORKING DRAWINGS &amp; 3D ELEVATION STUDY
            </text>
          </g>
        )}

        {type === "vastu" && (
          <g stroke="currentColor" strokeWidth="1.2">
            {/* 3x3 Vastu Purusha Mandala Grid */}
            <rect x="95" y="38" width="210" height="204" fill="#F8F6F0" fillOpacity="0.7" strokeWidth="1.8" />
            <line x1="165" y1="38" x2="165" y2="242" strokeOpacity="0.4" />
            <line x1="235" y1="38" x2="235" y2="242" strokeOpacity="0.4" />
            <line x1="95" y1="106" x2="305" y2="106" strokeOpacity="0.4" />
            <line x1="95" y1="174" x2="305" y2="174" strokeOpacity="0.4" />
            {/* Brahmasthan center */}
            <circle cx="200" cy="140" r="24" stroke="#C5A04D" strokeWidth="1.5" strokeDasharray="3 2" />
            {/* Compass */}
            <circle cx="338" cy="64" r="16" stroke="#C5A04D" strokeWidth="1.2" />
            <path d="M 338 50 L 342 66 L 338 62 L 334 66 Z" fill="#C5A04D" stroke="none" />
            <text x="335" y="43" fill="#C5A04D" fontSize="8.5" fontWeight="bold" stroke="none">
              N
            </text>
            <text x="108" y="64" fill="currentColor" fillOpacity="0.6" fontSize="8" stroke="none">
              NW
            </text>
            <text x="266" y="64" fill="#C5A04D" fontSize="8" fontWeight="bold" stroke="none">
              NE · ISHAN
            </text>
            <text x="108" y="226" fill="currentColor" fillOpacity="0.6" fontSize="8" stroke="none">
              SW · MASTER
            </text>
            <text x="256" y="226" fill="currentColor" fillOpacity="0.6" fontSize="8" stroke="none">
              SE · AGNI
            </text>
          </g>
        )}

        {(type === "elevation" || type === "commercial") && (
          <g stroke="currentColor" strokeWidth="1.2">
            <rect x="75" y="42" width="250" height="196" fill="#F8F6F0" fillOpacity="0.6" strokeWidth="1.6" />
            <line x1="75" y1="92" x2="325" y2="92" />
            <line x1="75" y1="142" x2="325" y2="142" />
            <line x1="75" y1="192" x2="325" y2="192" />
            <rect x="95" y="52" width="56" height="30" stroke="#C5A04D" />
            <rect x="164" y="52" width="56" height="30" stroke="#C5A04D" />
            <rect x="234" y="52" width="72" height="130" strokeOpacity="0.5" />
            <rect x="95" y="102" width="125" height="30" stroke="#C5A04D" />
            <rect x="95" y="152" width="125" height="30" stroke="#C5A04D" />
            <text x="95" y="216" fill="currentColor" fillOpacity="0.6" fontSize="8.5" stroke="none">
              ARCHITECTURAL FACADE &amp; ELEVATION CONCEPT
            </text>
          </g>
        )}
      </svg>

      {label && (
        <span className="absolute bottom-3 left-4 text-[11px] tracking-wide text-[#171717]/75 bg-[#F8F6F0]/90 px-2.5 py-0.5">
          {label}
        </span>
      )}
    </div>
  );
}
