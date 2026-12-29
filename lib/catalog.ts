/** Layout data for the Components and Blocks pages. New items work without an entry here; they get the defaults. */

/** One line under each category heading. */
export const categoryNotes: Record<string, string> = {
  Actions: 'The part people press.',
  Motion: 'Press them, hold them, get them wrong. Every state has a move of its own.',
  Forms: 'Everything a customer types, picks or drags.',
  Display: 'Small pieces that show people, status and data.',
  Feedback: 'Tell people what is happening, and what just happened.',
  Layout: 'Surfaces that group things and keep them apart.',
  Effects: 'The parts people remember. They hold still for reduced motion.',
  Navigation: 'Help people find their place and move on.',
  Overlays: 'Opens above the page. Press each one to see it.',
  'Photo and motion': 'Real photos, moving water and live skies, wired to a real booking or a real product.',
  Website: 'Win the customer, from the first headline to the footer.',
  Shop: 'Browse, choose, pay, and wait for the parcel.',
  'Daily work': 'The screens you keep open all day.',
  Money: 'Send the bill, and see what you pay.',
  Account: 'Get in, set it up, and share it with the team.',
};

/** Columns a component tile takes out of 6. Default 2. */
export const tileSpan: Record<string, 2 | 3 | 4 | 6> = {
  button: 6,
  'motion-button': 3, 'action-button': 3, 'hold-button': 3, 'slide-button': 3, 'motion-field': 3, 'password-field': 3, 'code-input': 3, 'rolling-number': 3,
  badge: 3, avatar: 3, kbd: 2, table: 4,
  progress: 3, skeleton: 3, alert: 3, toast: 3,
  'tilt-card': 3, lens: 3, globe: 3, 'animated-beam': 3, dock: 3, 'text-reveal': 3, enter: 3, 'mesh-gradient': 6, 'shader-canvas': 6, spotlight: 6,
  'date-picker': 3, 'file-upload': 3,
  'glass-nav': 6, tabs: 3, breadcrumb: 3, pagination: 6,
  popover: 3, sheet: 3,
};

/** Height of each block at 1280px wide, so its preview has the right shape before it loads. */
export const blockHeight: Record<string, number> = {
  'navbar-menu': 565, 'hero-product': 970, 'hero-signup': 695, 'logo-cloud': 411, 'feature-bento': 1153, 'feature-tabs': 816,
  'how-it-works': 798, 'stats-row': 405, 'pricing-toggle': 913, 'pricing-compare': 1147, 'testimonials-grid': 798, 'faq-split': 609,
  'contact-form': 658, 'cta-panel': 465, 'footer-newsletter': 391, 'product-grid': 1143, 'product-detail': 988, 'checkout-summary': 951,
  'order-tracking': 668, 'dashboard-shell': 1042, 'orders-table': 854, 'booking-slots': 600, 'command-palette': 642, invoice: 1051,
  'billing-plan': 761, 'sign-in-split': 760, 'team-members': 630, 'settings-profile': 1105,
  'hero-restaurant': 860, 'table-booking': 779, 'food-menu': 1175, 'hero-estate': 900, 'property-map': 820, 'hotel-rooms': 1089, 'gym-classes': 860, 'course-page': 1534, 'event-seats': 1163, 'pos-counter': 820, 'blog-article': 2309,
  'hero-beauty': 860, 'hero-observatory': 880, 'hero-serum': 860, 'hero-spa': 880, 'hero-dental': 850, 'hero-planet': 860, 'hero-harbor': 990, 'hero-fabric': 895, 'shop-bento': 1016, 'pricing-membership': 800, 'footer-hills': 860,
};

export const slugOf = (category: string) => category.toLowerCase().replace(/[^a-z0-9]+/g, '-');

/** Other names people know these by. */
export const alsoCalled: Record<string, string> = {
  dialog: 'modal popup lightbox', sheet: 'drawer sidebar panel', select: 'dropdown picker', 'dropdown-menu': 'context menu actions', toast: 'notification snackbar message', accordion: 'collapse expand faq',
  'action-button': 'loading submit async', 'code-input': 'otp pin verification', switch: 'toggle', badge: 'tag chip label status', skeleton: 'loading placeholder', progress: 'loading bar', separator: 'divider line',
  kbd: 'shortcut key', avatar: 'profile picture user', table: 'data grid list', 'number-input': 'quantity stepper counter', textarea: 'text box message', input: 'text field form', 'radio-group': 'options chips', slider: 'range price filter',
  tooltip: 'hint', popover: 'floating', lens: 'zoom magnifier', globe: 'map world 3d', 'tilt-card': '3d hover', dock: 'macos navigation', 'text-reveal': 'animated heading', enter: 'scroll reveal stagger fade in animate', 'mesh-gradient': 'background aurora blob colour', 'rolling-number': 'counter animate price',
  'command-palette': 'search modal ctrl k', 'product-detail': 'ecommerce shop', 'product-grid': 'ecommerce shop catalog', 'checkout-summary': 'cart payment ecommerce', 'orders-table': 'data table admin', 'booking-slots': 'calendar appointment date time',
  'dashboard-shell': 'admin analytics sidebar chart', 'sign-in-split': 'login auth', 'hero-product': 'landing header', 'hero-signup': 'landing header email', 'navbar-menu': 'header navigation mega menu', 'team-members': 'users roles invite',
  'settings-profile': 'account form', invoice: 'bill print pdf', 'billing-plan': 'subscription usage', 'testimonials-grid': 'reviews quotes', 'pricing-toggle': 'plans monthly yearly',
  'date-picker': 'calendar range day month booking', 'file-upload': 'dropzone drag drop attach image',
  'hero-restaurant': 'food cafe dinner plate', 'table-booking': 'restaurant reservation seat', 'food-menu': 'restaurant cafe order diet', 'hero-estate': 'real estate property house agent day night', 'property-map': 'real estate listing search homes', 'hotel-rooms': 'hotel travel stay booking dates', 'gym-classes': 'fitness sport schedule timetable routine', 'course-page': 'education lesson video learning', 'event-seats': 'concert ticket theatre show seat map', 'pos-counter': 'pos point of sale till cash register', 'blog-article': 'blog post reading journal magazine',
  'shader-canvas': 'webgl glsl water steam', 'glass-nav': 'floating header navbar mobile menu',
  'hero-beauty': 'salon clinic spa cosmetics', 'hero-observatory': 'galaxy space night sky camera', 'hero-serum': 'skin care cosmetics product water', 'hero-spa': 'wellness hotel massage booking', 'hero-dental': 'dentist clinic doctor teeth medical', 'hero-planet': 'galaxy space saturn stars 3d', 'hero-harbor': 'travel ferry boat trip booking', 'hero-fabric': 'fashion clothing shop mega menu', 'shop-bento': 'features grid delivery stock chart', 'pricing-membership': 'pricing subscription spa gym plans', 'footer-hills': 'footer newsletter landscape',
};

/** The block that opens its shelf on the Blocks page, across the whole row. */
export const leadBlock: Record<string, string> = {
  'Photo and motion': 'hero-restaurant', Website: 'hero-product', Shop: 'product-detail', 'Daily work': 'dashboard-shell', Money: 'billing-plan', Account: 'settings-profile',
};

/** Blocks that make a page together. The home page and "Goes well with it" read this. */
export const recipes: { name: string; blocks: string[] }[] = [
  { name: 'Restaurant', blocks: ['hero-restaurant', 'food-menu', 'table-booking', 'testimonials-grid', 'footer-hills'] },
  { name: 'Homes for sale', blocks: ['hero-estate', 'property-map', 'booking-slots', 'contact-form', 'footer-newsletter'] },
  { name: 'Hotel', blocks: ['hero-spa', 'hotel-rooms', 'table-booking', 'faq-split', 'footer-hills'] },
  { name: 'Online shop', blocks: ['hero-fabric', 'product-grid', 'product-detail', 'checkout-summary', 'footer-newsletter'] },
  { name: 'Clinic', blocks: ['hero-dental', 'booking-slots', 'pricing-membership', 'contact-form', 'footer-newsletter'] },
  { name: 'Course', blocks: ['course-page', 'testimonials-grid', 'pricing-toggle', 'blog-article', 'footer-newsletter'] },
  { name: 'Software', blocks: ['hero-product', 'feature-bento', 'pricing-toggle', 'faq-split', 'footer-newsletter'] },
];
