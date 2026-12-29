'use client';

import * as React from 'react';
import {
  Bag,
  Cart,
  Copy,
  Edit,
  Home,
  MoreHorizontal,
  Package,
  Settings,
  Share,
  Success,
  Trash,
  Warning,
} from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { Badge } from '@/registry/dropx/ui/badge';
import { Input } from '@/registry/dropx/ui/input';
import { Checkbox } from '@/registry/dropx/ui/checkbox';
import { Label } from '@/registry/dropx/ui/label';
import { Textarea } from '@/registry/dropx/ui/textarea';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/registry/dropx/ui/select';
import { RadioCard, RadioGroup } from '@/registry/dropx/ui/radio-group';
import { Slider } from '@/registry/dropx/ui/slider';
import { NumberInput } from '@/registry/dropx/ui/number-input';
import { Calendar } from '@/registry/dropx/ui/date-picker';
import { FileUpload } from '@/registry/dropx/ui/file-upload';
import { Progress, ProgressRing } from '@/registry/dropx/ui/progress';
import { Skeleton } from '@/registry/dropx/ui/skeleton';
import { Alert, AlertActions, AlertDescription, AlertTitle } from '@/registry/dropx/ui/alert';
import { toast } from '@/registry/dropx/ui/toast';
import { Avatar, AvatarFallback, AvatarGroup } from '@/registry/dropx/ui/avatar';
import { Kbd, KbdGroup } from '@/registry/dropx/ui/kbd';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/registry/dropx/ui/table';
import { Separator } from '@/registry/dropx/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/registry/dropx/ui/accordion';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/registry/dropx/ui/breadcrumb';
import { Pagination } from '@/registry/dropx/ui/pagination';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/registry/dropx/ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from '@/registry/dropx/ui/popover';
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/registry/dropx/ui/sheet';

function LabelDemo() {
  return (
    <div className="grid w-full max-w-64 gap-4">
      <div className="grid gap-2">
        <Label htmlFor="dx-email">Email address</Label>
        <Input id="dx-email" placeholder="you@shop.com" />
      </div>
      <Label>
        <Checkbox defaultChecked /> Remember me on this device
      </Label>
    </div>
  );
}

function TextareaDemo() {
  return (
    <div className="grid w-full max-w-72 gap-2">
      <Label htmlFor="dx-note">Note for the rider</Label>
      <Textarea id="dx-note" placeholder="Call before you come, gate 2" maxLength={120} showCount />
    </div>
  );
}

function SelectDemo() {
  return (
    <div className="grid w-full max-w-64 gap-2">
      <Label>Delivery area</Label>
      <Select defaultValue="london">
        <SelectTrigger>
          <SelectValue placeholder="Pick an area" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Inside the city</SelectLabel>
            <SelectItem value="london">London, $2</SelectItem>
            <SelectItem value="camden">Camden, $4</SelectItem>
          </SelectGroup>
          <SelectGroup>
            <SelectLabel>Outside the city</SelectLabel>
            <SelectItem value="manchester">Manchester, $5</SelectItem>
            <SelectItem value="syl">Leeds, $5</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="express" className="w-full max-w-72">
      <RadioCard value="standard">
        <span className="font-medium">Standard delivery</span>
        <span className="text-muted-foreground">2 to 3 days, $2</span>
      </RadioCard>
      <RadioCard value="express">
        <span className="font-medium">Express delivery</span>
        <span className="text-muted-foreground">Same day, $5</span>
      </RadioCard>
    </RadioGroup>
  );
}

function SliderDemo() {
  const [v, setV] = React.useState([16, 64]);
  return (
    <div className="grid w-full max-w-72 gap-5">
      <div className="flex justify-between text-sm">
        <span className="font-medium">Price range</span>
        <span className="text-muted-foreground tabular-nums">
          ${v[0]} to ${v[1]}
        </span>
      </div>
      <Slider value={v} onValueChange={setV} min={0} max={80} step={2} showValue format={(n) => `$${n}`} />
    </div>
  );
}

function DatePickerDemo() {
  return <Calendar isClosed={(day) => day.getDay() === 0} />;
}

function FileUploadDemo() {
  const send = async (_file: File, { onProgress, signal }: { onProgress: (part: number) => void; signal: AbortSignal }) => {
    for (let part = 0; part <= 1 && !signal.aborted; part += 0.08) {
      onProgress(part);
      await new Promise((done) => setTimeout(done, 110));
    }
  };
  return <FileUpload className="max-w-sm" accept="image/*,.pdf" upload={send} />;
}

function NumberInputDemo() {
  const [q, setQ] = React.useState(2);
  return (
    <div className="flex w-full max-w-80 items-center gap-3 rounded-xl border bg-card p-3 shadow-[0_1px_2px_rgb(16_24_40/0.05)]">
      <span className="grid size-11 place-items-center rounded-lg bg-accent text-accent-foreground">
        <Package size={20} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium whitespace-nowrap">Organic honey</p>
        <p className="text-xs text-muted-foreground tabular-nums">${25 * q}</p>
      </div>
      <NumberInput value={q} onValueChange={setQ} min={1} max={10} size="sm" />
    </div>
  );
}

function ProgressDemo() {
  const [v, setV] = React.useState(36);
  React.useEffect(() => {
    const t = setInterval(() => setV((x) => (x >= 100 ? 12 : x + 8)), 900);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="grid w-full max-w-72 gap-5">
      <ProgressRing aria-label="Monthly goal" value={72} size={88} thickness={9} className="justify-self-center text-lg">72%</ProgressRing>
      <div className="grid gap-2">
        <div className="flex justify-between text-sm">
          <span className="font-medium">Uploading photos</span>
          <span className="text-muted-foreground tabular-nums">{v}%</span>
        </div>
        <Progress value={v} size="lg" striped />
      </div>
      <div className="grid gap-2">
        <span className="text-sm font-medium">Syncing orders</span>
        <Progress size="sm" />
      </div>
    </div>
  );
}

function SkeletonDemo() {
  return (
    <div className="flex w-full max-w-72 items-center gap-3 rounded-xl border bg-card p-4">
      <Skeleton className="size-12 rounded-full" />
      <div className="grid flex-1 gap-2">
        <Skeleton className="h-3.5 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  );
}

function AlertDemo() {
  return (
    <div className="grid w-full max-w-80 gap-3">
      <Alert variant="success">
        <Success />
        <AlertTitle>Order placed</AlertTitle>
        <AlertDescription>We sent the receipt to your email.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <Warning />
        <AlertTitle>Low stock</AlertTitle>
        <AlertDescription>Only 3 jars of honey left.</AlertDescription>
        <AlertActions>
          <Button size="sm" variant="outline">Restock</Button>
        </AlertActions>
      </Alert>
    </div>
  );
}

function ToastDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button
        variant="outline"
        onClick={() =>
          toast({
            title: 'Added to cart',
            description: 'Organic honey, 2 jars',
            variant: 'success',
            timer: true,
            action: { label: 'Undo', onClick: () => toast('Removed from cart') },
          })
        }
      >
        <Cart /> Add to cart
      </Button>
      <Button variant="outline" onClick={() => toast.error('Payment failed', 'Try the card again or pick cash on delivery.')}>
        Show error
      </Button>
    </div>
  );
}

const people = ['Nora Jensen', 'Ryan Hayes', 'Sofia Keller', 'Theo Adams', 'Maya Dunn', 'Aiden Kim'];

function AvatarDemo() {
  return (
    <div className="grid place-items-center gap-6">
      <div className="flex items-end gap-3">
        {(['sm', 'md', 'lg', 'xl'] as const).map((s, i) => (
          <Avatar key={s} size={s} status={i === 2 ? 'online' : undefined} ring={i === 3 ? 'beam' : 'card'}>
            <AvatarFallback name={people[i]} />
          </Avatar>
        ))}
      </div>
      <AvatarGroup max={4}>
        {people.map((n) => (
          <Avatar key={n}>
            <AvatarFallback name={n} />
          </Avatar>
        ))}
      </AvatarGroup>
    </div>
  );
}

function KbdDemo() {
  return (
    <div className="grid place-items-center gap-4 text-sm">
      <KbdGroup>
        <Kbd size="lg" listen="Control">Ctrl</Kbd>+<Kbd size="lg" listen="k">K</Kbd>
        <span className="ml-2">Search</span>
      </KbdGroup>
      <KbdGroup>
        <Kbd size="lg" listen="Shift">⇧</Kbd>
        <Kbd size="lg" listen="Enter">Enter</Kbd>
        <span className="ml-2">Place order</span>
      </KbdGroup>
    </div>
  );
}

const rows = [
  ['#1042', 'Nora J.', 'Paid', '$50'],
  ['#1041', 'Ryan H.', 'Packing', '$47'],
  ['#1040', 'Sofia K.', 'Paid', '$34'],
];

function TableDemo() {
  return (
    <div className="w-full max-w-[30rem] p-2">
      <Table variant="bezel">
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(([id, n, s, t]) => (
            <TableRow key={id}>
              <TableCell className="font-medium">{id}</TableCell>
              <TableCell>{n}</TableCell>
              <TableCell>
                <Badge variant={s === 'Paid' ? 'success' : 'warning'} dot>
                  {s}
                </Badge>
              </TableCell>
              <TableCell className="text-right tabular-nums">{t}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function SeparatorDemo() {
  return (
    <div className="grid w-full max-w-72 gap-4">
      <Button variant="outline" className="w-full">Continue with Google</Button>
      <Separator>or</Separator>
      <Input placeholder="you@shop.com" />
      <div className="flex h-5 items-center justify-center gap-4 text-sm text-muted-foreground">
        <span>Orders</span>
        <Separator orientation="vertical" />
        <span>Returns</span>
        <Separator orientation="vertical" />
        <span>Help</span>
      </div>
    </div>
  );
}

function AccordionDemo() {
  return (
    <Accordion type="single" collapsible defaultValue="a" variant="bezel" className="w-full max-w-80">
      <AccordionItem value="a">
        <AccordionTrigger>Is it really free?</AccordionTrigger>
        <AccordionContent>Yes. Every component is MIT, so you can use it in client and paid projects.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Does it work with Next.js?</AccordionTrigger>
        <AccordionContent>It works with Next.js, Vite and any React app on Tailwind CSS v4.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="c">
        <AccordionTrigger>Can I change the colours?</AccordionTrigger>
        <AccordionContent>Yes. Change the brand colours in the theme file and every component follows.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">
            <Home /> Home
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Groceries</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Organic honey</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function PaginationDemo() {
  const [p, setP] = React.useState(5);
  return <Pagination page={p} total={12} onPageChange={setP} />;
}

function DropdownMenuDemo() {
  const [notify, setNotify] = React.useState(true);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <MoreHorizontal /> Order actions
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="center">
        <DropdownMenuLabel>Order #1042</DropdownMenuLabel>
        <DropdownMenuItem>
          <Edit /> Edit order <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Copy /> Duplicate <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Share /> Share invoice
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={notify} onCheckedChange={setNotify}>
          SMS the customer
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Trash /> Cancel order
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">
          <Settings /> Shipping fee
        </Button>
      </PopoverTrigger>
      <PopoverContent arrow>
        <div className="grid gap-3">
          <div>
            <p className="font-semibold">Shipping fee</p>
            <p className="text-sm text-muted-foreground">Set the fee for each area.</p>
          </div>
          {[
            ['Inside the city', '2'],
            ['Outside the city', '5'],
          ].map(([l, v]) => (
            <div key={l} className="grid grid-cols-[1fr_6rem] items-center gap-3">
              <Label>{l}</Label>
              <Input defaultValue={v} startAdornment={<span className="text-xs">$</span>} />
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="brand">
          <Bag /> Open cart
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Your cart</SheetTitle>
          <SheetDescription>2 items, delivery inside the city</SheetDescription>
        </SheetHeader>
        <SheetBody className="grid content-start gap-3">
          {[
            ['Organic honey', '$50', 2],
            ['Olive oil, 5 L', '$47', 1],
          ].map(([n, p, q]) => (
            <div key={n as string} className="flex items-center gap-3 rounded-xl border p-3">
              <span className="grid size-11 place-items-center rounded-lg bg-accent text-accent-foreground">
                <Package size={20} />
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium">{n}</p>
                <p className="text-xs text-muted-foreground">{p}</p>
              </div>
              <NumberInput defaultValue={q as number} min={1} size="sm" />
            </div>
          ))}
        </SheetBody>
        <SheetFooter className="grid gap-3 sm:flex-col">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Total</span>
            <span className="font-semibold">$99</span>
          </div>
          <Button variant="brand" className="w-full">Check out</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export const demos2: Record<string, React.ComponentType> = {
  label: LabelDemo,
  textarea: TextareaDemo,
  select: SelectDemo,
  'radio-group': RadioGroupDemo,
  slider: SliderDemo,
  'number-input': NumberInputDemo,
  'date-picker': DatePickerDemo,
  'file-upload': FileUploadDemo,
  progress: ProgressDemo,
  skeleton: SkeletonDemo,
  alert: AlertDemo,
  toast: ToastDemo,
  avatar: AvatarDemo,
  kbd: KbdDemo,
  table: TableDemo,
  separator: SeparatorDemo,
  accordion: AccordionDemo,
  breadcrumb: BreadcrumbDemo,
  pagination: PaginationDemo,
  'dropdown-menu': DropdownMenuDemo,
  popover: PopoverDemo,
  sheet: SheetDemo,
};
