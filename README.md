<a href="https://ui.datadropx.net"><img src=".github/dropx-ui-cover.jpg" alt="DropX UI, 50 blocks and 50 components for React and Tailwind"></a>

# DropX UI

50 page blocks and 50 React components you copy into your own project. Free, MIT, built for Tailwind CSS v4 and the shadcn CLI. By [DataDropX](https://datadropx.net).

[See it live](https://ui.datadropx.net) · [Blocks](https://ui.datadropx.net/blocks/) · [Components](https://ui.datadropx.net/components/) · [Docs](https://ui.datadropx.net/docs/) · [DropX Icons](https://icon.datadropx.net)

<table>
  <tr>
    <td width="33%"><a href="https://ui.datadropx.net/blocks/hero-restaurant/"><img src="public/shots/hero-restaurant.webp" alt="Restaurant hero block"></a><br>Restaurant hero</td>
    <td width="33%"><a href="https://ui.datadropx.net/blocks/hero-planet/"><img src="public/shots/hero-planet.webp" alt="Planet hero block"></a><br>Planet hero</td>
    <td width="33%"><a href="https://ui.datadropx.net/blocks/hero-beauty/"><img src="public/shots/hero-beauty.webp" alt="Beauty hero block"></a><br>Beauty hero</td>
  </tr>
  <tr>
    <td width="33%"><a href="https://ui.datadropx.net/blocks/property-map/"><img src="public/shots/property-map.webp" alt="Property map block"></a><br>Property map</td>
    <td width="33%"><a href="https://ui.datadropx.net/blocks/event-seats/"><img src="public/shots/event-seats.webp" alt="Event seats block"></a><br>Event seats</td>
    <td width="33%"><a href="https://ui.datadropx.net/blocks/hotel-rooms/"><img src="public/shots/hotel-rooms.webp" alt="Hotel rooms block"></a><br>Hotel rooms</td>
  </tr>
  <tr>
    <td width="33%"><a href="https://ui.datadropx.net/blocks/product-detail/"><img src="public/shots/product-detail.webp" alt="Product page block"></a><br>Product page</td>
    <td width="33%"><a href="https://ui.datadropx.net/blocks/dashboard-shell/"><img src="public/shots/dashboard-shell.webp" alt="Dashboard block"></a><br>Dashboard</td>
    <td width="33%"><a href="https://ui.datadropx.net/blocks/pos-counter/"><img src="public/shots/pos-counter.webp" alt="Shop counter block"></a><br>Shop counter</td>
  </tr>
</table>

## Add it to your project

Works with any React app that uses Tailwind CSS v4, such as Next.js or Vite.

```bash
npx shadcn@latest init                                                       # once, if you haven't
npx shadcn@latest registry add "@dropx=https://ui.datadropx.net/r/{name}.json"
npx shadcn@latest add "@dropx/theme" "@dropx/button" --overwrite              # colours, depth, DropX Icons
npx shadcn@latest add "@dropx/pricing-toggle"                                # any component or block
```

The full guide is at [ui.datadropx.net/docs/installation](https://ui.datadropx.net/docs/installation/). npm packages, DropX Icons included, are read from each file's imports when the registry is built, so there is nothing to list by hand.

## Run this site on your computer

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

## Use it with AI

- Every component page has a **Copy for AI** button: rules, props and examples in one prompt. Each example has one too.
- `/llms.txt`, `/llms-full.txt` and `/md/<name>.md` (components and blocks) give AI tools the same text.
- `npx shadcn@latest mcp init --client claude` (or cursor, vscode, codex, opencode) lets the tool search and install from `@dropx`.

The guide is at `/docs/ai/`. The text comes from `lib/markdown.ts`, `lib/api.ts` and the examples, so it stays in step with them.

## Visitor counts and cookies

Google Analytics loads only on `ui.datadropx.net`, and only when the visitor says yes in the cookie notice. Previews and copies of this repo are not counted.

Running your own copy? Set `NEXT_PUBLIC_GA_ID` to your own ID, then build again, because the ID is written into the pages at build time.

Counted: page views, `copy` (kind: install, ai or code, and the item) and `search_open`. To see `kind` and `item` in reports, add them as custom dimensions in Google Analytics. Installs from a terminal never open a page, so they are not counted here. Count those from the host's request logs for `/r/*.json`.

The code is in `lib/analytics.ts` and `components/site/CookieNotice.tsx`.

## What is inside (v0.2)

50 components: Button, Motion Button, Action Button, Hold Button, Slide Button, Motion Field, Password Field, Code Input, Rolling Number, Input, Switch, Checkbox, Label, Textarea, Select, Radio Group, Slider, Number Input, Date Picker, File Upload, Badge, Avatar, Kbd, Table, Progress, Skeleton, Alert, Toast, Card, Separator, Accordion, Tilt Card, Lens, Globe, Animated Beam, Dock, Text Reveal, Enter, Mesh Gradient, Shader Canvas, Spotlight, Glass Nav, Tabs, Breadcrumb, Pagination, Dialog, Tooltip, Dropdown Menu, Popover, Sheet.

50 blocks:
- Photo and motion: Beauty hero, Star trails hero, Serum hero, Hot spring hero, Dental hero, Planet hero, Harbor hero, Fabric hero, Shop day bento, Membership plans, Hillside footer, Restaurant hero, Table booking, Estate hero, Hotel rooms, Gym classes, Course page, Event seats
- Website: Navbar, Product hero, Signup hero, Customer logos, Feature grid, Feature tabs, How it works, Numbers, Pricing, Plan comparison, Customer stories, FAQ, Contact form, Call to action, Footer, Property map, Article
- Shop: Product grid, Product page, Checkout, Order tracking, Food menu
- Daily work: Dashboard, Order list, Booking, Quick search, Shop counter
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

## Licence

The code is [MIT](LICENSE), so you can use it in personal and paid work. The sample photos are there to show the blocks, so use your own in a real site. The DropX name and logo belong to DataDropX.
