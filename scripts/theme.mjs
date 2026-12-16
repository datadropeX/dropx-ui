// DropX UI theme: one source for the site's CSS and the registry's theme item.
// Colours follow shadcn/ui token names, so DropX components also work in any shadcn project.
// The --dx-* tokens add the depth system: layered shadows with a light top lip.

export const light = {
  radius: '0.875rem',
  background: '#ffffff',
  foreground: '#0d0e11',
  card: '#ffffff',
  'card-foreground': '#0d0e11',
  popover: '#ffffff',
  'popover-foreground': '#0d0e11',
  primary: '#16171c',
  'primary-foreground': '#fafafa',
  secondary: '#eeeef2',
  'secondary-foreground': '#16171c',
  muted: '#f6f7f9',
  'muted-foreground': '#6b6c74',
  accent: '#eef0ff',
  'accent-foreground': '#3a46d9',
  destructive: '#e5484d',
  'destructive-foreground': '#ffffff',
  success: '#16a36a',
  warning: '#e08a00',
  info: '#0a7cc9',
  border: '#e9eaee',
  input: '#dedee5',
  ring: '#5b6cff',
  brand: '#5b6cff',
  'brand-2': '#8b5cf6',
  'brand-foreground': '#ffffff',
  'dx-lip': 'rgb(255 255 255 / 0.9)',
  'dx-glass': 'rgb(255 255 255 / 0.6)',
  'dx-glass-border': 'rgb(255 255 255 / 0.75)',
  'dx-shadow-1':
    'inset 0 1px 0 var(--dx-lip), 0 0 0 1px rgb(13 14 17 / 0.06), 0 1px 2px rgb(13 14 17 / 0.06), 0 3px 8px -4px rgb(13 14 17 / 0.08)',
  'dx-shadow-2':
    'inset 0 1px 0 var(--dx-lip), 0 0 0 1px rgb(13 14 17 / 0.05), 0 1px 2px rgb(13 14 17 / 0.05), 0 8px 20px -8px rgb(13 14 17 / 0.12), 0 24px 48px -24px rgb(13 14 17 / 0.14)',
  'dx-shadow-3':
    'inset 0 1px 0 var(--dx-lip), 0 0 0 1px rgb(13 14 17 / 0.05), 0 2px 4px rgb(13 14 17 / 0.05), 0 16px 32px -12px rgb(13 14 17 / 0.16), 0 48px 80px -32px rgb(13 14 17 / 0.22)',
  // Two frames around a plate, like the edge of a well made device.
  'dx-shadow-bezel':
    'inset 0 1px 0 var(--dx-lip), 0 0 0 1px rgb(13 14 17 / 0.09), 0 0 0 6px color-mix(in oklab, var(--card) 96%, var(--foreground)), 0 0 0 7px rgb(13 14 17 / 0.1), 0 24px 48px -12px rgb(13 14 17 / 0.2)',
  'dx-shadow-inset': 'inset 0 1px 2px rgb(13 14 17 / 0.07), inset 0 0 0 1px rgb(13 14 17 / 0.07)',
  'dx-shadow-key':
    'inset 0 1px 0 rgb(255 255 255 / 0.16), inset 0 -2px 0 rgb(0 0 0 / 0.4), 0 1px 2px rgb(13 14 17 / 0.2), 0 6px 14px -6px rgb(13 14 17 / 0.45)',
  'dx-shadow-key-pressed':
    'inset 0 1px 0 rgb(255 255 255 / 0.1), inset 0 0 0 rgb(0 0 0 / 0.4), 0 1px 1px rgb(13 14 17 / 0.2), 0 2px 6px -4px rgb(13 14 17 / 0.4)',
  'dx-shadow-brand':
    'inset 0 1px 0 rgb(255 255 255 / 0.35), inset 0 -2px 0 rgb(0 0 0 / 0.16), 0 1px 2px color-mix(in oklab, var(--brand) 45%, transparent), 0 8px 20px -8px color-mix(in oklab, var(--brand) 75%, transparent)',
};

export const dark = {
  background: '#0b0c0f',
  foreground: '#f4f4f6',
  card: '#141519',
  'card-foreground': '#f4f4f6',
  popover: '#17181d',
  'popover-foreground': '#f4f4f6',
  primary: '#f4f4f6',
  'primary-foreground': '#0d0e11',
  secondary: '#1f2026',
  'secondary-foreground': '#f4f4f6',
  muted: '#1a1b20',
  'muted-foreground': '#8f909a',
  accent: '#1d2040',
  'accent-foreground': '#a9b2ff',
  destructive: '#f16a6e',
  'destructive-foreground': '#0d0e11',
  success: '#36c98b',
  warning: '#f5a524',
  info: '#4db2ff',
  border: '#24252c',
  input: '#33343d',
  ring: '#8b97ff',
  brand: '#7280ff',
  'brand-2': '#a07bff',
  'brand-foreground': '#ffffff',
  'dx-lip': 'rgb(255 255 255 / 0.07)',
  'dx-glass': 'rgb(24 25 31 / 0.55)',
  'dx-glass-border': 'rgb(255 255 255 / 0.09)',
  'dx-shadow-1':
    'inset 0 1px 0 var(--dx-lip), 0 0 0 1px rgb(255 255 255 / 0.1), 0 1px 2px rgb(0 0 0 / 0.4), 0 3px 8px -4px rgb(0 0 0 / 0.5)',
  'dx-shadow-2':
    'inset 0 1px 0 var(--dx-lip), 0 0 0 1px rgb(255 255 255 / 0.09), 0 1px 2px rgb(0 0 0 / 0.4), 0 8px 20px -8px rgb(0 0 0 / 0.6), 0 24px 48px -24px rgb(0 0 0 / 0.7)',
  'dx-shadow-3':
    'inset 0 1px 0 var(--dx-lip), 0 0 0 1px rgb(255 255 255 / 0.07), 0 2px 4px rgb(0 0 0 / 0.4), 0 16px 32px -12px rgb(0 0 0 / 0.65), 0 48px 80px -32px rgb(0 0 0 / 0.8)',
  'dx-shadow-bezel':
    'inset 0 1px 0 var(--dx-lip), 0 0 0 1px rgb(255 255 255 / 0.12), 0 0 0 6px color-mix(in oklab, var(--card) 96%, var(--foreground)), 0 0 0 7px rgb(255 255 255 / 0.12), 0 24px 48px -16px rgb(0 0 0 / 0.8)',
  'dx-shadow-inset': 'inset 0 1px 2px rgb(0 0 0 / 0.45), inset 0 0 0 1px rgb(255 255 255 / 0.1)',
  'dx-shadow-key':
    'inset 0 1px 0 rgb(255 255 255 / 0.9), inset 0 -2px 0 rgb(13 14 17 / 0.18), 0 1px 2px rgb(0 0 0 / 0.4), 0 6px 14px -6px rgb(0 0 0 / 0.7)',
  'dx-shadow-key-pressed':
    'inset 0 1px 0 rgb(255 255 255 / 0.6), inset 0 0 0 rgb(13 14 17 / 0.18), 0 1px 1px rgb(0 0 0 / 0.4), 0 2px 6px -4px rgb(0 0 0 / 0.6)',
  'dx-shadow-brand':
    'inset 0 1px 0 rgb(255 255 255 / 0.3), inset 0 -2px 0 rgb(0 0 0 / 0.22), 0 1px 2px rgb(0 0 0 / 0.5), 0 8px 24px -8px color-mix(in oklab, var(--brand) 70%, transparent)',
};

const colorNames = Object.keys(light).filter((k) => k !== 'radius' && !k.startsWith('dx-'));

// Maps tokens to Tailwind (v4 @theme inline).
export const theme = {
  ...Object.fromEntries(colorNames.map((k) => [`color-${k}`, `var(--${k})`])),
  'radius-sm': 'calc(var(--radius) - 6px)',
  'radius-md': 'calc(var(--radius) - 3px)',
  'radius-lg': 'var(--radius)',
  'radius-xl': 'calc(var(--radius) + 4px)',
  'radius-2xl': 'calc(var(--radius) + 10px)',
  'shadow-dx-1': 'var(--dx-shadow-1)',
  'shadow-dx-2': 'var(--dx-shadow-2)',
  'shadow-dx-3': 'var(--dx-shadow-3)',
  'shadow-dx-bezel': 'var(--dx-shadow-bezel)',
  'shadow-dx-inset': 'var(--dx-shadow-inset)',
  'shadow-dx-key': 'var(--dx-shadow-key)',
  'shadow-dx-key-pressed': 'var(--dx-shadow-key-pressed)',
  'shadow-dx-brand': 'var(--dx-shadow-brand)',
  'ease-dx-spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  'ease-dx-out': 'cubic-bezier(0.2, 0.9, 0.3, 1)',
  'animate-dx-pop-in': 'dx-pop-in 0.32s cubic-bezier(0.2, 0.9, 0.3, 1.15)',
  'animate-dx-pop-out': 'dx-pop-out 0.16s ease-in forwards',
  'animate-dx-fade-in': 'dx-fade-in 0.24s ease-out',
  'animate-dx-fade-out': 'dx-fade-out 0.16s ease-in forwards',
  'animate-dx-float-in': 'dx-float-in 0.2s cubic-bezier(0.2, 0.9, 0.3, 1.2)',
  'animate-dx-shimmer': 'dx-shimmer 2.4s linear infinite',
  'animate-dx-accordion-down': 'dx-accordion-down 0.26s cubic-bezier(0.2, 0.9, 0.3, 1)',
  'animate-dx-accordion-up': 'dx-accordion-up 0.2s cubic-bezier(0.4, 0, 0.6, 1)',
  'animate-dx-slide-in-right': 'dx-slide-in-right 0.34s cubic-bezier(0.2, 0.9, 0.3, 1)',
  'animate-dx-slide-out-right': 'dx-slide-out-right 0.2s ease-in forwards',
  'animate-dx-slide-in-left': 'dx-slide-in-left 0.34s cubic-bezier(0.2, 0.9, 0.3, 1)',
  'animate-dx-slide-out-left': 'dx-slide-out-left 0.2s ease-in forwards',
  'animate-dx-slide-in-bottom': 'dx-slide-in-bottom 0.34s cubic-bezier(0.2, 0.9, 0.3, 1)',
  'animate-dx-slide-out-bottom': 'dx-slide-out-bottom 0.2s ease-in forwards',
  'animate-dx-progress': 'dx-progress 1.4s cubic-bezier(0.4, 0, 0.2, 1) infinite',
  'animate-dx-marquee': 'dx-marquee var(--dx-marquee-duration, 32s) linear infinite',
  'animate-dx-marquee-y': 'dx-marquee-y var(--dx-marquee-duration, 40s) linear infinite',
  'animate-dx-beam': 'dx-beam 4s linear infinite',
  'animate-dx-stripes': 'dx-stripes 0.9s linear infinite',
  'animate-dx-slide-in-top': 'dx-slide-in-top 0.34s cubic-bezier(0.2, 0.9, 0.3, 1)',
  'animate-dx-slide-out-top': 'dx-slide-out-top 0.2s ease-in forwards',
  'animate-dx-float': 'dx-float 6s ease-in-out infinite',
};

// Keyframes and utilities, in shadcn registry "css" form.
export const css = {
  '@keyframes dx-pop-in': {
    from: { opacity: '0', transform: 'perspective(900px) translateY(10px) rotateX(12deg) scale(0.94)' },
    to: { opacity: '1', transform: 'perspective(900px) translateY(0) rotateX(0) scale(1)' },
  },
  '@keyframes dx-pop-out': {
    from: { opacity: '1', transform: 'scale(1)' },
    to: { opacity: '0', transform: 'translateY(4px) scale(0.97)' },
  },
  '@keyframes dx-fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
  '@keyframes dx-fade-out': { from: { opacity: '1' }, to: { opacity: '0' } },
  '@keyframes dx-float-in': {
    from: { opacity: '0', transform: 'translateY(4px) scale(0.96)' },
    to: { opacity: '1', transform: 'translateY(0) scale(1)' },
  },
  '@keyframes dx-check-draw': { to: { 'stroke-dashoffset': '0' } },
  '@keyframes dx-accordion-down': { from: { height: '0', opacity: '0' }, to: { height: 'var(--radix-accordion-content-height)', opacity: '1' } },
  '@keyframes dx-accordion-up': { from: { height: 'var(--radix-accordion-content-height)', opacity: '1' }, to: { height: '0', opacity: '0' } },
  '@keyframes dx-slide-in-right': { from: { transform: 'translateX(100%)' }, to: { transform: 'translateX(0)' } },
  '@keyframes dx-slide-out-right': { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(100%)' } },
  '@keyframes dx-slide-in-left': { from: { transform: 'translateX(-100%)' }, to: { transform: 'translateX(0)' } },
  '@keyframes dx-slide-out-left': { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-100%)' } },
  '@keyframes dx-slide-in-bottom': { from: { transform: 'translateY(100%)' }, to: { transform: 'translateY(0)' } },
  '@keyframes dx-slide-out-bottom': { from: { transform: 'translateY(0)' }, to: { transform: 'translateY(100%)' } },
  '@keyframes dx-slide-in-top': { from: { transform: 'translateY(-100%)' }, to: { transform: 'translateY(0)' } },
  '@keyframes dx-slide-out-top': { from: { transform: 'translateY(0)' }, to: { transform: 'translateY(-100%)' } },
  '@keyframes dx-stripes': { from: { 'background-position': '0 0' }, to: { 'background-position': '16px 0' } },
  '@keyframes dx-timer': { from: { transform: 'scaleX(1)' }, to: { transform: 'scaleX(0)' } },
  '@keyframes dx-progress': { from: { transform: 'translateX(-100%)' }, to: { transform: 'translateX(250%)' } },
  '@keyframes dx-shimmer': { from: { 'background-position': '200% 0' }, to: { 'background-position': '-200% 0' } },
  '@utility dx-glass': {
    background: 'var(--dx-glass)',
    'border-color': 'var(--dx-glass-border)',
    '-webkit-backdrop-filter': 'blur(18px) saturate(1.6)',
    'backdrop-filter': 'blur(18px) saturate(1.6)',
  },
  '@utility dx-brand-gradient': {
    'background-image': 'linear-gradient(135deg, var(--brand), var(--brand-2))',
  },
  '@keyframes dx-marquee': { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(calc(-50% - var(--dx-marquee-gap, 0px) / 2))' } },
  '@keyframes dx-marquee-y': { from: { transform: 'translateY(0)' }, to: { transform: 'translateY(calc(-50% - var(--dx-marquee-gap, 0px) / 2))' } },
  '@keyframes dx-beam': { to: { '--dx-angle': '360deg' } },
  '@keyframes dx-float': { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
  '@property --dx-angle': { syntax: "'<angle>'", inherits: 'false', 'initial-value': '0deg' },
  '@utility dx-beam-border': {
    'background': 'linear-gradient(var(--card), var(--card)) padding-box, conic-gradient(from var(--dx-angle), var(--input) 55%, var(--brand) 78%, var(--brand-2) 90%, var(--input)) border-box',
    'border': '1.5px solid transparent',
  },
  '@utility dx-sheen': {
    position: 'relative',
    overflow: 'hidden',
    '&::after': {
      content: '""',
      position: 'absolute',
      inset: '0',
      'pointer-events': 'none',
      'background-image': 'linear-gradient(105deg, transparent 35%, rgb(255 255 255 / 0.4) 50%, transparent 65%)',
      transform: 'translateX(-100%)',
    },
    '&:hover::after, &:focus-visible::after': {
      transform: 'translateX(100%)',
      transition: 'transform 0.75s cubic-bezier(0.2, 0.9, 0.3, 1)',
    },
  },
  '@utility dx-fade-x': {
    'mask-image': 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
  },
  '@utility dx-fade-y': {
    'mask-image': 'linear-gradient(180deg, transparent, black 12%, black 88%, transparent)',
  },
  '@utility dx-text-gradient': {
    'background-image': 'linear-gradient(120deg, var(--foreground) 30%, var(--brand) 70%, var(--brand-2))',
    '-webkit-background-clip': 'text',
    'background-clip': 'text',
    'color': 'transparent',
  },
  '@utility dx-surface': {
    'background-image': 'linear-gradient(180deg, color-mix(in oklab, var(--card) 100%, white 0%), color-mix(in oklab, var(--card) 94%, var(--foreground) 6%))',
  },
};

function block(obj, indent = '  ') {
  return Object.entries(obj)
    .map(([k, v]) => (typeof v === 'object' ? `${indent}${k} {\n${block(v, indent + '  ')}\n${indent}}` : `${indent}${k}: ${v};`))
    .join('\n');
}

export function themeCss() {
  const vars = (o) => Object.entries(o).map(([k, v]) => `  --${k}: ${v};`).join('\n');
  const rest = Object.entries(css)
    .map(([k, v]) => `${k} {\n${block(v)}\n}`)
    .join('\n\n');
  return `/* DropX UI theme. Generated by scripts/theme.mjs. MIT, DataDropX. */
@custom-variant dark (&:is(.dark *));

:root {
${vars(light)}
}

.dark {
${vars(dark)}
}

@theme inline {
${vars(theme)}
}

${rest}
`;
}
