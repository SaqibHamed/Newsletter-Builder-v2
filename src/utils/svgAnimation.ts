export interface VectorAnimationPreset {
  id: string;
  label: string;
  description: string;
  defaultWidth: number;
  altText: string;
  svgCode: string;
}

export const VECTOR_ANIMATION_PRESETS: VectorAnimationPreset[] = [
  {
    id: 'checkmark',
    label: 'Erfolg / Bestätigung',
    description: 'Animierter autolina Bestätigungs-Haken (Loop)',
    defaultWidth: 160,
    altText: 'Bestätigung Animation',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160" role="img" aria-label="Bestätigung">
  <style>
    .va-halo { transform-origin: 80px 80px; animation: vaPulse 2.8s ease-in-out infinite; }
    .va-ring { stroke-dasharray: 340; stroke-dashoffset: 340; transform-origin: 80px 80px; transform: rotate(-90deg); animation: vaDrawRing 2.8s cubic-bezier(0.65, 0, 0.35, 1) infinite; }
    .va-check { stroke-dasharray: 100; stroke-dashoffset: 100; animation: vaDrawCheck 2.8s cubic-bezier(0.65, 0, 0.35, 1) infinite; }
    .va-dot { transform-origin: 80px 80px; animation: vaSpark 2.8s ease-out infinite; }
    @keyframes vaPulse {
      0%, 100% { transform: scale(0.92); opacity: 0.25; }
      45%, 75% { transform: scale(1.06); opacity: 0.45; }
    }
    @keyframes vaDrawRing {
      0% { stroke-dashoffset: 340; opacity: 0.3; }
      35%, 82% { stroke-dashoffset: 0; opacity: 1; }
      95%, 100% { stroke-dashoffset: 340; opacity: 0.3; }
    }
    @keyframes vaDrawCheck {
      0%, 22% { stroke-dashoffset: 100; opacity: 0; }
      48%, 82% { stroke-dashoffset: 0; opacity: 1; }
      95%, 100% { stroke-dashoffset: 100; opacity: 0; }
    }
    @keyframes vaSpark {
      0%, 30% { transform: scale(0.6); opacity: 0; }
      52% { transform: scale(1.12); opacity: 1; }
      78%, 100% { transform: scale(1.22); opacity: 0; }
    }
  </style>
  <circle class="va-halo" cx="80" cy="80" r="64" fill="#E6F8F9" />
  <circle cx="80" cy="80" r="54" fill="#FFFFFF" stroke="#E5E5E8" stroke-width="4" />
  <circle class="va-ring" cx="80" cy="80" r="54" fill="none" stroke="#08B9C2" stroke-width="6" stroke-linecap="round" />
  <path class="va-check" d="M54 82 L72 99 L108 63" fill="none" stroke="#2E3E6C" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
  <g class="va-dot" fill="#08B9C2">
    <circle cx="80" cy="14" r="3.5" />
    <circle cx="144" cy="60" r="3" />
    <circle cx="20" cy="108" r="3" />
  </g>
</svg>`,
  },
  {
    id: 'car_drive',
    label: 'Fahrzeug in Fahrt',
    description: 'Animiertes Fahrzeug mit drehenden Rädern & Strasse',
    defaultWidth: 320,
    altText: 'Animiertes Fahrzeug',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 150" width="320" height="150" role="img" aria-label="Fahrzeug in Fahrt">
  <style>
    .car-body { animation: carBounce 1.1s ease-in-out infinite; }
    .wheel-l { transform-origin: 104px 104px; animation: wheelSpin 0.9s linear infinite; }
    .wheel-r { transform-origin: 216px 104px; animation: wheelSpin 0.9s linear infinite; }
    .road-dash { animation: roadMove 0.9s linear infinite; }
    .wind-line { animation: windFlow 1.4s ease-in-out infinite; }
    @keyframes carBounce {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-2.5px); }
    }
    @keyframes wheelSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes roadMove {
      from { stroke-dashoffset: 0; }
      to { stroke-dashoffset: 48; }
    }
    @keyframes windFlow {
      0% { transform: translateX(16px); opacity: 0; }
      40% { opacity: 0.9; }
      100% { transform: translateX(-28px); opacity: 0; }
    }
  </style>
  <rect x="0" y="0" width="320" height="150" rx="16" fill="#F4F6FA" />
  <line x1="24" y1="122" x2="296" y2="122" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round" />
  <line class="road-dash" x1="36" y1="132" x2="284" y2="132" stroke="#08B9C2" stroke-width="3" stroke-linecap="round" stroke-dasharray="22 26" />
  <g class="wind-line" stroke="#08B9C2" stroke-width="2.5" stroke-linecap="round">
    <line x1="42" y1="54" x2="74" y2="54" />
    <line x1="30" y1="68" x2="58" y2="68" />
  </g>
  <g class="car-body">
    <path d="M68 102 L72 78 C75 68 85 62 98 60 L124 44 C135 37 152 35 176 35 C200 35 215 44 227 58 L249 64 C260 67 266 75 266 86 L266 102 C266 106 262 108 258 108 L74 108 C70 108 68 105 68 102 Z" fill="#2E3E6C" />
    <path d="M112 60 L132 47 C140 42 152 41 174 41 C194 41 206 47 215 60 Z" fill="#E6F8F9" />
    <line x1="165" y1="41" x2="165" y2="60" stroke="#2E3E6C" stroke-width="3" />
    <rect x="249" y="76" width="14" height="7" rx="3.5" fill="#08B9C2" />
    <rect x="70" y="78" width="9" height="6" rx="3" fill="#F87171" />
  </g>
  <g class="wheel-l">
    <circle cx="104" cy="104" r="17" fill="#18181B" />
    <circle cx="104" cy="104" r="8" fill="#FFFFFF" />
    <line x1="104" y1="96" x2="104" y2="112" stroke="#2E3E6C" stroke-width="2.5" />
    <line x1="96" y1="104" x2="112" y2="104" stroke="#2E3E6C" stroke-width="2.5" />
  </g>
  <g class="wheel-r">
    <circle cx="216" cy="104" r="17" fill="#18181B" />
    <circle cx="216" cy="104" r="8" fill="#FFFFFF" />
    <line x1="216" y1="96" x2="216" y2="112" stroke="#2E3E6C" stroke-width="2.5" />
    <line x1="208" y1="104" x2="224" y2="104" stroke="#2E3E6C" stroke-width="2.5" />
  </g>
</svg>`,
  },
  {
    id: 'highlight_pulse',
    label: 'Neu / Highlight Impuls',
    description: 'Pulsierender Fokus-Badge für Angebote & Updates',
    defaultWidth: 160,
    altText: 'Highlight Animation',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160" role="img" aria-label="Highlight">
  <style>
    .ring-1 { transform-origin: 80px 80px; animation: ripple 2.4s ease-out infinite; }
    .ring-2 { transform-origin: 80px 80px; animation: ripple 2.4s ease-out 1.2s infinite; }
    .star { transform-origin: 80px 80px; animation: starFloat 2.4s ease-in-out infinite; }
    @keyframes ripple {
      0% { transform: scale(0.55); opacity: 0.75; }
      100% { transform: scale(1.18); opacity: 0; }
    }
    @keyframes starFloat {
      0%, 100% { transform: scale(0.96) rotate(0deg); }
      50% { transform: scale(1.08) rotate(12deg); }
    }
  </style>
  <circle class="ring-1" cx="80" cy="80" r="58" fill="none" stroke="#08B9C2" stroke-width="4" />
  <circle class="ring-2" cx="80" cy="80" r="58" fill="none" stroke="#2E3E6C" stroke-width="3" />
  <circle cx="80" cy="80" r="42" fill="#2E3E6C" />
  <path class="star" d="M80 51 L86.5 73.5 L109 80 L86.5 86.5 L80 109 L73.5 86.5 L51 80 L73.5 73.5 Z" fill="#08B9C2" />
</svg>`,
  },
  {
    id: 'calendar_check',
    label: 'Termin / Probefahrt',
    description: 'Animierter Kalender für Terminbestätigungen',
    defaultWidth: 180,
    altText: 'Termin Animation',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 150" width="180" height="150" role="img" aria-label="Termin bestätigt">
  <style>
    .cal-badge { transform-origin: 126px 104px; animation: badgePop 2.8s cubic-bezier(0.34, 1.56, 0.64, 1) infinite; }
    .cal-check { stroke-dasharray: 45; stroke-dashoffset: 45; animation: calTick 2.8s ease-out infinite; }
    @keyframes badgePop {
      0%, 15% { transform: scale(0.6); opacity: 0.4; }
      35%, 85% { transform: scale(1); opacity: 1; }
      100% { transform: scale(0.6); opacity: 0.4; }
    }
    @keyframes calTick {
      0%, 25% { stroke-dashoffset: 45; }
      50%, 88% { stroke-dashoffset: 0; }
      100% { stroke-dashoffset: 45; }
    }
  </style>
  <rect x="28" y="24" width="112" height="98" rx="14" fill="#FFFFFF" stroke="#2E3E6C" stroke-width="4" />
  <path d="M28 48 L140 48 L140 38 C140 30 134 24 126 24 L42 24 C34 24 28 30 28 38 Z" fill="#2E3E6C" />
  <rect x="52" y="14" width="8" height="20" rx="4" fill="#08B9C2" />
  <rect x="108" y="14" width="8" height="20" rx="4" fill="#08B9C2" />
  <g fill="#E2E8F0">
    <rect x="44" y="62" width="16" height="12" rx="3" />
    <rect x="68" y="62" width="16" height="12" rx="3" />
    <rect x="92" y="62" width="16" height="12" rx="3" />
    <rect x="44" y="84" width="16" height="12" rx="3" />
    <rect x="68" y="84" width="16" height="12" rx="3" />
  </g>
  <g class="cal-badge">
    <circle cx="126" cy="104" r="24" fill="#08B9C2" stroke="#FFFFFF" stroke-width="4" />
    <path class="cal-check" d="M115 104 L123 112 L138 96" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
  </g>
</svg>`,
  },
];

const ALLOWED_SVG_TAGS = new Set([
  'svg',
  'g',
  'defs',
  'symbol',
  'use',
  'title',
  'desc',
  'style',
  'path',
  'circle',
  'ellipse',
  'rect',
  'line',
  'polyline',
  'polygon',
  'text',
  'tspan',
  'lineargradient',
  'radialgradient',
  'stop',
  'clippath',
  'mask',
  'pattern',
  'filter',
  'fegaussianblur',
  'feoffset',
  'femerge',
  'femergenode',
  'fedropshadow',
  'fecolormatrix',
  'feblend',
  'feflood',
  'fecomposite',
  'animate',
  'animatetransform',
  'animatemotion',
  'set',
  'mpath',
]);

const BLOCKED_SUBTREE_TAGS = new Set([
  'script',
  'foreignobject',
  'iframe',
  'object',
  'embed',
  'audio',
  'video',
  'canvas',
  'form',
  'input',
  'button',
  'textarea',
  'select',
  'meta',
  'link',
  'base',
]);

function sanitizeCssText(css: string): string {
  return css
    .replace(/<\/(style|svg)/gi, '')
    .replace(/@import[^;]*;?/gi, '')
    .replace(/expression\s*\([^)]*\)/gi, '')
    .replace(/behavior\s*:[^;]*;?/gi, '')
    .replace(/(javascript|vbscript)\s*:/gi, '')
    .replace(/url\s*\(\s*(['"]?)\s*(?!#)[^)]*\)/gi, 'none');
}

function sanitizeInlineStyle(styleVal: string): string {
  return styleVal
    .replace(/expression\s*\([^)]*\)/gi, '')
    .replace(/behavior\s*:[^;]*;?/gi, '')
    .replace(/(javascript|vbscript|data)\s*:/gi, '')
    .replace(/url\s*\(\s*(['"]?)\s*(?!#)[^)]*\)/gi, 'none');
}

const SMIL_ANIMATION_TAGS = new Set(['animate', 'animatetransform', 'animatemotion', 'set']);
const BLOCKED_SMIL_TARGET_ATTRS = new Set([
  'href',
  'xlink:href',
  'src',
  'data',
  'action',
  'formaction',
  'attributename',
]);

function hasUnsafeAnimationValue(val: string): boolean {
  return /(javascript|vbscript)\s*:/i.test(val) || /url\s*\(\s*(['"]?)\s*(?!#)/i.test(val);
}

export interface SanitizeSvgResult {
  svg: string;
  isValid: boolean;
  error?: string;
  hasAnimation: boolean;
}

/**
 * Bereinigt benutzerdefiniertes SVG-Markup sicher gegen Skript- und Event-Handler-Injektion,
 * bewahrt jedoch sämtliche Vektorformen, CSS-@keyframes und SMIL-Animationen (<animate>, <animateTransform>, etc.).
 */
export function sanitizeSvgMarkup(rawInput: string): SanitizeSvgResult {
  const trimmed = (rawInput || '').trim();
  if (!trimmed) {
    return { svg: '', isValid: false, error: 'Kein SVG-Code vorhanden.', hasAnimation: false };
  }

  // Extrahiere den <svg>...</svg> Block (ignoriert XML-Header oder Kommentare davor/danach)
  const svgStart = trimmed.search(/<svg[\s>]/i);
  const svgEndMatch = trimmed.match(/<\/svg\s*>/gi);
  if (svgStart === -1 || !svgEndMatch) {
    return {
      svg: '',
      isValid: false,
      error: 'Ungültiges SVG: Ein <svg>...</svg> Root-Element wird benötigt.',
      hasAnimation: false,
    };
  }
  const lastCloseIdx = trimmed.toLowerCase().lastIndexOf('</svg');
  const closeEnd = trimmed.indexOf('>', lastCloseIdx);
  const candidate = closeEnd !== -1 ? trimmed.slice(svgStart, closeEnd + 1) : trimmed.slice(svgStart);

  if (typeof DOMParser === 'undefined') {
    return {
      svg: '',
      isValid: false,
      error: 'SVG-Parser ist in dieser Umgebung nicht verfügbar.',
      hasAnimation: false,
    };
  }

  const parser = new DOMParser();
  let doc = parser.parseFromString(candidate, 'image/svg+xml');
  let root: Element | null = doc.documentElement;

  // Fallback über HTML-Parser, falls im SVG z.B. ein xmlns-Attribut fehlt
  if (!root || root.nodeName.toLowerCase() === 'parsererror' || doc.getElementsByTagName('parsererror').length > 0) {
    const htmlDoc = parser.parseFromString(candidate, 'text/html');
    const foundSvg = htmlDoc.querySelector('svg');
    if (!foundSvg) {
      return {
        svg: '',
        isValid: false,
        error: 'SVG konnte nicht geparst werden. Bitte XML-Syntax prüfen.',
        hasAnimation: false,
      };
    }
    doc = htmlDoc;
    root = foundSvg;
  }

  if (root.localName.toLowerCase() !== 'svg') {
    return {
      svg: '',
      isValid: false,
      error: 'Root-Element muss <svg> sein.',
      hasAnimation: false,
    };
  }

  let hasAnimation = false;

  const cleanElement = (el: Element) => {
    const nodes = Array.from(el.childNodes);
    for (const node of nodes) {
      // Kommentare und Processing Instructions (z.B. <?xml-stylesheet?>) entfernen
      if (node.nodeType === 8 || node.nodeType === 7) {
        node.parentNode?.removeChild(node);
        continue;
      }
      if (node.nodeType !== 1) continue;

      const child = node as Element;
      const tag = child.localName.toLowerCase();
      if (BLOCKED_SUBTREE_TAGS.has(tag) || !ALLOWED_SVG_TAGS.has(tag)) {
        child.remove();
        continue;
      }

      if (SMIL_ANIMATION_TAGS.has(tag)) {
        const targetAttr = (child.getAttribute('attributeName') || '').trim().toLowerCase();
        const isUnsafeTarget =
          BLOCKED_SMIL_TARGET_ATTRS.has(targetAttr) ||
          targetAttr.startsWith('on') ||
          targetAttr.endsWith(':href');
        const animValues = [
          child.getAttribute('to') || '',
          child.getAttribute('from') || '',
          child.getAttribute('by') || '',
          child.getAttribute('values') || '',
        ];
        if (isUnsafeTarget || animValues.some(hasUnsafeAnimationValue)) {
          child.remove();
          continue;
        }
        hasAnimation = true;
      }

      if (tag === 'style') {
        const sanitizedCss = sanitizeCssText(child.textContent || '');
        if (/@keyframes|animation\s*:|animation-name\s*:/i.test(sanitizedCss)) {
          hasAnimation = true;
        }
        child.textContent = sanitizedCss;
      }

      // Attribute bereinigen
      const attrs = Array.from(child.attributes);
      for (const attr of attrs) {
        const name = attr.name.toLowerCase();
        const value = attr.value.trim();

        // Event-Handler (onload, onclick, onbegin, ...) entfernen
        if (name.startsWith('on')) {
          child.removeAttribute(attr.name);
          continue;
        }

        // href / xlink:href / *:href nur als interne Fragment-Referenz (#id) erlauben
        if (name === 'href' || name === 'xlink:href' || name.endsWith(':href')) {
          if (!/^#[A-Za-z0-9_\-:.]+$/.test(value)) {
            child.removeAttribute(attr.name);
          }
          continue;
        }

        if (name === 'style') {
          const cleanStyle = sanitizeInlineStyle(value);
          if (/animation/i.test(cleanStyle)) {
            hasAnimation = true;
          }
          child.setAttribute(attr.name, cleanStyle);
          continue;
        }

        // Werte mit javascript:, vbscript: oder externen url(...) entfernen
        if (hasUnsafeAnimationValue(value)) {
          child.removeAttribute(attr.name);
        }
      }

      cleanElement(child);
    }
  };

  // Root-Attribute prüfen
  for (const attr of Array.from(root.attributes)) {
    const name = attr.name.toLowerCase();
    const value = attr.value.trim();
    if (
      name.startsWith('on') ||
      name === 'href' ||
      name === 'xlink:href' ||
      name.endsWith(':href') ||
      hasUnsafeAnimationValue(value)
    ) {
      root.removeAttribute(attr.name);
    } else if (name === 'style') {
      root.setAttribute(attr.name, sanitizeInlineStyle(value));
    }
  }

  // Namespace & ViewBox sicherstellen
  if (!root.getAttribute('xmlns')) {
    root.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  }

  let viewBoxAttr = root.getAttribute('viewBox');
  if (!viewBoxAttr) {
    const w = parseFloat(root.getAttribute('width') || '');
    const h = parseFloat(root.getAttribute('height') || '');
    if (!isNaN(w) && !isNaN(h) && w > 0 && h > 0) {
      viewBoxAttr = `0 0 ${w} ${h}`;
      root.setAttribute('viewBox', viewBoxAttr);
    }
  }

  // Numerische width/height aus viewBox ableiten, damit <img> bei width:100% immer exakt skaliert
  if (viewBoxAttr) {
    const vbParts = viewBoxAttr
      .trim()
      .split(/[\s,]+/)
      .map((n) => parseFloat(n));
    if (vbParts.length === 4 && !isNaN(vbParts[2]) && !isNaN(vbParts[3]) && vbParts[2] > 0 && vbParts[3] > 0) {
      const rawW = (root.getAttribute('width') || '').trim();
      const rawH = (root.getAttribute('height') || '').trim();
      if (!rawW || rawW.endsWith('%') || isNaN(parseFloat(rawW))) {
        root.setAttribute('width', String(vbParts[2]));
      }
      if (!rawH || rawH.endsWith('%') || isNaN(parseFloat(rawH))) {
        root.setAttribute('height', String(vbParts[3]));
      }
    }
  }

  if (!root.getAttribute('preserveAspectRatio')) {
    root.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  }

  cleanElement(root);

  const serializer = new XMLSerializer();
  const serialized = serializer.serializeToString(root);

  return {
    svg: serialized,
    isValid: true,
    hasAnimation,
  };
}

/**
 * Erzeugt eine sichere data:image/svg+xml URI für <img>-Vorschauen.
 * Browser führen in <img>-SVGs sämtliche CSS- und SMIL-Animationen aus,
 * blockieren dabei aber systemseitig jegliche Skriptausführung.
 */
export function svgToSafeDataUri(rawSvg: string): string | null {
  const result = sanitizeSvgMarkup(rawSvg);
  if (!result.isValid || !result.svg) return null;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(result.svg)}`;
}

/**
 * Prüft, ob eine URL sicher ist (blockiert javascript:, vbscript:, data:text/html etc.).
 */
export function sanitizeSafeUrl(
  rawUrl: string | undefined,
  options?: { allowRasterDataUri?: boolean; allowTemplateTag?: boolean }
): string {
  const val = (rawUrl || '').trim();
  if (!val) return '';

  if (options?.allowTemplateTag) {
    if (/^(%[A-Z0-9_ÄÖÜa-zäöü\-]+%|\[data\.[a-z0-9_.]+\])$/.test(val)) {
      return val;
    }
  }

  if (val === '#' || val.startsWith('https://') || val.startsWith('http://') || val.startsWith('mailto:')) {
    return val;
  }

  if (options?.allowRasterDataUri) {
    if (/^data:image\/(png|jpeg|jpg|gif|webp);base64,[A-Za-z0-9+/=]+$/i.test(val)) {
      return val;
    }
  }

  return '';
}

/**
 * Validiert Hintergrundfarben (nur 'transparent' oder gültige Hex-Farbcodes).
 */
export function sanitizeBackgroundColor(color?: string): string {
  const val = (color || '').trim();
  if (!val || val === 'transparent') return 'transparent';
  if (/^#[0-9a-fA-F]{3,8}$/.test(val)) return val;
  return 'transparent';
}

/**
 * Bereitet ein bereinigtes SVG für die responsive Einbettung im E-Mail-HTML vor.
 */
export function prepareEmailInlineSvg(rawSvg: string, maxWidth: number): string | null {
  const result = sanitizeSvgMarkup(rawSvg);
  if (!result.isValid || !result.svg || typeof DOMParser === 'undefined') return null;

  const clampedWidth = Math.max(48, Math.min(536, Math.round(maxWidth || 536)));
  const parser = new DOMParser();
  const doc = parser.parseFromString(result.svg, 'image/svg+xml');
  const root = doc.documentElement;
  if (!root || root.localName.toLowerCase() !== 'svg') return null;

  root.setAttribute('width', String(clampedWidth));
  root.removeAttribute('height');
  const existingStyle = root.getAttribute('style') || '';
  const mergedStyle = `${existingStyle ? existingStyle.replace(/;?\s*$/, ';') : ''}display:block;width:100%;max-width:${clampedWidth}px;height:auto;`;
  root.setAttribute('style', mergedStyle);

  return new XMLSerializer().serializeToString(root);
}

