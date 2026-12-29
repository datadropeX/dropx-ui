# DropX UI

Free MIT React components and page blocks with soft 3D depth, glass and smooth motion. By [DataDropX](https://datadropx.net).
Matching icons: [DropX Icons](https://icon.datadropx.net).

## Run it on your computer

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # open http://localhost:3000
```

To check the production build:

```bash
npm run build      # makes public/r/*.json and the static site in out/
npm start          # serves out/ on http://localhost:3000
```

Pages to look at:

- `/` home, with every component live
- `/blocks/` all blocks, with Desktop, Tablet and Phone preview
- `/components/<name>/` one component, for example `/components/button/`
- `/blocks/<name>/` one block, for example `/blocks/pricing-toggle/`

## Install into another project

Works with any React app that uses Tailwind CSS v4 (Next.js, Vite and more). Once the site is hosted at ui.datadropx.net:

```bash
npx shadcn@latest init                                                       # once, if you haven't
npx shadcn@latest registry add "@dropx=https://ui.datadropx.net/r/{name}.json"
npx shadcn@latest add "@dropx/theme" "@dropx/button" --overwrite              # colours, depth, DropX Icons
npx shadcn@latest add "@dropx/pricing-toggle"                                # any component or block
```

The full guide is at `/docs/installation/`. npm packages, DropX Icons included, are read from each file's imports when the registry is built, so there is nothing to list by hand.

## Use it with AI

- Every component page has a **Copy for AI** button: rules, props and examples in one prompt. Each example has one too.
- `/llms.txt`, `/llms-full.txt` and `/md/<name>.md` (components and blocks) give AI tools the same text.
- `npx shadcn@latest mcp init --client claude` (or cursor, vscode, codex, opencode) lets the tool search and install from `@dropx`.

The guide is at `/docs/ai/`. The text comes from `lib/markdown.ts`, `lib/api.ts` and the examples, so it stays in step with them.

## Visitor counts and cookies

Google Analytics loads only when an ID is set and the visitor says yes in the cookie notice.

1. Make a Google Analytics 4 property and copy its ID, like `G-XXXXXXXXXX`.
2. Put it in `NEXT_PUBLIC_GA_ID`: in `.env.local` on your computer, or under Environment Variables on Vercel. Then build or deploy again, because the ID is written into the pages at build time.

Counted: page views, `copy` (kind: install, ai or code, and the item) and `search_open`. To see `kind` and `item` in reports, add them as custom dimensions in Google Analytics. Installs from a terminal never open a page, so they are not counted here. Count those from the host's request logs for `/r/*.json`.

Without an ID, the live site shows no notice and sets no cookies. The code is in `lib/analytics.ts` and `components/site/CookieNotice.tsx`.

## What is inside (v0.2)

48 components: Button, Motion Button, Action Button, Hold Button, Slide Button, Motion Field, Password Field, Code Input, Rolling Number, Input, Switch, Checkbox, Label, Textarea, Select, Radio Group, Slider, Number Input, Badge, Avatar, Kbd, Table, Progress, Skeleton, Alert, Toast, Card, Separator, Accordion, Tilt Card, Lens, Globe, Animated Beam, Dock, Text Reveal, Enter, Mesh Gradient, Shader Canvas, Spotlight, Glass Nav, Tabs, Breadcrumb, Pagination, Dialog, Tooltip, Dropdown Menu, Popover, Sheet.

39 blocks:
- Photo and motion: Beauty hero, Star trails hero, Serum hero, Hot spring hero, Dental hero, Planet hero, Harbor hero, Fabric hero, Shop day bento, Membership plans, Hillside footer
- Website: Navbar, Product hero, Signup hero, Customer logos, Feature grid, Feature tabs, How it works, Numbers, Pricing, Plan comparison, Customer stories, FAQ, Contact form, Call to action, Footer
- Shop: Product grid, Product page, Checkout, Order tracking
- Daily work: Dashboard, Order list, Booking, Quick search
- Money: Invoice, Plan and bills
- Account: Sign in, Team, Settings

The Photo and motion blocks use sample photos and fonts from `public/media/`. An installed block loads them from the live site, so change the addresses to your own before you launch. The fonts are under the SIL Open Font License.

Every block takes its icons from `dropx-icons/react`. `npm run build` stops when a block uses another icon package, a raw `<svg>` (charts need `data-chart`) or an emoji.

## Where things live

- Components: `registry/dropx/ui/*.tsx`. Blocks: `registry/dropx/blocks/*.tsx`. List: `registry.json`.
- Theme source: `scripts/theme.mjs` (writes `registry/dropx/theme.css` and `public/r/theme.json`).
- Site: `app/(site)/`, `components/site/`. Block previews: `app/preview/`.
- Tile sizes, block preview heights and category notes for the Components and Blocks pages: `lib/catalog.ts`.
- Examples on each component page: `components/examples/<name>.tsx`. The page shows the code of the file that runs. Props and keyboard tables: `lib/api.ts`.
- Title, description, canonical address and share picture of a page: `pageMeta` in `lib/seo.ts`. The pictures are drawn at build time by `app/og/[file]/route.tsx` from the texts in `lib/share.ts`.
- `/sitemap.xml` and `/robots.txt`: `app/sitemap.ts`, `app/robots.ts`. New components and blocks join by themselves.
- Search: `lib/search.ts` builds `/search.json` from the pages. Page loader: `lib/loader.ts`.
- Demos: `components/site/demos.tsx`, `demos2.tsx`, `blocks.tsx`.

Shop names, people and numbers in the demos are made up.

MIT licence.
