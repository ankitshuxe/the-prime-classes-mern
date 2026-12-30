/**
 * The Prime Classes — Brand Logo & Variations
 * Uses official brand vector assets from /images/tpc-*.svg
 * Variations: 'horizontal' | 'wordmark' | 'stacked' | 'icon' | 'logomark' | 'seal' | 'emblem'
 * Surface variants: 'light' (on light background) | 'dark' (on dark background)
 */
const LOGO_SPECS = {
  wordmark: { file: 'wordmark', ratio: 163 / 80 },
  logomark: { file: 'logomark', ratio: 105 / 124 },
  emblem: { file: 'emblem', ratio: 1 },
};

const VARIATION_MAP = {
  horizontal: 'wordmark',
  wordmark: 'wordmark',
  stacked: 'emblem',
  icon: 'logomark',
  logomark: 'logomark',
  seal: 'emblem',
  emblem: 'emblem',
};

export default function BrandLogo({
  variation = 'horizontal',
  variant = 'light',
  height = 44,
  alt = 'The Prime Classes',
}) {
  const mode = variant === 'dark' ? 'dark' : 'light';
  const kind = VARIATION_MAP[variation] || 'wordmark';
  const spec = LOGO_SPECS[kind];
  const width = Math.round(height * spec.ratio);

  return (
    <img
      src={`/images/tpc-${spec.file}-${mode}.svg`}
      alt={alt}
      width={width}
      height={height}
      style={{
        display: 'block',
        height: `${height}px`,
        width: 'auto',
        flexShrink: 0,
        objectFit: 'contain',
      }}
      decoding="async"
    />
  );
}
