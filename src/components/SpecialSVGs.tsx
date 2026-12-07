import React from 'react';

/**
 * A beautiful SVG Jar of Coins, matching the uploaded cover artwork.
 */
export const JarOfCoinsSVG: React.FC<{ progress: number }> = ({ progress }) => {
  // progress is 0 to 100
  const coinCount = Math.min(25, Math.floor((progress / 100) * 20) + 5);
  
  return (
    <svg viewBox="0 0 200 240" className="w-full max-w-[180px] mx-auto drop-shadow-md select-none">
      {/* Background soft glow */}
      <circle cx="100" cy="140" r="70" fill="#fdfaeb" opacity="0.6" />
      
      {/* Lid Rope & Tag */}
      <path d="M 70 52 L 130 52 L 130 58 L 70 58 Z" fill="#d97706" />
      <path d="M 65 42 L 135 42 Q 135 50 130 52 L 70 52 Q 65 50 65 42 Z" fill="#b45309" />
      <ellipse cx="100" cy="42" rx="35" ry="8" fill="#d97706" />
      
      {/* Tag hanging down */}
      <g transform="rotate(12, 125, 60)">
        <polygon points="110,60 150,60 155,85 115,85" fill="#f5e0b3" stroke="#b45309" strokeWidth="1" />
        <circle cx="118" cy="72" r="2" fill="#78350f" />
        <line x1="100" y1="52" x2="118" y2="72" stroke="#78350f" strokeWidth="1.5" />
        {/* Arabic text "حلمي" */}
        <text x="135" y="77" fontFamily="Cairo" fontSize="8" fontWeight="bold" fill="#78350f" textAnchor="middle">أحلامي</text>
      </g>
      
      {/* Jar Body Glass */}
      <path d="M 70 58 C 50 80 45 100 45 130 C 45 195 65 215 100 215 C 135 215 155 195 155 130 C 155 100 150 80 130 58 Z" 
        fill="rgba(240, 249, 255, 0.4)" 
        stroke="#93c5fd" 
        strokeWidth="3.5" 
      />
      
      {/* Inner reflection */}
      <path d="M 145 110 C 145 170 130 195 100 200" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
      <path d="M 55 110 C 55 80 60 70 75 62" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
      
      {/* Paper Banknote inside Jar */}
      {progress > 15 && (
        <g transform="translate(65, 120) rotate(-15)">
          <rect x="0" y="0" width="70" height="36" rx="2" fill="#d1fae5" stroke="#047857" strokeWidth="1" />
          <circle cx="35" cy="18" r="10" fill="#a7f3d0" opacity="0.8" />
          <line x1="8" y1="5" x2="62" y2="5" stroke="#047857" strokeWidth="0.5" strokeDasharray="3,3" />
          <line x1="8" y1="31" x2="62" y2="31" stroke="#047857" strokeWidth="0.5" strokeDasharray="3,3" />
          <text x="35" y="22" fontFamily="Cairo" fontSize="10" fontWeight="bold" fill="#045f43" textAnchor="middle">200</text>
        </g>
      )}

      {/* Floating Coins inside Jar */}
      {Array.from({ length: coinCount }).map((_, i) => {
        const seed = (i * 47) % 70;
        const x = 70 + (seed % 60);
        const y = 140 + ((i * 31) % 55);
        const size = 10 + (seed % 5);
        const angle = (seed * 11) % 360;
        return (
          <g key={i} transform={`translate(${x}, ${y}) rotate(${angle})`}>
            {/* Coin shadow */}
            <circle cx="1" cy="1.5" r={size} fill="#b45309" opacity="0.4" />
            {/* Coin body */}
            <circle cx="0" cy="0" r={size} fill="#f59e0b" stroke="#d97706" strokeWidth="1.2" />
            {/* Inner rim */}
            <circle cx="0" cy="0" r={size - 2.5} fill="#fbbf24" stroke="#d97706" strokeWidth="0.5" strokeDasharray="2,1" />
            <text x="0" y="3" fontSize={size - 3} fill="#78350f" fontFamily="Tajawal" fontWeight="bold" textAnchor="middle">$</text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * A heavy, gorgeous metallic digital gold safe with an interactive turning dial.
 */
export const SafeSVG: React.FC<{ progress: number; totalSaved: number; target: number }> = ({ progress, totalSaved, target }) => {
  return (
    <svg viewBox="0 0 200 200" className="w-full max-w-[170px] mx-auto drop-shadow-lg select-none">
      {/* Outer Safe Box */}
      <rect x="15" y="15" width="170" height="170" rx="12" fill="#064e3b" stroke="#b45309" strokeWidth="4" />
      <rect x="25" y="25" width="150" height="150" rx="8" fill="#045f43" />
      
      {/* Gold Corner Accents */}
      <circle cx="25" cy="25" r="4" fill="#f59e0b" />
      <circle cx="175" cy="25" r="4" fill="#f59e0b" />
      <circle cx="25" cy="175" r="4" fill="#f59e0b" />
      <circle cx="175" cy="175" r="4" fill="#f59e0b" />
      
      {/* Door Hinges */}
      <rect x="10" y="45" width="8" height="25" rx="2" fill="#d97706" />
      <rect x="10" y="130" width="8" height="25" rx="2" fill="#d97706" />
      
      {/* Door Inner Bevel */}
      <rect x="40" y="40" width="120" height="120" rx="6" fill="#022c22" stroke="#d97706" strokeWidth="1.5" />
      
      {/* Safe Dial Base */}
      <circle cx="100" cy="100" r="35" fill="#111827" stroke="#f59e0b" strokeWidth="2.5" />
      
      {/* Incremental ticks around the dial */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = i * 30;
        const x1 = 100 + Math.cos((angle * Math.PI) / 180) * 28;
        const y1 = 100 + Math.sin((angle * Math.PI) / 180) * 28;
        const x2 = 100 + Math.cos((angle * Math.PI) / 180) * 33;
        const y2 = 100 + Math.sin((angle * Math.PI) / 180) * 33;
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f59e0b" strokeWidth="1.5" />
        );
      })}
      
      {/* Dial Wheel Center (Rotate based on progress) */}
      <g transform={`rotate(${progress * 3.6}, 100, 100)`}>
        <circle cx="100" cy="100" r="20" fill="#4b5563" stroke="#9ca3af" strokeWidth="1" />
        {/* Handle bar */}
        <rect x="95" y="70" width="10" height="60" rx="3" fill="#d97706" />
        <circle cx="100" cy="73" r="5" fill="#f59e0b" />
        <circle cx="100" cy="127" r="5" fill="#f59e0b" />
        <circle cx="100" cy="100" r="6" fill="#f59e0b" />
      </g>
      
      {/* Mini LCD Display */}
      <rect x="65" y="50" width="70" height="18" rx="2" fill="#065f46" stroke="#d97706" strokeWidth="1" />
      <text x="100" y="63" fontFamily="Courier New, monospace" fontSize="10" fontWeight="bold" fill="#34d399" textAnchor="middle">
        {totalSaved} / {target}
      </text>
      
      {/* Keyhole */}
      <circle cx="145" cy="100" r="5" fill="#000" />
      <polygon points="143,100 147,100 148,110 142,110" fill="#000" />
    </svg>
  );
};

/**
 * A majestic Gold Key visual showing progress checkpoints.
 */
export const GoldKeySVG: React.FC<{ progress: number }> = ({ progress }) => {
  return (
    <svg viewBox="0 0 240 100" className="w-full max-w-[200px] mx-auto drop-shadow-md select-none">
      {/* Key Ring Handle (Heart/Infinity Royal Shape) */}
      <path d="M 50 50 C 20 20, 10 50, 50 50 C 10 50, 20 80, 50 50 Z" 
        fill="none" 
        stroke={progress >= 20 ? "#f59e0b" : "#9ca3af"} 
        strokeWidth="6" 
        strokeLinecap="round"
      />
      <circle cx="50" cy="50" r="16" 
        fill="none" 
        stroke={progress >= 40 ? "#d97706" : "#6b7280"} 
        strokeWidth="4" 
      />
      <circle cx="50" cy="50" r="6" fill={progress >= 50 ? "#f59e0b" : "#4b5563"} />

      {/* Key Shaft */}
      <line x1="66" y1="50" x2="180" y2="50" 
        stroke={progress >= 60 ? "#f59e0b" : "#9ca3af"} 
        strokeWidth="8" 
        strokeLinecap="round" 
      />
      
      {/* Shaft Detail Ribs */}
      <rect x="85" y="44" width="6" height="12" fill={progress >= 70 ? "#d97706" : "#4b5563"} />
      <rect x="125" y="44" width="6" height="12" fill={progress >= 80 ? "#d97706" : "#4b5563"} />

      {/* Key Bit (The teeth that unlock) */}
      <path d="M 160 50 L 160 74 L 172 74 L 172 62 L 180 62 L 180 50 Z" 
        fill={progress >= 90 ? "#f59e0b" : "#9ca3af"} 
        stroke={progress >= 100 ? "#d97706" : "#4b5563"} 
        strokeWidth="1.5" 
      />
      <circle cx="166" cy="62" r="3" fill="#faf7f0" opacity="0.3" />

      {/* Sparks of success */}
      {progress >= 100 && (
        <g>
          <path d="M 195 35 L 205 25" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
          <path d="M 195 65 L 205 75" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
          <path d="M 185 50 L 200 50" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
          <circle cx="210" cy="50" r="2.5" fill="#f59e0b" />
        </g>
      )}
    </svg>
  );
};

/**
 * An interactive target / bullseye graphic with circles that are colored in.
 */
export const TargetBullseyeSVG: React.FC<{ progress: number }> = ({ progress }) => {
  return (
    <svg viewBox="0 0 200 200" className="w-full max-w-[170px] mx-auto drop-shadow-md select-none">
      {/* Outer black support structure */}
      <rect x="95" y="100" width="10" height="90" fill="#374151" />
      <polygon points="60,190 140,190 100,160" fill="#1f2937" />
      
      {/* Concentric rings */}
      {/* 25% Ring (Outer) */}
      <circle cx="100" cy="100" r="80" 
        fill={progress >= 25 ? "#064e3b" : "#e5e7eb"} 
        stroke="#1e293b" 
        strokeWidth="3" 
      />
      
      {/* 50% Ring */}
      <circle cx="100" cy="100" r="60" 
        fill={progress >= 50 ? "#d97706" : "#ffffff"} 
        stroke="#1e293b" 
        strokeWidth="2.5" 
      />
      
      {/* 75% Ring */}
      <circle cx="100" cy="100" r="40" 
        fill={progress >= 75 ? "#047857" : "#f3f4f6"} 
        stroke="#1e293b" 
        strokeWidth="2" 
      />
      
      {/* 100% Center (Bullseye) */}
      <circle cx="100" cy="100" r="20" 
        fill={progress >= 100 ? "#f59e0b" : "#ef4444"} 
        stroke="#1e293b" 
        strokeWidth="2" 
      />
      <circle cx="100" cy="100" r="6" fill="#ffffff" />

      {/* Arrow in the center if 100% */}
      {progress >= 100 ? (
        <g transform="translate(10, 10) rotate(-35, 100, 100)">
          {/* Arrow shaft */}
          <line x1="100" y1="100" x2="160" y2="40" stroke="#111827" strokeWidth="4" />
          {/* Arrow head */}
          <polygon points="100,100 115,103 103,115" fill="#111827" />
          {/* Arrow fletching */}
          <polygon points="152,48 165,35 158,42" fill="#f3f4f6" stroke="#111827" strokeWidth="1" />
          <polygon points="148,52 161,39 154,46" fill="#f3f4f6" stroke="#111827" strokeWidth="1" />
        </g>
      ) : (
        // Drawing an arrow pointing to target but not hit yet
        <g transform="translate(145, 35) rotate(-40)">
          <line x1="0" y1="0" x2="50" y2="0" stroke="#9ca3af" strokeWidth="3" strokeDasharray="2,2" />
          <polygon points="0,0 10,-4 10,4" fill="#9ca3af" />
        </g>
      )}
    </svg>
  );
};

/**
 * Beautiful ornate crown icon to put atop titles or special covers
 */
export const CrownSVG: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z" fill="#f59e0b" />
      <path d="M3 20h18" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
};

export const SparklesSVG: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 3v3M12 18v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M3 12h3M18 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
    </svg>
  );
};

/**
 * Individual renders of our 6 premium achievement badges.
 */
export const BadgeSVG: React.FC<{ icon: string; unlocked: boolean; className?: string }> = ({ icon, unlocked, className = "w-16 h-16" }) => {
  const getColors = () => {
    if (!unlocked) return { primary: '#9ca3af', secondary: '#cbd5e1', accent: '#6b7280', text: '#4b5563' };
    switch (icon) {
      case 'Sparkles': // First step
        return { primary: '#059669', secondary: '#10b981', accent: '#f59e0b', text: '#064e3b' };
      case 'Calendar': // Weekly
        return { primary: '#2563eb', secondary: '#60a5fa', accent: '#f59e0b', text: '#1e3a8a' };
      case 'Coins': // Coins challenge
        return { primary: '#b45309', secondary: '#f59e0b', accent: '#fbbf24', text: '#78350f' };
      case 'Search': // Smart Purchase
        return { primary: '#7c3aed', secondary: '#a78bfa', accent: '#34d399', text: '#4c1d95' };
      case 'Lock': // Safe / 50%
        return { primary: '#0d9488', secondary: '#2dd4bf', accent: '#f59e0b', text: '#115e59' };
      case 'Trophy': // 100% Complete
        return { primary: '#b45309', secondary: '#d97706', accent: '#f59e0b', text: '#ffffff' };
      default:
        return { primary: '#059669', secondary: '#10b981', accent: '#f59e0b', text: '#064e3b' };
    }
  };

  const colors = getColors();

  return (
    <svg viewBox="0 0 100 100" className={`${className} drop-shadow-md select-none transition-transform duration-300 hover:scale-105`}>
      {/* Outer Ring with dashed decoration */}
      <circle cx="50" cy="50" r="45" fill={unlocked ? "#fdfbf7" : "#f3f4f6"} stroke={colors.primary} strokeWidth="3" />
      <circle cx="50" cy="50" r="41" fill="none" stroke={colors.secondary} strokeWidth="1.5" strokeDasharray="3,2" />
      
      {/* Badge Ribbon Hanging down for Trophy */}
      {unlocked && icon === 'Trophy' && (
        <g opacity="0.85">
          <polygon points="35,70 35,98 50,90 65,98 65,70" fill="#ef4444" stroke="#b91c1c" strokeWidth="1" />
          <polygon points="42,70 42,94 50,88 58,94 58,70" fill="#f59e0b" />
        </g>
      )}

      {/* Internal Shield or Burst */}
      {icon === 'Trophy' ? (
        <polygon points="50,15 80,30 80,60 50,85 20,60 20,30" fill={colors.accent} stroke={colors.primary} strokeWidth="2" />
      ) : (
        <circle cx="50" cy="50" r="32" fill={unlocked ? `url(#grad-${icon})` : '#cbd5e1'} stroke={colors.primary} strokeWidth="2.5" />
      )}

      {/* Dynamic Gradients */}
      {unlocked && (
        <defs>
          <linearGradient id={`grad-${icon}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors.secondary} />
            <stop offset="100%" stopColor={colors.primary} />
          </linearGradient>
        </defs>
      )}

      {/* Icon Graphic */}
      <g transform="translate(32, 32) scale(1.5)">
        {icon === 'Sparkles' && (
          <path d="M12 2v4M12 18v4M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h4M18 12h4M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" 
            stroke={unlocked ? '#fff' : '#6b7280'} strokeWidth="1.5" strokeLinecap="round" />
        )}
        {icon === 'Calendar' && (
          <path d="M19 4H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM16 2v4M8 2v4M3 10h18" 
            stroke={unlocked ? '#fff' : '#6b7280'} strokeWidth="1.5" strokeLinecap="round" />
        )}
        {icon === 'Coins' && (
          <g stroke={unlocked ? '#78350f' : '#6b7280'} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="8" cy="8" r="7" fill={unlocked ? '#f59e0b' : '#cbd5e1'} />
            <path d="M8 5v6M6 8h4" />
          </g>
        )}
        {icon === 'Search' && (
          <path d="M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM21 21l-4.35-4.35" 
            stroke={unlocked ? '#fff' : '#6b7280'} strokeWidth="1.8" strokeLinecap="round" />
        )}
        {icon === 'Lock' && (
          <path d="M18 11V7a6 6 0 0 0-12 0v4H4v10h16V11zM8 11V7a4 4 0 0 1 8 0v4z" 
            stroke={unlocked ? '#fff' : '#6b7280'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        )}
        {icon === 'Trophy' && (
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34M12 2a4 4 0 0 0-4 4v5c0 2.2 1.8 4 4 4s4-1.8 4-4V6a4 4 0 0 0-4-4z" 
            stroke="#78350f" fill="#f59e0b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </g>
      
      {/* Tiny Locked Padlock overlay */}
      {!unlocked && (
        <g transform="translate(68, 68)">
          <circle cx="10" cy="10" r="10" fill="#9ca3af" stroke="#ffffff" strokeWidth="1" />
          <path d="M7 11V9a3 3 0 0 1 6 0v2" stroke="#ffffff" strokeWidth="1.2" fill="none" />
          <rect x="5" y="11" width="10" height="7" rx="1" fill="#4b5563" />
        </g>
      )}
    </svg>
  );
};
