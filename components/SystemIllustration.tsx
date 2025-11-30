export default function SystemIllustration() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
    >
      {/* Stylized system/gears representing organized systems */}

      {/* Central gear */}
      <circle cx="100" cy="100" r="30" stroke="#A67C32" strokeWidth="2" fill="#FAF8F5" />
      <circle cx="100" cy="100" r="20" stroke="#A67C32" strokeWidth="2" fill="none" />
      <circle cx="100" cy="100" r="8" fill="#A67C32" />

      {/* Gear teeth - central */}
      <rect x="97" y="65" width="6" height="12" fill="#A67C32" rx="2" />
      <rect x="97" y="123" width="6" height="12" fill="#A67C32" rx="2" />
      <rect x="65" y="97" width="12" height="6" fill="#A67C32" rx="2" />
      <rect x="123" y="97" width="12" height="6" fill="#A67C32" rx="2" />

      {/* Secondary gear - top right */}
      <circle cx="145" cy="60" r="20" stroke="#C9943E" strokeWidth="2" fill="#FAF8F5" />
      <circle cx="145" cy="60" r="12" stroke="#C9943E" strokeWidth="1.5" fill="none" />
      <circle cx="145" cy="60" r="5" fill="#C9943E" />

      {/* Gear teeth - secondary */}
      <rect x="143" y="36" width="4" height="8" fill="#C9943E" rx="1" />
      <rect x="143" y="76" width="4" height="8" fill="#C9943E" rx="1" />
      <rect x="121" y="58" width="8" height="4" fill="#C9943E" rx="1" />
      <rect x="161" y="58" width="8" height="4" fill="#C9943E" rx="1" />

      {/* Tertiary gear - bottom left */}
      <circle cx="55" cy="140" r="22" stroke="#A67C32" strokeWidth="2" fill="#FAF8F5" />
      <circle cx="55" cy="140" r="14" stroke="#A67C32" strokeWidth="1.5" fill="none" />
      <circle cx="55" cy="140" r="6" fill="#A67C32" />

      {/* Gear teeth - tertiary */}
      <rect x="52" y="113" width="6" height="10" fill="#A67C32" rx="2" />
      <rect x="52" y="157" width="6" height="10" fill="#A67C32" rx="2" />
      <rect x="28" y="137" width="10" height="6" fill="#A67C32" rx="2" />
      <rect x="72" y="137" width="10" height="6" fill="#A67C32" rx="2" />

      {/* Connecting lines showing system flow */}
      <path
        d="M125 85 C130 75, 135 70, 125 60"
        stroke="#C9943E"
        strokeWidth="1"
        fill="none"
        strokeDasharray="3 3"
      />
      <path
        d="M75 115 C70 125, 65 130, 75 135"
        stroke="#C9943E"
        strokeWidth="1"
        fill="none"
        strokeDasharray="3 3"
      />

      {/* Flow arrows */}
      <path
        d="M170 100 L185 100 M180 95 L185 100 L180 105"
        stroke="#A67C32"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M100 170 L100 185 M95 180 L100 185 L105 180"
        stroke="#A67C32"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Decorative elements */}
      <circle cx="170" cy="140" r="3" fill="#C9943E" opacity="0.6" />
      <circle cx="40" cy="70" r="3" fill="#C9943E" opacity="0.6" />
      <circle cx="160" cy="170" r="2" fill="#C9943E" opacity="0.6" />
    </svg>
  );
}
