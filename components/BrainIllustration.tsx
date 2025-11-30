export default function BrainIllustration() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
    >
      {/* Stylized brain with neural connections */}

      {/* Brain outline - organic curves */}
      <path
        d="M100 40 C60 40, 30 70, 30 100 C30 130, 50 160, 80 165 C80 175, 90 180, 100 180 C110 180, 120 175, 120 165 C150 160, 170 130, 170 100 C170 70, 140 40, 100 40"
        stroke="#A67C32"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />

      {/* Brain fold line */}
      <path
        d="M100 50 C100 80, 100 120, 100 160"
        stroke="#C9943E"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />

      {/* Neural nodes */}
      <circle cx="70" cy="80" r="8" fill="#FAF8F5" stroke="#A67C32" strokeWidth="2" />
      <circle cx="130" cy="80" r="8" fill="#FAF8F5" stroke="#A67C32" strokeWidth="2" />
      <circle cx="60" cy="120" r="6" fill="#FAF8F5" stroke="#C9943E" strokeWidth="2" />
      <circle cx="140" cy="120" r="6" fill="#FAF8F5" stroke="#C9943E" strokeWidth="2" />
      <circle cx="80" cy="140" r="5" fill="#FAF8F5" stroke="#A67C32" strokeWidth="2" />
      <circle cx="120" cy="140" r="5" fill="#FAF8F5" stroke="#A67C32" strokeWidth="2" />

      {/* Central processing node */}
      <circle cx="100" cy="105" r="12" fill="#A67C32" />
      <circle cx="100" cy="105" r="6" fill="#FAF8F5" />

      {/* Neural connections */}
      <line x1="70" y1="80" x2="100" y2="105" stroke="#C9943E" strokeWidth="1" />
      <line x1="130" y1="80" x2="100" y2="105" stroke="#C9943E" strokeWidth="1" />
      <line x1="60" y1="120" x2="100" y2="105" stroke="#C9943E" strokeWidth="1" />
      <line x1="140" y1="120" x2="100" y2="105" stroke="#C9943E" strokeWidth="1" />
      <line x1="80" y1="140" x2="100" y2="105" stroke="#C9943E" strokeWidth="1" />
      <line x1="120" y1="140" x2="100" y2="105" stroke="#C9943E" strokeWidth="1" />

      {/* Small decorative dots */}
      <circle cx="50" cy="90" r="2" fill="#C9943E" opacity="0.5" />
      <circle cx="150" cy="90" r="2" fill="#C9943E" opacity="0.5" />
      <circle cx="90" cy="60" r="2" fill="#C9943E" opacity="0.5" />
      <circle cx="110" cy="60" r="2" fill="#C9943E" opacity="0.5" />
    </svg>
  );
}
