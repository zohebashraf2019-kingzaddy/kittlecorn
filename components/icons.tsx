import type { SVGProps } from "react";

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function CrownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 44" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="kk-crown-g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FFE9A3" />
          <stop offset="0.45" stopColor="#EFB72C" />
          <stop offset="1" stopColor="#A8741C" />
        </linearGradient>
      </defs>
      <path d="M6 36 L3 12 L18 22 L32 4 L46 22 L61 12 L58 36 Z" fill="url(#kk-crown-g)" stroke="#8a5d12" strokeWidth="1.2" strokeLinejoin="round" />
      <rect x="6" y="35" width="52" height="7" rx="2" fill="url(#kk-crown-g)" stroke="#8a5d12" strokeWidth="1.2" />
      <circle cx="3" cy="11" r="3" fill="#FFD875" stroke="#8a5d12" />
      <circle cx="32" cy="4" r="3.4" fill="#FFD875" stroke="#8a5d12" />
      <circle cx="61" cy="11" r="3" fill="#FFD875" stroke="#8a5d12" />
      <circle cx="32" cy="27" r="3.2" fill="#C81016" />
      <circle cx="19" cy="29" r="2.2" fill="#C81016" />
      <circle cx="45" cy="29" r="2.2" fill="#C81016" />
    </svg>
  );
}
