/* Official Web Growth circular crest, ported verbatim from the approved
   mockup's SVG symbol defs. Mount <WgCrestDefs /> once near the root layout
   and reference the symbol anywhere with <WgCrest />. */

export function WgCrestDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="wgGoldMetal" x1="10%" y1="5%" x2="90%" y2="95%">
          <stop offset="0%" stopColor="#F1DFB6" />
          <stop offset="40%" stopColor="#DEC48E" />
          <stop offset="72%" stopColor="#B89B62" />
          <stop offset="100%" stopColor="#8F7544" />
        </linearGradient>
        <linearGradient id="wgNavyMetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1B3E66" />
          <stop offset="100%" stopColor="#0D1E33" />
        </linearGradient>
        <symbol id="wg-crest" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="57" fill="#05070A" />
          {/* Outer Brushed Antique Gold Ring */}
          <path d="M 98 22 A 53 53 0 1 0 110 42" fill="none" stroke="url(#wgGoldMetal)" strokeWidth="5.5" strokeLinecap="round" />
          {/* Inner Architectural Navy Ring */}
          <path d="M 93 27 A 47 47 0 1 0 105 45" fill="none" stroke="url(#wgNavyMetal)" strokeWidth="4.5" strokeLinecap="round" />
          {/* Architectural Navy Shadow Wing & Arrow */}
          <path d="M 59 64 L 74 97 L 106 31 L 112 36 L 109 14 L 91 25 L 98 28 L 74 80 L 65 60 Z" fill="#132E4D" />
          {/* Stylized Three-Petal Gold Leaf Sprout */}
          <g fill="none" stroke="url(#wgGoldMetal)" strokeWidth="4.2" strokeLinejoin="round" strokeLinecap="round">
            <path d="M 58 46 C 51 35, 52 24, 60 18 C 67 24, 68 35, 62 45" />
            <path d="M 55 56 C 42 54, 36 45, 39 36 C 47 36, 54 41, 57 49" />
            <path d="M 62 56 C 74 55, 82 46, 80 36 C 70 36, 63 42, 59 52" />
          </g>
          {/* Bold Geometric Gold W Forming Rising Arrow */}
          <path d="M 22 44 L 30 44 L 45 81 L 60 49 L 65 55 L 74 75 L 96 29 L 87 26 L 109 14 L 103 36 L 97 32 L 74 87 L 60 58 L 44 96 Z" fill="url(#wgGoldMetal)" />
        </symbol>
      </defs>
    </svg>
  );
}

export default function WgCrest({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href="#wg-crest" />
    </svg>
  );
}