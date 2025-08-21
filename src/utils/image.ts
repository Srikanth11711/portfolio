function hashStringToInt(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function pickColorsFromHash(hash: number): { start: string; end: string; accent: string } {
  const hue1 = hash % 360;
  const hue2 = (hash * 7) % 360;
  const hue3 = (hash * 13) % 360;
  const start = `hsl(${hue1} 70% 60%)`;
  const end = `hsl(${hue2} 70% 55%)`;
  const accent = `hsl(${hue3} 75% 50%)`;
  return { start, end, accent };
}

function getInitialsFromTitle(title: string): string {
  const words = title.trim().split(/\s+/).slice(0, 3);
  const initials = words.map((w) => w[0]?.toUpperCase() ?? '').join('');
  return initials || 'PRJ';
}

export function generateTitleSvgDataUrl(
  title: string,
  width = 800,
  height = 500
): string {
  const hash = hashStringToInt(title);
  const { start, end, accent } = pickColorsFromHash(hash);
  const initials = getInitialsFromTitle(title);
  const safeTitle = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="${start}" />
      <stop offset="100%" stop-color="${end}" />
    </linearGradient>
    <radialGradient id="r" cx="75%" cy="20%" r="80%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.3" />
      <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
    </radialGradient>
    <filter id="noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer>
        <feFuncA type="linear" slope="0.03"/>
      </feComponentTransfer>
    </filter>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#r)"/>
  <rect width="100%" height="100%" filter="url(#noise)" opacity="0.25" />

  <g opacity="0.15" transform="translate(${width * 0.15}, ${height * 0.1}) rotate(-12)">
    <circle cx="0" cy="0" r="120" stroke="white" stroke-width="2" fill="none" />
    <circle cx="0" cy="0" r="160" stroke="white" stroke-width="2" fill="none" />
    <circle cx="0" cy="0" r="200" stroke="white" stroke-width="2" fill="none" />
  </g>

  <text x="7%" y="68%" font-family="system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica, Arial" font-weight="700" font-size="${Math.min(
    width,
    height
  ) * 0.5}" fill="rgba(255,255,255,0.25)">${initials}</text>

  <text x="7%" y="86%" font-family="system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica, Arial" font-weight="600" font-size="${Math.min(
    width,
    height
  ) * 0.12}" fill="white">${safeTitle}</text>
</svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function projectImageFor(title: string, image?: string | null): string {
  const isMissing = !image || image.trim() === '';
  const isPlaceholder = image ? /placehold\.co/.test(image) : false;
  if (isMissing || isPlaceholder) {
    return generateTitleSvgDataUrl(title);
  }
  return image as string;
}


