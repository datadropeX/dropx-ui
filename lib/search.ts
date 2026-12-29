import fs from 'node:fs';
import path from 'node:path';
import { slugOf } from '@/lib/catalog';
import { getExamples } from '@/lib/examples';
import { docs } from '@/lib/navigation';
import { getBlocks, getItems } from '@/lib/site';

export type SearchGroup = 'Docs' | 'Components' | 'Blocks' | 'Examples';
/** Short keys keep the file small. more holds extra words people may type. */
export type SearchEntry = { title: string; note: string; href: string; group: SearchGroup; more?: string };

/** Other names people know these by. */
const alsoCalled: Record<string, string> = {
  dialog: 'modal popup lightbox', sheet: 'drawer sidebar panel', select: 'dropdown picker', 'dropdown-menu': 'context menu actions', toast: 'notification snackbar message', accordion: 'collapse expand faq',
  'action-button': 'loading submit async', 'code-input': 'otp pin verification', switch: 'toggle', badge: 'tag chip label status', skeleton: 'loading placeholder', progress: 'loading bar', separator: 'divider line',
  kbd: 'shortcut key', avatar: 'profile picture user', table: 'data grid list', 'number-input': 'quantity stepper counter', textarea: 'text box message', input: 'text field form', 'radio-group': 'options chips', slider: 'range price filter',
  tooltip: 'hint', popover: 'floating', lens: 'zoom magnifier', globe: 'map world 3d', 'tilt-card': '3d hover', dock: 'macos navigation', 'text-reveal': 'animated heading', enter: 'scroll reveal stagger fade in animate', 'mesh-gradient': 'background aurora blob colour', 'rolling-number': 'counter animate price',
  'command-palette': 'search modal ctrl k', 'product-detail': 'ecommerce shop', 'product-grid': 'ecommerce shop catalog', 'checkout-summary': 'cart payment ecommerce', 'orders-table': 'data table admin', 'booking-slots': 'calendar appointment date time',
  'dashboard-shell': 'admin analytics sidebar chart', 'sign-in-split': 'login auth', 'hero-product': 'landing header', 'hero-signup': 'landing header email', 'navbar-menu': 'header navigation mega menu', 'team-members': 'users roles invite',
  'settings-profile': 'account form', invoice: 'bill print pdf', 'billing-plan': 'subscription usage', 'testimonials-grid': 'reviews quotes', 'pricing-toggle': 'plans monthly yearly',
  'shader-canvas': 'webgl glsl water steam', 'glass-nav': 'floating header navbar mobile menu',
  'hero-beauty': 'salon clinic spa cosmetics', 'hero-observatory': 'galaxy space night sky camera', 'hero-serum': 'skin care cosmetics product water', 'hero-spa': 'wellness hotel massage booking', 'hero-dental': 'dentist clinic doctor teeth medical', 'hero-planet': 'galaxy space saturn stars 3d', 'hero-harbor': 'travel ferry boat trip booking', 'hero-fabric': 'fashion clothing shop mega menu', 'shop-bento': 'features grid delivery stock chart', 'pricing-membership': 'pricing subscription spa gym plans', 'footer-hills': 'footer newsletter landscape',
};

function docEntries(): SearchEntry[] {
  return docs.flatMap(({ href, label }) => {
    const source = fs.readFileSync(path.join(process.cwd(), 'app/(site)', href, 'page.tsx'), 'utf8');
    const note = source.match(/description: '([^']+)'/)?.[1] ?? '';
    const sections = [...source.matchAll(/<Section title="([^"]+)"/g)].map(([, title]) => ({ title, note: `In ${label}`, href: `${href}#${slugOf(title)}`, group: 'Docs' as const }));
    return [{ title: label, note, href, group: 'Docs' as const }, ...sections];
  });
}

/** Everything the search box can find. Read from the same files as the pages. */
export function searchIndex(): SearchEntry[] {
  return [
    ...docEntries(),
    ...getItems().map((item) => ({ title: item.title, note: item.description, href: `/components/${item.name}/`, group: 'Components' as const, more: `${item.category} ${alsoCalled[item.name] ?? ''}` })),
    ...getBlocks().map((item) => ({ title: item.title, note: item.description, href: `/blocks/${item.name}/`, group: 'Blocks' as const, more: `${item.category} ${alsoCalled[item.name] ?? ''}` })),
    ...getItems().flatMap((item) => getExamples(item.name).map(({ title }) => ({ title, note: `${item.title} example`, href: `/components/${item.name}/#${slugOf(title)}`, group: 'Examples' as const }))),
  ];
}
