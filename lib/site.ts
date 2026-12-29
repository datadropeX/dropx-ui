import fs from 'node:fs';
import path from 'node:path';
import { alsoCalled } from './catalog';
import shots from './shots.json';

export const SITE_URL = 'https://ui.datadropx.net';
export const ICONS_URL = 'https://icon.datadropx.net';
export const GITHUB_URL = 'https://github.com/datadropeX/dropx-ui';

export type Item = { name: string; type: string; title: string; description: string; category: string; dependencies: string[]; files: { path: string }[] };

function allItems(): Item[] {
  return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'registry.json'), 'utf8')).items;
}

/** Components only. */
export function getItems(): Item[] {
  return allItems().filter((i) => i.type === 'registry:ui');
}

/** Page sections and screens. */
export function getBlocks(): Item[] {
  return allItems().filter((i) => i.type === 'registry:block');
}

export function getBlock(name: string) {
  return getBlocks().find((i) => i.name === name);
}

export function getItem(name: string) {
  return getItems().find((i) => i.name === name);
}

export function getSource(item: Item) {
  return fs
    .readFileSync(path.join(process.cwd(), item.files[0].path), 'utf8')
    .replaceAll('@/registry/dropx/lib/utils', '@/lib/utils')
    // The sample photos and fonts live on this site, so a copied block works at once.
    .replace(/(?<=['("])\/media\//g, `${SITE_URL}/media/`)
    .replace(/@\/registry\/dropx\/ui\//g, '@/components/ui/')
    .replace(/@\/registry\/dropx\/blocks\//g, '@/components/blocks/');
}

/** The DropX icons a file imports. */
export function getIcons(item: Item) {
  const list = getSource(item).match(/import \{([^}]*)\} from 'dropx-icons\/react'/)?.[1] ?? '';
  return list.split(',').map((name) => name.trim()).filter((name) => name && !name.startsWith('type '));
}

/** The types at the top of a block: what it takes as props. */
export function getPropTypes(item: Item) {
  const lines = getSource(item).split('\n');
  const start = lines.findIndex((line) => /^(type|\/\*\*)/.test(line));
  const end = lines.findIndex((line, i) => i > start && /^(const|function|export)/.test(line));
  return start < 0 ? '' : lines.slice(start, end).join('\n').trim();
}

export type BlockCard = {
  name: string;
  title: string;
  description: string;
  category: string;
  command: string;
  /** Everything the search looks in. */
  words: string;
  /** The picture in public/shots. height is the real height at 1280px, up to 1400. */
  shot?: { height: number; dark: boolean };
};

export function getCard({ name, title, description, category }: Item): BlockCard {
  return { name, title, description, category, command: addCommand(name), words: `${title} ${description} ${category} ${alsoCalled[name] ?? ''}`.toLowerCase(), shot: (shots as Record<string, BlockCard['shot']>)[name] };
}

export type Editable = { name: string; value: string };

/** The short texts a block takes as props, with what they say by default. */
export function getEditable(item: Item): Editable[] {
  const source = getSource(item);
  const own = source.slice(source.lastIndexOf('\nexport function'));
  const head = own.slice(0, own.indexOf(') {'));
  return ['brand', 'shop', 'service', 'title', 'text'].flatMap((name) => {
    const value = head.match(new RegExp(`\\b${name} = (?:'([^'\\n]*)'|"([^"\\n]*)")`));
    return value ? [{ name, value: value[1] ?? value[2] }] : [];
  });
}

/** Blocks whose main colour is one variable. */
const colored: Record<string, string> = { 'hero-beauty': '--button', 'hero-serum': '--button', 'hero-dental': '--button', 'hero-spa': '--ink', 'hero-harbor': '--ink', 'hero-estate': '--ink', 'hotel-rooms': '--ink' };
export function getColor(item: Item) {
  const name = colored[item.name];
  const value = name && getSource(item).match(new RegExp(`\\[${name}:(#[0-9a-f]{6})\\]`))?.[1];
  return value ? { name, value } : undefined;
}

export const addCommand = (name: string) => `npx shadcn@latest add ${SITE_URL}/r/${name}.json`;

export const usage: Record<string, string> = {
  'date-picker': `import { Calendar, DatePicker, DateRangePicker } from "@/components/ui/date-picker"

<DatePicker aria-label="Delivery day" onValueChange={setDay} />
<DateRangePicker aria-label="Stay" onValueChange={setStay} />
<Calendar isClosed={(day) => day.getDay() === 0} />`,
  'file-upload': `import { FileUpload } from "@/components/ui/file-upload"

<FileUpload
  accept="image/*,.pdf"
  maxSize={10}
  upload={async (file, { signal }) => {
    const response = await fetch("/api/upload", { method: "POST", body: file, signal })
    if (!response.ok) throw new Error("upload")
  }}
/>`,
  button: `import { Button } from "@/components/ui/button"

<Button>Get started</Button>
<Button variant="brand">New project</Button>
<Button variant="glass" size="lg">Glass</Button>
<Button loading>Saving</Button>`,
  badge: `import { Badge } from "@/components/ui/badge"

<Badge variant="success" dot="pulse">Live</Badge>
<Badge variant="brand">New</Badge>`,
  card: `import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"

<Card variant="raised">
  <CardHeader>
    <CardTitle>Monthly revenue</CardTitle>
    <CardDescription>Orders paid in December</CardDescription>
  </CardHeader>
  <CardContent>$19,292</CardContent>
</Card>`,
  'motion-button': `import { MotionButton } from "@/components/ui/motion-button"

<MotionButton effect="fill" variant="outline">Open a shop</MotionButton>`,
  'action-button': `import { ActionButton } from "@/components/ui/action-button"

<ActionButton
  action={() => saveProduct(product)}
  pendingText="Saving"
  successText="Saved"
  errorText="Try again"
>
  Save product
</ActionButton>`,
  'hold-button': `import { HoldButton } from "@/components/ui/hold-button"

<HoldButton onHold={() => deleteProduct(id)} doneText="Deleted">
  Hold to delete
</HoldButton>`,
  'slide-button': `import { SlideButton } from "@/components/ui/slide-button"

<SlideButton onConfirm={() => pay(order)} doneText="Paid">
  Slide to pay $129
</SlideButton>`,
  'motion-field': `import { MotionField } from "@/components/ui/motion-field"

<MotionField
  label="Email"
  type="email"
  error={errors.email}
  attempt={submitCount}
/>`,
  'password-field': `import { PasswordField } from "@/components/ui/password-field"

<PasswordField label="New password" onValueChange={setPassword} />`,
  'code-input': `import { CodeInput } from "@/components/ui/code-input"

<CodeInput
  aria-label="Code from the text message"
  group={3}
  onComplete={async (code) => (await checkCode(code)).ok}
/>`,
  'rolling-number': `import { RollingNumber } from "@/components/ui/rolling-number"

<RollingNumber value={total} prefix="$" tint />`,
  lens: `import { Lens } from "@/components/ui/lens"

<Lens zoom={2}>
  <img src="/honey.jpg" alt="Jar of honey" />
</Lens>`,
  globe: `import { Globe } from "@/components/ui/globe"

<Globe
  aria-label="Globe with a parcel going from London to New York"
  markers={[{ lat: 51.5, lng: -0.12, label: "London" }]}
  arcs={[{ from: { lat: 23.8, lng: 90.4 }, to: { lat: 51.5, lng: -0.1 } }]}
/>`,
  'animated-beam': `import { Beam, BeamGroup, BeamNode } from "@/components/ui/animated-beam"

<BeamGroup className="flex justify-between">
  <BeamNode name="shop">Shop</BeamNode>
  <BeamNode name="bank">Bank</BeamNode>
  <Beam from="shop" to="bank" />
</BeamGroup>`,
  dock: `import { Home, Cart } from "dropx-icons/react"
import { Dock, DockItem } from "@/components/ui/dock"

<Dock aria-label="Shop pages">
  <DockItem label="Home" active><Home /></DockItem>
  <DockItem label="Cart" count={2}><Cart /></DockItem>
</Dock>`,
  'text-reveal': `import { TextReveal } from "@/components/ui/text-reveal"

<TextReveal as="h1" variant="blur" highlight="a weekend">
  Open your shop in a weekend.
</TextReveal>`,
  enter: `import { Enter } from "@/components/ui/enter"

{products.map((product, i) => (
  <Enter key={product.id} from="depth" index={i}>
    <ProductCard {...product} />
  </Enter>
))}`,
  'mesh-gradient': `import { MeshGradient } from "@/components/ui/mesh-gradient"

<section className="relative isolate rounded-2xl p-16">
  <MeshGradient palette="dawn" />
  <h2>Open on every screen</h2>
</section>`,
  'shader-canvas': `import { ShaderCanvas } from "@/components/ui/shader-canvas"

const ripple = \`void main() {
  vec2 u = v + vec2(noise(vec2(v.x * 6., v.y * 40. - t)) - .5) * .02;
  gl_FragColor = vec4(texture2D(s, u).rgb, 1.);
}\`

<div className="relative aspect-[3/2]">
  <img src="/lake.jpg" alt="Lake" className="absolute inset-0 size-full" />
  <ShaderCanvas image="/lake.jpg" fragment={ripple} />
</div>`,
  'glass-nav': `import { GlassNav } from "@/components/ui/glass-nav"

<GlassNav
  brand="Harbor"
  links={[{ label: "Routes", href: "/routes" }, { label: "Boats", href: "/boats" }]}
  action={{ label: "Sign in", href: "/sign-in" }}
/>`,
  spotlight: `import { Spotlight } from "@/components/ui/spotlight"

<Spotlight variant="grid" className="rounded-2xl border p-16">
  <h2>Stock you can see</h2>
</Spotlight>`,
  'tilt-card': `import { TiltCard, TiltLayer } from "@/components/ui/tilt-card"

<TiltCard maxTilt={12} className="h-56 w-80">
  <TiltLayer depth={20} className="absolute top-5 left-5">Back layer</TiltLayer>
  <TiltLayer depth={70} className="absolute bottom-5 left-5">Front layer</TiltLayer>
</TiltCard>`,
  input: `import { Search } from "dropx-icons/react"
import { Input } from "@/components/ui/input"

<Input placeholder="Search" startAdornment={<Search />} />`,
  switch: `import { Switch } from "@/components/ui/switch"

<Switch defaultChecked />`,
  checkbox: `import { Checkbox } from "@/components/ui/checkbox"

<Checkbox defaultChecked />
<Checkbox checked="indeterminate" />`,
  tabs: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="orders">Orders</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">...</TabsContent>
  <TabsContent value="orders">...</TabsContent>
</Tabs>`,
  dialog: `import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger asChild><Button>Open</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Delete this project?</DialogTitle>
      <DialogDescription>You can restore it for 30 days.</DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>`,
  tooltip: `import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"

<Tooltip>
  <TooltipTrigger asChild><Button size="icon">?</Button></TooltipTrigger>
  <TooltipContent>Details</TooltipContent>
</Tooltip>`,
  "label": "import { Label } from \"@/components/ui/label\"\n\n<Label htmlFor=\"email\">Email address</Label>\n<Input id=\"email\" />",
  "textarea": "import { Textarea } from \"@/components/ui/textarea\"\n\n<Textarea placeholder=\"Note for the rider\" maxLength={120} showCount />",
  "select": "import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from \"@/components/ui/select\"\n\n<Select defaultValue=\"london\">\n  <SelectTrigger><SelectValue placeholder=\"Pick an area\" /></SelectTrigger>\n  <SelectContent>\n    <SelectItem value=\"london\">London</SelectItem>\n    <SelectItem value=\"manchester\">Manchester</SelectItem>\n  </SelectContent>\n</Select>",
  "radio-group": "import { RadioGroup, RadioGroupItem, RadioCard } from \"@/components/ui/radio-group\"\n\n<RadioGroup defaultValue=\"express\">\n  <RadioCard value=\"standard\">Standard delivery</RadioCard>\n  <RadioCard value=\"express\">Express delivery</RadioCard>\n</RadioGroup>\n\n<RadioGroup defaultValue=\"cod\" className=\"flex gap-4\">\n  <Label><RadioGroupItem value=\"cod\" /> Cash on delivery</Label>\n  <Label><RadioGroupItem value=\"wallet\" /> Wallet</Label>\n</RadioGroup>",
  "slider": "import { Slider } from \"@/components/ui/slider\"\n\n<Slider defaultValue={[400, 1600]} max={2000} step={50} showValue format={(n) => `\$${n}`} />",
  "number-input": "import { NumberInput } from \"@/components/ui/number-input\"\n\n<NumberInput defaultValue={2} min={1} max={10} onValueChange={setQty} />",
  "progress": "import { Progress } from \"@/components/ui/progress\"\n\n<Progress value={68} />\n<Progress size=\"sm\" /> {/* no value: loops */}",
  "skeleton": "import { Skeleton } from \"@/components/ui/skeleton\"\n\n<Skeleton className=\"size-12 rounded-full\" />\n<Skeleton className=\"h-4 w-48\" />",
  "alert": "import { Warning } from \"dropx-icons/react\"\nimport { Alert, AlertTitle, AlertDescription, AlertActions } from \"@/components/ui/alert\"\n\n<Alert variant=\"warning\">\n  <Warning />\n  <AlertTitle>Low stock</AlertTitle>\n  <AlertDescription>Only 3 jars of honey left.</AlertDescription>\n  <AlertActions><Button size=\"sm\" variant=\"outline\">Restock</Button></AlertActions>\n</Alert>",
  "toast": "import { Toaster, toast } from \"@/components/ui/toast\"\n\n// Once, near the root of your app:\n<Toaster />\n\n// Anywhere:\ntoast({ title: \"Added to cart\", variant: \"success\", action: { label: \"Undo\", onClick: undo } })\ntoast.error(\"Payment failed\", \"Try again\")",
  "avatar": "import { Avatar, AvatarImage, AvatarFallback, AvatarGroup } from \"@/components/ui/avatar\"\n\n<Avatar size=\"lg\" status=\"online\">\n  <AvatarImage src=\"/nora.jpg\" alt=\"Nora\" />\n  <AvatarFallback>NJ</AvatarFallback>\n</Avatar>\n\n<AvatarGroup max={4}>{/* avatars */}</AvatarGroup>",
  "kbd": "import { Kbd, KbdGroup } from \"@/components/ui/kbd\"\n\n<KbdGroup><Kbd>Ctrl</Kbd>+<Kbd>K</Kbd></KbdGroup>",
  "table": "import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from \"@/components/ui/table\"\n\n<Table>\n  <TableHeader>\n    <TableRow><TableHead>Order</TableHead><TableHead>Total</TableHead></TableRow>\n  </TableHeader>\n  <TableBody>\n    <TableRow><TableCell>#1042</TableCell><TableCell>$1,250</TableCell></TableRow>\n  </TableBody>\n</Table>",
  "separator": "import { Separator } from \"@/components/ui/separator\"\n\n<Separator />\n<Separator>or</Separator>\n<Separator orientation=\"vertical\" />",
  "accordion": "import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from \"@/components/ui/accordion\"\n\n<Accordion type=\"single\" collapsible variant=\"separated\">\n  <AccordionItem value=\"free\">\n    <AccordionTrigger>Is it really free?</AccordionTrigger>\n    <AccordionContent>Yes, MIT licence.</AccordionContent>\n  </AccordionItem>\n</Accordion>",
  "breadcrumb": "import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from \"@/components/ui/breadcrumb\"\n\n<Breadcrumb>\n  <BreadcrumbList>\n    <BreadcrumbItem><BreadcrumbLink href=\"/\">Home</BreadcrumbLink></BreadcrumbItem>\n    <BreadcrumbSeparator />\n    <BreadcrumbItem><BreadcrumbPage>Organic honey</BreadcrumbPage></BreadcrumbItem>\n  </BreadcrumbList>\n</Breadcrumb>",
  "pagination": "import { Pagination } from \"@/components/ui/pagination\"\n\n<Pagination page={page} total={12} onPageChange={setPage} withLabels />",
  "dropdown-menu": "import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from \"@/components/ui/dropdown-menu\"\n\n<DropdownMenu>\n  <DropdownMenuTrigger asChild><Button variant=\"outline\">Actions</Button></DropdownMenuTrigger>\n  <DropdownMenuContent>\n    <DropdownMenuItem>Edit order</DropdownMenuItem>\n    <DropdownMenuSeparator />\n    <DropdownMenuItem variant=\"destructive\">Cancel order</DropdownMenuItem>\n  </DropdownMenuContent>\n</DropdownMenu>",
  "popover": "import { Popover, PopoverTrigger, PopoverContent } from \"@/components/ui/popover\"\n\n<Popover>\n  <PopoverTrigger asChild><Button variant=\"outline\">Shipping fee</Button></PopoverTrigger>\n  <PopoverContent arrow>\u2026</PopoverContent>\n</Popover>",
  "sheet": "import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetBody, SheetFooter } from \"@/components/ui/sheet\"\n\n<Sheet>\n  <SheetTrigger asChild><Button>Open cart</Button></SheetTrigger>\n  <SheetContent side=\"right\">\n    <SheetHeader><SheetTitle>Your cart</SheetTitle></SheetHeader>\n    <SheetBody>\u2026</SheetBody>\n    <SheetFooter><Button>Check out</Button></SheetFooter>\n  </SheetContent>\n</Sheet>",
};
