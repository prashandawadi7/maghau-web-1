import { cn } from "@/lib/utils";

/**
 * Custom, brand-specific illustration for the hero — not a stock icon.
 * Depicts a live order card floating over a delivery route with a rider
 * en route, echoing the "live order tracking" feature without being
 * literal. Built entirely in brand greens against soft neutrals.
 */
export function DeliveryIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label="Illustration of a MAGHAU order card tracking a rider along a delivery route"
    >
      {/* Backdrop blob */}
      <circle cx="280" cy="280" r="240" fill="#F0FDF4" />
      <circle cx="280" cy="280" r="240" fill="url(#blob-gradient)" fillOpacity="0.5" />

      {/* Dotted delivery route */}
      <path
        d="M96 380C150 340 170 260 230 230C290 200 330 150 420 140"
        stroke="#86EFAC"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="2 14"
      />

      {/* Store pin (start) */}
      <g transform="translate(76,360)">
        <circle cx="20" cy="20" r="20" fill="#16A34A" />
        <rect x="11" y="12" width="18" height="14" rx="2" fill="white" />
        <rect x="14" y="16" width="12" height="2.5" rx="1.25" fill="#16A34A" />
      </g>

      {/* Home pin (end) */}
      <g transform="translate(400,116)">
        <circle cx="20" cy="20" r="20" fill="#166534" />
        <path d="M20 10L30 18V30H10V18L20 10Z" fill="white" />
      </g>

      {/* Rider (scooter silhouette), midway on the route */}
      <g transform="translate(220,214)">
        <ellipse cx="34" cy="66" rx="42" ry="6" fill="#16A34A" fillOpacity="0.12" />
        <circle cx="14" cy="60" r="10" fill="#1F2937" />
        <circle cx="58" cy="60" r="10" fill="#1F2937" />
        <path
          d="M14 60H30L38 40H54M38 40L30 22H18M38 40L46 60H58"
          stroke="#16A34A"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="30" cy="14" r="8" fill="#16A34A" />
        <rect x="48" y="30" width="14" height="12" rx="3" fill="#166534" />
      </g>

      {/* Floating order-tracking card */}
      <g transform="translate(300,300)" filter="url(#card-shadow)">
        <rect x="0" y="0" width="200" height="118" rx="18" fill="white" />
        <circle cx="28" cy="30" r="12" fill="#DCFCE7" />
        <path
          d="M23 30L27 34L34 26"
          stroke="#16A34A"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="50" y="22" width="100" height="8" rx="4" fill="#1F2937" />
        <rect x="50" y="36" width="70" height="6" rx="3" fill="#9CA3AF" />
        <rect x="20" y="58" width="160" height="1" fill="#E5E7EB" />
        <rect x="20" y="72" width="60" height="6" rx="3" fill="#6B7280" />
        <rect x="20" y="86" width="120" height="10" rx="5" fill="#F0FDF4" />
        <rect x="20" y="86" width="76" height="10" rx="5" fill="#16A34A" />
        <rect x="20" y="102" width="90" height="6" rx="3" fill="#9CA3AF" />
      </g>

      {/* Floating parcel accent */}
      <g transform="translate(140,120)">
        <rect
          x="0"
          y="0"
          width="46"
          height="46"
          rx="10"
          fill="white"
          stroke="#E5E7EB"
        />
        <path d="M9 18L23 10L37 18V34L23 42L9 34V18Z" stroke="#16A34A" strokeWidth="2.5" />
        <path d="M9 18L23 26L37 18M23 26V42" stroke="#16A34A" strokeWidth="2.5" />
      </g>

      <defs>
        <radialGradient id="blob-gradient" cx="0" cy="0" r="1" gradientTransform="translate(280 200) rotate(90) scale(320)">
          <stop stopColor="#BBF7D0" />
          <stop offset="1" stopColor="#BBF7D0" stopOpacity="0" />
        </radialGradient>
        <filter id="card-shadow" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="16" stdDeviation="20" floodColor="#16A34A" floodOpacity="0.18" />
        </filter>
      </defs>
    </svg>
  );
}
