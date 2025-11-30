export default function GrowthIllustration() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
    >
      {/* Stylized tree/growth illustration */}

      {/* Ground line */}
      <path
        d="M20 160 Q100 165, 180 160"
        stroke="#C9943E"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />

      {/* Tree trunk */}
      <path
        d="M100 160 C100 140, 100 120, 100 100"
        stroke="#A67C32"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Main branches */}
      <path
        d="M100 100 C90 90, 60 75, 45 55"
        stroke="#A67C32"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M100 100 C110 90, 140 75, 155 55"
        stroke="#A67C32"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M100 100 C100 85, 100 60, 100 40"
        stroke="#A67C32"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />

      {/* Secondary branches */}
      <path
        d="M70 80 C60 70, 40 60, 30 50"
        stroke="#C9943E"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M130 80 C140 70, 160 60, 170 50"
        stroke="#C9943E"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />

      {/* Leaf nodes - achievements/milestones */}
      <circle cx="45" cy="55" r="10" fill="#A67C32" />
      <circle cx="45" cy="55" r="5" fill="#FAF8F5" />

      <circle cx="155" cy="55" r="10" fill="#A67C32" />
      <circle cx="155" cy="55" r="5" fill="#FAF8F5" />

      <circle cx="100" cy="40" r="12" fill="#A67C32" />
      <circle cx="100" cy="40" r="6" fill="#FAF8F5" />

      <circle cx="30" cy="50" r="7" fill="#C9943E" />
      <circle cx="30" cy="50" r="3" fill="#FAF8F5" />

      <circle cx="170" cy="50" r="7" fill="#C9943E" />
      <circle cx="170" cy="50" r="3" fill="#FAF8F5" />

      {/* Small decorative leaves */}
      <circle cx="60" cy="65" r="4" fill="#C9943E" opacity="0.7" />
      <circle cx="140" cy="65" r="4" fill="#C9943E" opacity="0.7" />
      <circle cx="80" cy="50" r="3" fill="#C9943E" opacity="0.6" />
      <circle cx="120" cy="50" r="3" fill="#C9943E" opacity="0.6" />

      {/* Root system - representing foundation */}
      <path
        d="M100 160 C90 170, 70 175, 50 180"
        stroke="#C9943E"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M100 160 C110 170, 130 175, 150 180"
        stroke="#C9943E"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M100 160 C100 170, 100 180, 100 190"
        stroke="#C9943E"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* Decorative sparkles - representing potential */}
      <path d="M175 35 L180 40 L175 45 L170 40 Z" fill="#A67C32" opacity="0.6" />
      <path d="M25 35 L30 40 L25 45 L20 40 Z" fill="#A67C32" opacity="0.6" />
      <circle cx="100" cy="25" r="2" fill="#A67C32" opacity="0.8" />
    </svg>
  );
}
