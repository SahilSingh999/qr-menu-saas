import React from 'react';

const baseProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const BrandLogo = ({ size = 38 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="tfBrandGrad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FF8533" />
        <stop offset="100%" stopColor="#F0510A" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#tfBrandGrad)" />
    <rect x="14" y="14" width="13.5" height="13.5" rx="3.5" stroke="#FFFFFF" strokeWidth="3.2" />
    <rect x="18.75" y="18.75" width="4" height="4" rx="1" fill="#FFFFFF" />
    <rect x="36.5" y="14" width="13.5" height="13.5" rx="3.5" stroke="#FFFFFF" strokeWidth="3.2" />
    <rect x="41.25" y="18.75" width="4" height="4" rx="1" fill="#FFFFFF" />
    <rect x="14" y="36.5" width="13.5" height="13.5" rx="3.5" stroke="#FFFFFF" strokeWidth="3.2" />
    <rect x="18.75" y="41.25" width="4" height="4" rx="1" fill="#FFFFFF" />
    <path d="M36.5 38C36.5 37.17 37.17 36.5 38 36.5H48.5C49.33 36.5 50 37.17 50 38V40.5C50 45.75 45.75 50 40.5 50H38C37.17 50 36.5 49.33 36.5 48.5V38Z" fill="#FFFFFF" />
    <circle cx="43.2" cy="43.2" r="2.7" fill="#F0510A" />
  </svg>
);

export const IconQr = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <path d="M14 14h3v3h-3zM20 14v7M14 20h3" />
  </svg>
);

export const IconShield = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

export const IconKey = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <circle cx="7.5" cy="15.5" r="4.5" />
    <path d="M21 2l-9.6 9.6M15.5 7.5l3 3" />
  </svg>
);

export const IconLock = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

export const IconStore = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M3 9l1.5-5h15L21 9" />
    <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
    <path d="M5 12v8h14v-8M10 20v-5h4v5" />
  </svg>
);

export const IconUsers = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

export const IconUtensils = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M3 2v7c0 1.66 1.34 3 3 3h1v10M7 2v7M11 2v7c0 1.66-1.34 3-3 3" />
    <path d="M18 2v20M18 2c2.2 0 3 2.5 3 6s-1 5-3 5" />
  </svg>
);

export const IconPrinter = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M6 9V3h12v6" />
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="6" y="14" width="12" height="7" rx="1" />
  </svg>
);

export const IconClipboard = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <rect x="8" y="2" width="8" height="4" rx="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="M9 12h6M9 16h4" />
  </svg>
);

export const IconBarChart = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M18 20V10M12 20V4M6 20v-6" />
  </svg>
);

export const IconTrending = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
);

export const IconBox = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
    <path d="M3.3 7l8.7 5 8.7-5M12 22V12" />
  </svg>
);

export const IconPhone = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <rect x="6" y="2" width="12" height="20" rx="2.5" />
    <path d="M11 18h2" />
  </svg>
);

export const IconMonitor = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <rect x="3" y="4" width="18" height="14" rx="2" />
    <path d="M8 21h8M12 18v3M7 9h4M7 13h10" />
  </svg>
);

export const IconSun = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

export const IconMoon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

export const IconFlame = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M12 22c4 0 7-3 7-7 0-3-2-5.5-3.5-7.5-.5 2-2 3-3.5 3 1-3 0-6.5-2-8.5-1 3-5 6-5 11 0 5 3 9 7 9z" />
  </svg>
);

export const IconBell = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

export const IconInbox = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
    <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
  </svg>
);

export const IconReceipt = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1z" />
    <path d="M8 8h8M8 12h8M8 16h5" />
  </svg>
);

export const IconCheckCircle = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

export const IconAlert = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

export const IconArrowLeft = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

export const IconBellOff = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    <path d="M18.63 13A17.89 17.89 0 0 1 18 8" />
    <path d="M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14" />
    <path d="M18 8a6 6 0 0 0-9.33-5" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

export const IconLogOut = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

export const IconClock = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <circle cx="12" cy="12" r="9" />
    <polyline points="12 7 12 12 15.5 14" />
  </svg>
);

export const IconWallet = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
    <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
  </svg>
);

export const IconZap = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

export const IconGrid = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </svg>
);

export const IconRefresh = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M3 12a9 9 0 0 1 15.5-6.3L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-15.5 6.3L3 16" />
    <path d="M3 21v-5h5" />
  </svg>
);

export const IconXCircle = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <circle cx="12" cy="12" r="9" />
    <line x1="15" y1="9" x2="9" y2="15" />
    <line x1="9" y1="9" x2="15" y2="15" />
  </svg>
);

export const IconMapPin = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const IconVolume = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
);

export const IconDownload = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);
