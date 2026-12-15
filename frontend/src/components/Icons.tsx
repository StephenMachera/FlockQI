type P = { className?: string };
const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const CameraIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
    <circle cx="12" cy="13" r="3.5" />
  </svg>
);
export const ChartIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="4" y="13" width="4" height="7" rx="1" />
    <rect x="10" y="9" width="4" height="11" rx="1" />
    <rect x="16" y="4" width="4" height="16" rx="1" />
  </svg>
);
export const ShieldIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z" />
    <path d="M8.5 12l2.5 2.5 4.5-5" />
  </svg>
);
export const HandshakeIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M3 11l4-4 4 2 3-2 4 1 3 3" />
    <path d="M7 7l-4 4 6 6a1.5 1.5 0 0 0 2-2" />
    <path d="M11 15l1.5 1.5a1.5 1.5 0 0 0 2-2L13 13" />
    <path d="M14.5 14.5a1.5 1.5 0 0 0 2-2L13 9" />
    <path d="M21 11l-4 4" />
  </svg>
);
export const BellIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2z" />
    <path d="M10 20a2 2 0 0 0 4 0" />
  </svg>
);
export const LeafIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15" />
    <path d="M5 19l8-8" />
  </svg>
);
export const PhotoIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <circle cx="9" cy="10" r="1.5" />
    <path d="M21 16l-5-5-9 8" />
  </svg>
);
export const StoreIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M4 9l1.5-5h13L20 9" />
    <path d="M4 9h16v2a3 3 0 0 1-5.3 2A3 3 0 0 1 12 14a3 3 0 0 1-2.7-1A3 3 0 0 1 4 11V9z" />
    <path d="M5 14v6h14v-6" />
  </svg>
);
export const BrainIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4z" />
    <path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z" />
    <path d="M9 4h6M9 20h6" />
  </svg>
);
export const StethoscopeIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M6 3v5a4 4 0 0 0 8 0V3" />
    <path d="M10 12v3a5 5 0 0 0 10 0v-2" />
    <circle cx="20" cy="11" r="2" />
  </svg>
);
