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
  'hero-beauty': 860, 'hero-observatory': 880, 'hero-serum': 860, 'hero-spa': 880, 'hero-dental': 850, 'hero-planet': 860, 'hero-harbor': 990, 'hero-fabric': 895, 'shop-bento': 1016, 'pricing-membership': 800, 'footer-hills': 860,
};

export const slugOf = (category: string) => category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
