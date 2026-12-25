import type { ReactNode, SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 20, children, strokeWidth = 1.7, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const MailIcon = (p: IconProps) => (
  <Svg {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></Svg>
);
export const PhoneIcon = (p: IconProps) => (
  <Svg {...p}><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></Svg>
);
export const WhatsAppIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M20 11.5a8.2 8.2 0 0 1-12.1 7.2L4 20l1.3-3.7A8.2 8.2 0 1 1 20 11.5Z" />
    <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8a4.5 4.5 0 0 1-2.3-2.3l.8-1-1-2Z" />
  </Svg>
);
export const PinIcon = (p: IconProps) => (
  <Svg {...p}><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></Svg>
);
export const ClockIcon = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg>
);
export const ArrowRightIcon = (p: IconProps) => (
  <Svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
);
export const CheckIcon = (p: IconProps) => (
  <Svg {...p}><path d="m5 12 5 5 9-10" /></Svg>
);
export const MenuIcon = (p: IconProps) => (
  <Svg {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Svg>
);
export const CloseIcon = (p: IconProps) => (
  <Svg {...p}><path d="M6 6l12 12M18 6 6 18" /></Svg>
);
export const ChevronDownIcon = (p: IconProps) => (
  <Svg {...p}><path d="m6 9 6 6 6-6" /></Svg>
);
export const PlusIcon = (p: IconProps) => (
  <Svg {...p}><path d="M12 5v14M5 12h14" /></Svg>
);
export const TrashIcon = (p: IconProps) => (
  <Svg {...p}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></Svg>
);
export const EditIcon = (p: IconProps) => (
  <Svg {...p}><path d="M4 20h4L19 9l-4-4L4 16v4ZM14 6l4 4" /></Svg>
);
export const EyeIcon = (p: IconProps) => (
  <Svg {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></Svg>
);
export const LogoutIcon = (p: IconProps) => (
  <Svg {...p}><path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" /></Svg>
);
export const BoxIcon = (p: IconProps) => (
  <Svg {...p}><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z" /><path d="m3 7.5 9 4.5 9-4.5M12 12v9" /></Svg>
);
export const InboxIcon = (p: IconProps) => (
  <Svg {...p}><path d="M3 13h5l1 3h6l1-3h5" /><path d="M5 5h14l2 8v6H3v-6l2-8Z" /></Svg>
);
export const UploadIcon = (p: IconProps) => (
  <Svg {...p}><path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4" /></Svg>
);

// ─── Feature / value icons ──────────────────────────────────────────────────
export const ShieldIcon = (p: IconProps) => (
  <Svg {...p}><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></Svg>
);
export const GlobeIcon = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9Z" /></Svg>
);
export const TruckIcon = (p: IconProps) => (
  <Svg {...p}><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7" /><circle cx="6" cy="18" r="1.8" /><circle cx="17" cy="18" r="1.8" /></Svg>
);
export const FlaskIcon = (p: IconProps) => (
  <Svg {...p}><path d="M9 3h6M10 3v6L4.5 18.5A1.6 1.6 0 0 0 6 21h12a1.6 1.6 0 0 0 1.5-2.5L14 9V3" /><path d="M7 15h10" /></Svg>
);
export const HandshakeIcon = (p: IconProps) => (
  <Svg {...p}><path d="m2 11 4-4 4 2 3-2 4 1 5 3" /><path d="m6 13 4 4c.8.8 2 .8 2.8 0l4.7-4.7M9 16l-1.5 1.5M12 9l-3 3c-.6.6-.6 1.4 0 2s1.4.6 2 0l2-2" /></Svg>
);
export const DocIcon = (p: IconProps) => (
  <Svg {...p}><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></Svg>
);
export const TargetIcon = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></Svg>
);
export const CompassIcon = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></Svg>
);

// ─── Industry icons ─────────────────────────────────────────────────────────
export const BuildingIcon = (p: IconProps) => (
  <Svg {...p}><path d="M3 21h18M5 21V8l7-5 7 5v13" /><path d="M9 21v-5h6v5M9 10h.01M15 10h.01M9 13h.01M15 13h.01" /></Svg>
);
export const BeakerIcon = (p: IconProps) => (
  <Svg {...p}><path d="M5 3h14M7 3v14a4 4 0 0 0 4 4h2a4 4 0 0 0 4-4V3" /><path d="M7 12h10" /><circle cx="11" cy="16" r=".8" /><circle cx="14" cy="14.5" r=".8" /></Svg>
);
export const MixerIcon = (p: IconProps) => (
  <Svg {...p}><path d="M2 17V9h5l2 3h1" /><path d="m10 7 9-2 2 7-9 3-2-8Z" /><path d="M13 9.5 19 8" /><circle cx="6" cy="18" r="2" /><circle cx="17" cy="18" r="2" /><path d="M8 18h7" /></Svg>
);
export const FurnaceIcon = (p: IconProps) => (
  <Svg {...p}><path d="M4 21V10l4-3v3l4-3v3l4-3v14" /><path d="M16 21V5h4v16M2 21h20" /><path d="M9 17c0-1.5 1-2 1-3.2.8.5 2 1.6 2 3.2a1.5 1.5 0 0 1-3 0Z" /></Svg>
);
export const BeamIcon = (p: IconProps) => (
  <Svg {...p}><path d="M4 4h16M4 20h16M12 4v16M8 4v2h8V4M8 20v-2h8v2" /></Svg>
);
export const FactoryIcon = (p: IconProps) => (
  <Svg {...p}><path d="M3 21V11l5 3V11l5 3V7l3-4h3v18" /><path d="M2 21h20M7 17h2M12 17h2" /></Svg>
);
export const GemIcon = (p: IconProps) => (
  <Svg {...p}><path d="M6 3h12l4 6-10 12L2 9l4-6Z" /><path d="M2 9h20M12 21 8 9l4-6 4 6-4 12" /></Svg>
);
export const BoltIcon = (p: IconProps) => (
  <Svg {...p}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></Svg>
);
