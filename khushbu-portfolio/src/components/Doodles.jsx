import React from 'react';

export function HeartDoodle({ className = 'w-9 h-9', color = '#FFDCE5' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 41C24 41 7 30 7 17.5C7 12.2 11.2 8 16.5 8C19.8 8 22.7 9.7 24 12.2C25.3 9.7 28.2 8 31.5 8C36.8 8 41 12.2 41 17.5C41 30 24 41 24 41Z"
        fill={color}
        stroke="#292929"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CodeDoodle({ className = 'w-12 h-10', color = '#FFE89A' }) {
  return (
    <svg viewBox="0 0 56 44" fill="none" className={className} aria-hidden="true">
      <rect
        x="3"
        y="4"
        width="50"
        height="36"
        rx="12"
        fill={color}
        stroke="#292929"
        strokeWidth="2.5"
      />
      <path
        d="M20 16L13 22L20 28M36 16L43 22L36 28M31 14L25 30"
        stroke="#292929"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CoffeeDoodle({ className = 'w-11 h-11', color = '#D9F2E6' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M18 11C18 8 21 8 21 5" stroke="#292929" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M26 11C26 8 29 8 29 5" stroke="#292929" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M11 17H33V31C33 36.5 28.5 41 23 41H21C15.5 41 11 36.5 11 31V17Z"
        fill={color}
        stroke="#292929"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M33 20H36C38.8 20 41 22.2 41 25C41 27.8 38.8 30 36 30H33"
        stroke="#292929"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PaperPlaneDoodle({ className = 'w-11 h-11', color = '#FFE89A' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M42 8L6 22L20 27L25 41L42 8Z"
        fill={color}
        stroke="#292929"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M42 8L20 27" stroke="#292929" strokeWidth="2.3" strokeLinecap="round" />
    </svg>
  );
}

export function EnvelopeDoodle({ className = 'w-10 h-10', color = '#FFDCE5' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect
        x="6"
        y="11"
        width="36"
        height="26"
        rx="6"
        fill={color}
        stroke="#292929"
        strokeWidth="2.5"
      />
      <path
        d="M8 14L24 26L40 14"
        stroke="#292929"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkleDoodle({ className = 'w-8 h-8', color = '#FFE89A' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 4C25.5 16 32 22.5 44 24C32 25.5 25.5 32 24 44C22.5 32 16 25.5 4 24C16 22.5 22.5 16 24 4Z"
        fill={color}
        stroke="#292929"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FlowerDoodle({
  className = 'w-12 h-12',
  petalColor = '#FFDCE5',
  centerColor = '#FFE89A',
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* 5 rounded daisy petals */}
      <circle cx="32" cy="15" r="10" fill={petalColor} stroke="#292929" strokeWidth="2.5" />
      <circle cx="48" cy="27" r="10" fill={petalColor} stroke="#292929" strokeWidth="2.5" />
      <circle cx="42" cy="46" r="10" fill={petalColor} stroke="#292929" strokeWidth="2.5" />
      <circle cx="22" cy="46" r="10" fill={petalColor} stroke="#292929" strokeWidth="2.5" />
      <circle cx="16" cy="27" r="10" fill={petalColor} stroke="#292929" strokeWidth="2.5" />
      {/* Inner petal blend */}
      <circle cx="32" cy="32" r="11" fill={petalColor} />
      {/* Flower center */}
      <circle cx="32" cy="32" r="8.5" fill={centerColor} stroke="#292929" strokeWidth="2.5" />
      <circle cx="29.5" cy="30" r="1.3" fill="#292929" />
      <circle cx="34.5" cy="30" r="1.3" fill="#292929" />
      <path
        d="M29.5 34C30.8 35.5 33.2 35.5 34.5 34"
        stroke="#292929"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CurvedArrowDoodle({ className = 'w-20 h-14' }) {
  return (
    <svg
      viewBox="0 0 100 70"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 12C28 8 62 18 76 52"
        stroke="#292929"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      <path
        d="M64 48L77 54L82 40"
        stroke="#292929"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SquiggleDoodle({ className = 'w-28 h-5', color = '#FFB8CA' }) {
  return (
    <svg
      viewBox="0 0 120 20"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 12C15 3 25 18 38 10C51 2 62 17 75 9C88 1 99 16 117 8"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DeveloperIllustration() {
  return (
    <svg
      viewBox="0 0 360 320"
      fill="none"
      className="w-full h-auto"
      role="img"
      aria-label="Playful illustration of a developer workspace with laptop, coffee mug, and AI sparkles"
    >
      {/* Soft background blob */}
      <path
        d="M48 175C34 115 80 48 158 38C236 28 312 72 322 148C332 224 276 286 192 288C108 290 62 235 48 175Z"
        fill="#DCD4FF"
        opacity="0.55"
      />
      <circle cx="292" cy="74" r="22" fill="#FFE89A" stroke="#292929" strokeWidth="2.5" />
      <circle cx="72" cy="242" r="14" fill="#FFDCE5" stroke="#292929" strokeWidth="2.5" />

      {/* Desk surface */}
      <rect
        x="46"
        y="228"
        width="268"
        height="16"
        rx="8"
        fill="#D9F2E6"
        stroke="#292929"
        strokeWidth="2.5"
      />

      {/* Character head & hair */}
      <circle cx="180" cy="112" r="36" fill="#292929" />
      <circle cx="180" cy="118" r="26" fill="#FFE8D6" stroke="#292929" strokeWidth="2.5" />
      {/* Cute bangs / hair */}
      <path
        d="M154 112C158 94 176 88 196 94C204 97 207 106 206 113C196 104 172 104 154 112Z"
        fill="#292929"
      />
      {/* Glasses */}
      <rect x="163" y="113" width="14" height="10" rx="4" fill="#FFF9F0" stroke="#292929" strokeWidth="2" />
      <rect x="183" y="113" width="14" height="10" rx="4" fill="#FFF9F0" stroke="#292929" strokeWidth="2" />
      <line x1="177" y1="118" x2="183" y2="118" stroke="#292929" strokeWidth="2" />
      {/* Smile & blush */}
      <path d="M175 130C178 133 182 133 185 130" stroke="#292929" strokeWidth="2" strokeLinecap="round" />
      <circle cx="163" cy="127" r="3.5" fill="#FFB8CA" opacity="0.8" />
      <circle cx="197" cy="127" r="3.5" fill="#FFB8CA" opacity="0.8" />

      {/* Sweater / torso */}
      <path
        d="M140 182C140 158 158 146 180 146C202 146 220 158 220 182V228H140V182Z"
        fill="#FFDCE5"
        stroke="#292929"
        strokeWidth="2.5"
      />

      {/* Laptop */}
      <rect
        x="120"
        y="168"
        width="120"
        height="72"
        rx="10"
        fill="#FFF9F0"
        stroke="#292929"
        strokeWidth="2.5"
      />
      <rect
        x="128"
        y="176"
        width="104"
        height="54"
        rx="6"
        fill="#292929"
      />
      {/* Code lines on laptop */}
      <rect x="138" y="186" width="38" height="5" rx="2.5" fill="#FFE89A" />
      <rect x="138" y="197" width="66" height="5" rx="2.5" fill="#DCD4FF" />
      <rect x="148" y="208" width="52" height="5" rx="2.5" fill="#D9F2E6" />
      <rect x="138" y="219" width="28" height="5" rx="2.5" fill="#FFDCE5" />

      {/* Coffee mug */}
      <rect x="260" y="198" width="28" height="30" rx="6" fill="#FFE89A" stroke="#292929" strokeWidth="2.5" />
      <path d="M288 205C296 205 296 220 288 220" stroke="#292929" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M269 190C269 184 273 184 273 178" stroke="#292929" strokeWidth="2" strokeLinecap="round" />
      <path d="M278 191C278 185 282 185 282 179" stroke="#292929" strokeWidth="2" strokeLinecap="round" />

      {/* Floating code / AI badge */}
      <g transform="translate(56, 86) rotate(-8)">
        <rect width="58" height="30" rx="10" fill="#FFF9F0" stroke="#292929" strokeWidth="2.5" />
        <text x="29" y="20" textAnchor="middle" fontFamily="monospace" fontSize="13" fontWeight="700" fill="#292929">
          {'{ AI }'}
        </text>
      </g>
      <g transform="translate(248, 126) rotate(7)">
        <rect width="62" height="28" rx="10" fill="#D9F2E6" stroke="#292929" strokeWidth="2.5" />
        <text x="31" y="18" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#292929">
          Odoo
        </text>
      </g>
    </svg>
  );
}

export function ProjectIllustration({ type }) {
  switch (type) {
    case 'hrms':
      return (
        <svg viewBox="0 0 280 170" fill="none" className="w-full h-auto" aria-hidden="true">
          <rect x="18" y="18" width="244" height="134" rx="14" fill="#FFF9F0" stroke="#292929" strokeWidth="2.5" />
          <rect x="18" y="18" width="244" height="28" rx="14" fill="#DCD4FF" stroke="#292929" strokeWidth="2.5" />
          <circle cx="36" cy="32" r="4" fill="#292929" />
          <circle cx="49" cy="32" r="4" fill="#292929" />
          <circle cx="62" cy="32" r="4" fill="#292929" />
          <rect x="34" y="60" width="84" height="74" rx="10" fill="#D9F2E6" stroke="#292929" strokeWidth="2" />
          <circle cx="76" cy="84" r="14" fill="#FFE89A" stroke="#292929" strokeWidth="2" />
          <rect x="52" y="106" width="48" height="8" rx="4" fill="#292929" />
          <rect x="58" y="118" width="36" height="6" rx="3" fill="#292929" opacity="0.4" />
          <rect x="132" y="60" width="112" height="20" rx="6" fill="#FFDCE5" stroke="#292929" strokeWidth="2" />
          <rect x="132" y="88" width="112" height="20" rx="6" fill="#FFE89A" stroke="#292929" strokeWidth="2" />
          <rect x="132" y="116" width="76" height="18" rx="6" fill="#DCD4FF" stroke="#292929" strokeWidth="2" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg viewBox="0 0 280 170" fill="none" className="w-full h-auto" aria-hidden="true">
          <rect x="24" y="16" width="232" height="138" rx="16" fill="#FFF9F0" stroke="#292929" strokeWidth="2.5" />
          <rect x="40" y="34" width="136" height="30" rx="12" fill="#D9F2E6" stroke="#292929" strokeWidth="2" />
          <rect x="52" y="46" width="82" height="6" rx="3" fill="#292929" />
          <rect x="96" y="74" width="144" height="34" rx="12" fill="#DCD4FF" stroke="#292929" strokeWidth="2" />
          <rect x="110" y="88" width="102" height="6" rx="3" fill="#292929" />
          <rect x="40" y="116" width="116" height="24" rx="10" fill="#FFE89A" stroke="#292929" strokeWidth="2" />
          <circle cx="222" cy="46" r="16" fill="#FFDCE5" stroke="#292929" strokeWidth="2" />
          <text x="222" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="#292929">AI</text>
        </svg>
      );
    case 'llm':
      return (
        <svg viewBox="0 0 280 170" fill="none" className="w-full h-auto" aria-hidden="true">
          <rect x="20" y="20" width="72" height="34" rx="10" fill="#DCD4FF" stroke="#292929" strokeWidth="2" />
          <text x="56" y="41" textAnchor="middle" fontSize="11" fontWeight="700" fill="#292929">Gemini</text>
          <rect x="20" y="68" width="72" height="34" rx="10" fill="#FFDCE5" stroke="#292929" strokeWidth="2" />
          <text x="56" y="89" textAnchor="middle" fontSize="11" fontWeight="700" fill="#292929">OpenAI</text>
          <rect x="20" y="116" width="72" height="34" rx="10" fill="#D9F2E6" stroke="#292929" strokeWidth="2" />
          <text x="56" y="137" textAnchor="middle" fontSize="11" fontWeight="700" fill="#292929">Ollama</text>
          <path d="M92 37H134M92 85H134M92 133H134" stroke="#292929" strokeWidth="2.5" strokeDasharray="4 3" />
          <rect x="134" y="48" width="124" height="74" rx="16" fill="#FFE89A" stroke="#292929" strokeWidth="2.5" />
          <text x="196" y="82" textAnchor="middle" fontSize="13" fontWeight="700" fill="#292929">Unified Odoo</text>
          <text x="196" y="100" textAnchor="middle" fontSize="11" fontWeight="600" fill="#292929">LLM Interface</text>
        </svg>
      );
    case 'biomatrix':
      return (
        <svg viewBox="0 0 280 170" fill="none" className="w-full h-auto" aria-hidden="true">
          <rect x="26" y="28" width="84" height="114" rx="14" fill="#FFDCE5" stroke="#292929" strokeWidth="2.5" />
          <circle cx="68" cy="70" r="22" fill="#FFF9F0" stroke="#292929" strokeWidth="2" />
          <path d="M60 70C60 64 76 64 76 70C76 78 60 78 60 70Z" stroke="#292929" strokeWidth="2" />
          <rect x="44" y="108" width="48" height="18" rx="6" fill="#FFE89A" stroke="#292929" strokeWidth="2" />
          <path d="M114 85H166" stroke="#292929" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M156 76L167 85L156 94" stroke="#292929" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="170" y="34" width="86" height="102" rx="14" fill="#D9F2E6" stroke="#292929" strokeWidth="2.5" />
          <rect x="184" y="54" width="58" height="12" rx="5" fill="#FFF9F0" stroke="#292929" strokeWidth="2" />
          <rect x="184" y="76" width="58" height="12" rx="5" fill="#FFF9F0" stroke="#292929" strokeWidth="2" />
          <rect x="184" y="98" width="40" height="12" rx="5" fill="#DCD4FF" stroke="#292929" strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 280 170" fill="none" className="w-full h-auto" aria-hidden="true">
          <circle cx="70" cy="85" r="34" fill="#DCD4FF" stroke="#292929" strokeWidth="2.5" />
          <text x="70" y="89" textAnchor="middle" fontSize="12" fontWeight="700" fill="#292929">APP</text>
          <circle cx="210" cy="85" r="34" fill="#FFE89A" stroke="#292929" strokeWidth="2.5" />
          <text x="210" y="89" textAnchor="middle" fontSize="12" fontWeight="700" fill="#292929">ODOO</text>
          <path d="M106 72H174" stroke="#292929" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M164 64L174 72L164 80" stroke="#292929" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M174 98H106" stroke="#292929" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M116 90L106 98L116 106" stroke="#292929" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="115" y="24" width="50" height="22" rx="8" fill="#D9F2E6" stroke="#292929" strokeWidth="2" />
          <text x="140" y="39" textAnchor="middle" fontSize="10" fontWeight="700" fill="#292929">REST</text>
        </svg>
      );
  }
}
