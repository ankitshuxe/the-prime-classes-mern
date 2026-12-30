/**
 * The Prime Classes — Brand Logo & Variations
 * Variations: 'horizontal' | 'stacked' | 'icon' | 'seal'
 * Surface variants: 'light' (dark green on light bg) | 'dark' (light/white on dark green bg)
 */
function ShieldMark({ variant = 'light', size = 44 }) {
  const isDark = variant === 'dark';
  const outerStroke = isDark ? '#8fc0b2' : '#527e72';
  const fill = isDark ? '#ffffff' : '#1b4332';
  const cutout = isDark ? '#133024' : '#ffffff';

  return (
    <svg
      viewBox="0 0 120 136"
      width={size}
      height={Math.round(size * (136 / 120))}
      style={{ display: 'block', flexShrink: 0 }}
      aria-hidden="true"
    >
      {/* Outer Shield Frame */}
      <path
        d="M 10 10 L 110 10 L 110 74 C 110 104 60 126 60 126 C 60 126 10 104 10 74 Z"
        fill="none"
        stroke={outerStroke}
        strokeWidth="6.5"
        strokeLinejoin="miter"
      />

      {/* Top-Left Compartment (Puzzle Piece) */}
      <path
        d="M 18 18 L 57 18 L 57 58 L 18 76 Z"
        fill={fill}
      />
      <path
        d="M 33 32 H 41 C 41 29 45 29 45 32 H 50 V 39 C 53 39 53 44 50 44 V 51 H 43 C 43 48 39 48 39 51 H 33 V 44 C 30 44 30 39 33 39 Z"
        fill={cutout}
      />

      {/* Top-Right Compartment (Torch) */}
      <path
        d="M 63 18 L 102 18 L 102 76 L 63 58 Z"
        fill={fill}
      />
      {/* Torch Flame & Handle */}
      <path
        d="M 82.5 24 C 82.5 24 89 31 89 36.5 C 89 40.5 86 43 82.5 43 C 79 43 76 40.5 76 36.5 C 76 33 78.5 30 80 28.5 C 79.5 31.5 81 33 82.5 32 C 83.5 30 82.5 24 82.5 24 Z"
        fill={cutout}
      />
      <path d="M 75 45 H 90 L 87 49 H 78 Z" fill={cutout} />
      <path d="M 80 51 H 85 L 84 62 H 81 Z" fill={cutout} />

      {/* Bottom Compartment (Open Book) */}
      <path
        d="M 18 82 L 60 64 L 102 82 C 98 102 60 118 60 118 C 60 118 22 102 18 82 Z"
        fill={fill}
      />
      {/* Open Book Pages Cutout */}
      <path
        d="M 34 84 C 42 82 52 84 58 88 V 104 C 52 100 42 98 34 100 Z"
        fill={cutout}
      />
      <path
        d="M 86 84 C 78 82 68 84 62 88 V 104 C 68 100 78 98 86 100 Z"
        fill={cutout}
      />
      <path
        d="M 30 86 V 102 C 40 100 51 102 60 107 C 69 102 80 100 90 102 V 86"
        fill="none"
        stroke={cutout}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SealMark({ variant = 'light', size = 120 }) {
  const isDark = variant === 'dark';
  const ringFill = isDark ? '#ffffff' : '#1b4332';
  const ribbonFill = isDark ? '#8fc0b2' : '#527e72';
  const ringText = isDark ? '#133024' : '#ffffff';
  const centerBg = isDark ? '#133024' : '#ffffff';

  return (
    <svg
      viewBox="0 0 180 180"
      width={size}
      height={size}
      style={{ display: 'block', flexShrink: 0 }}
      aria-hidden="true"
    >
      <defs>
        <path id="tpc-seal-top" d="M 32 90 A 58 58 0 1 1 148 90" />
        <path id="tpc-seal-bot" d="M 30 96 A 60 60 0 0 0 150 96" />
      </defs>

      {/* Outer Ring */}
      <circle cx="90" cy="90" r="76" fill={ringFill} />
      <circle cx="90" cy="90" r="46" fill={centerBg} />

      {/* Horizontal Ribbon */}
      <path
        d="M 6 77 L 174 77 L 166 90 L 174 103 L 6 103 L 14 90 Z"
        fill={ribbonFill}
      />
      <circle cx="90" cy="90" r="44" fill={centerBg} />

      {/* Arched Sans Typography */}
      <text
        fill={ringText}
        fontFamily="'DM Sans', 'Helvetica Neue', Arial, sans-serif"
        fontSize="14.5"
        fontWeight="700"
        letterSpacing="0.18em"
      >
        <textPath href="#tpc-seal-top" startOffset="50%" textAnchor="middle">
          THE PRIME
        </textPath>
      </text>
      <text
        fill={ringText}
        fontFamily="'DM Sans', 'Helvetica Neue', Arial, sans-serif"
        fontSize="14"
        fontWeight="700"
        letterSpacing="0.2em"
      >
        <textPath href="#tpc-seal-bot" startOffset="50%" textAnchor="middle">
          CLASSES
        </textPath>
      </text>

      {/* Inner Shield */}
      <g transform="translate(57, 52) scale(0.55)">
        <ShieldMark variant={variant} size={120} />
      </g>
    </svg>
  );
}

export default function BrandLogo({
  variation = 'horizontal',
  variant = 'light',
  height = 44,
}) {
  const isDark = variant === 'dark';
  const textColor = isDark ? '#ffffff' : '#133024';

  if (variation === 'icon') {
    return <ShieldMark variant={variant} size={height} />;
  }

  if (variation === 'seal') {
    return <SealMark variant={variant} size={height} />;
  }

  if (variation === 'stacked') {
    return (
      <span
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.55rem',
          textAlign: 'center',
        }}
      >
        <ShieldMark variant={variant} size={Math.round(height * 1.4)} />
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 700,
            fontSize: '0.98rem',
            lineHeight: 1.12,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: textColor,
          }}
        >
          THE PRIME
          <br />
          CLASSES
        </span>
      </span>
    );
  }

  /* Default: 'horizontal' */
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.65rem',
      }}
    >
      <ShieldMark variant={variant} size={height} />
      <span
        style={{
          fontFamily: 'var(--font-sans)',
          fontWeight: 700,
          fontSize: '1.02rem',
          lineHeight: 1.12,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          color: textColor,
          display: 'block',
        }}
      >
        THE PRIME
        <br />
        CLASSES
      </span>
    </span>
  );
}
