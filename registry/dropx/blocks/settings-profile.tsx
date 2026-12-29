'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Billing, CloudUpload, Language, Mail, Notification, Phone, ShieldCheck, Sms, StockOut, Store, Team, type DropXIcon } from 'dropx-icons/react';
import { ActionButton } from '@/registry/dropx/ui/action-button';
import { Button } from '@/registry/dropx/ui/button';
import { Input } from '@/registry/dropx/ui/input';
import { Label } from '@/registry/dropx/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/registry/dropx/ui/select';
import { Switch } from '@/registry/dropx/ui/switch';
import { Textarea } from '@/registry/dropx/ui/textarea';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { cn } from '@/registry/dropx/lib/utils';

type Settings = { name: string; about: string; phone: string; email: string; language: string; alerts: Record<string, boolean>; logo?: string };

type SettingsProfileProps = {
  className?: string;
  settings?: Settings;
  /** Save here. Throw to show the error state. */
  onSave?: (settings: Settings) => unknown;
};

const menu: { label: string; icon: DropXIcon }[] = [
  { label: 'Shop', icon: Store }, { label: 'Notifications', icon: Notification }, { label: 'Team', icon: Team }, { label: 'Plan and bills', icon: Billing }, { label: 'Security', icon: ShieldCheck },
];

const alerts: { id: string; label: string; text: string; icon: DropXIcon }[] = [
  { id: 'order', label: 'New order', text: 'By SMS, right away', icon: Sms },
  { id: 'stock', label: 'Stock runs low', text: 'One email each morning', icon: StockOut },
  { id: 'report', label: 'Weekly report', text: 'By email on Saturday', icon: Mail },
];

const defaultSettings: Settings = { name: 'Tara Home', about: 'Bags, lamps and small things for the home, made in Porto and Lisbon.', phone: '020 7946 0482', email: 'hello@tara.example', language: 'en', alerts: { order: true, stock: true, report: false } };
const wait = () => new Promise((done) => setTimeout(done, 900));

function Group({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-10 gap-y-5 border-b py-8 first:pt-0 last:border-0 md:grid-cols-[200px_1fr]">
      <div><TextReveal as="h2" variant="mask" className="font-medium">{title}</TextReveal><p className="mt-1 text-sm text-muted-foreground">{text}</p></div>
      <div className="max-w-lg">{children}</div>
    </div>
  );
}

/** Shop settings with a save bar that only shows up when something changed, and can undo it. */
export function SettingsProfile({ className, settings = defaultSettings, onSave = wait }: SettingsProfileProps) {
  const [saved, setSaved] = React.useState(settings);
  const [draft, setDraft] = React.useState(settings);
  const changed = JSON.stringify(saved) !== JSON.stringify(draft);
  const set = (change: Partial<Settings>) => setDraft((now) => ({ ...now, ...change }));

  return (
    <section className={cn('bg-background px-4 py-10 sm:px-6 sm:py-14', className)}>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-[190px_1fr] lg:gap-12">
          <nav aria-label="Settings" className="-mx-4 flex gap-1 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:flex-col">
            {menu.map(({ label, icon: Icon }, i) => (
              <a key={label} href="#" aria-current={i === 0 ? 'page' : undefined} className={cn('flex h-9 shrink-0 items-center gap-2.5 rounded-lg px-3 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring', i === 0 ? 'bg-muted font-medium' : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground')}><Icon size={18} variant={i === 0 ? 'solid' : 'outline'} /> {label}</a>
            ))}
          </nav>

          <div>
            <Group title="Logo" text="On your shop page and on invoices.">
              <div className="flex items-center gap-4">
                <span className="grid size-18 shrink-0 place-items-center overflow-hidden rounded-2xl bg-primary text-primary-foreground">{draft.logo ? <img src={draft.logo} alt="Your logo" className="size-full object-cover" /> : <Store size={34} />}</span>
                <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors hover:bg-muted has-focus-visible:ring-2 has-focus-visible:ring-ring">
                  <CloudUpload size={17} /> Upload a photo
                  <input type="file" accept="image/*" className="sr-only" onChange={(event) => { const file = event.target.files?.[0]; if (file) set({ logo: URL.createObjectURL(file) }); }} />
                </label>
                <span className="hidden text-sm text-muted-foreground sm:block">Square, up to 2 MB</span>
              </div>
            </Group>
            <Group title="About the shop" text="The first thing a customer reads.">
              <div className="grid gap-5">
                <div className="grid gap-2"><Label htmlFor="shop-name">Name</Label><Input id="shop-name" value={draft.name} onChange={(event) => set({ name: event.target.value })} /></div>
                <div className="grid gap-2"><Label htmlFor="shop-about">In one or two lines</Label><Textarea id="shop-about" maxLength={140} showCount value={draft.about} onChange={(event) => set({ about: event.target.value })} /></div>
              </div>
            </Group>
            <Group title="Contact" text="Customers call and write to these.">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2"><Label htmlFor="shop-phone">Phone</Label><Input id="shop-phone" type="tel" startAdornment={<Phone />} value={draft.phone} onChange={(event) => set({ phone: event.target.value })} /></div>
                <div className="grid gap-2"><Label htmlFor="shop-email">Email</Label><Input id="shop-email" type="email" startAdornment={<Mail />} value={draft.email} onChange={(event) => set({ email: event.target.value })} /></div>
                <div className="grid gap-2"><Label htmlFor="shop-language">Language of the SMS</Label>
                  <Select value={draft.language} onValueChange={(language) => set({ language })}><SelectTrigger id="shop-language" variant="inset"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="es" icon={<Language />}>Español</SelectItem><SelectItem value="en" icon={<Language />}>English</SelectItem></SelectContent></Select>
                </div>
              </div>
            </Group>
            <Group title="Alerts" text="Only what you want to hear about.">
              <ul className="divide-y rounded-2xl border bg-card">
                {alerts.map(({ id, label, text, icon: Icon }) => (
                  <li key={id}><label className="flex items-center gap-3.5 p-4"><Icon size={20} className="shrink-0" /><span className="flex-1"><span className="block text-[15px] font-medium">{label}</span><span className="text-sm text-muted-foreground">{text}</span></span><Switch variant="mono" checked={draft.alerts[id]} onCheckedChange={(on) => set({ alerts: { ...draft.alerts, [id]: on } })} /></label></li>
                ))}
              </ul>
            </Group>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {changed && (
          <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} transition={{ type: 'spring', stiffness: 420, damping: 34 }} className="sticky bottom-4 z-10 mx-auto flex max-w-lg items-center gap-2 rounded-2xl border bg-popover p-2 pl-5 shadow-dx-3">
            <p role="status" className="flex-1 text-sm font-medium">Not saved yet</p>
            <Button variant="ghost" onClick={() => setDraft(saved)}>Undo</Button>
            <ActionButton action={async () => { await onSave(draft); setTimeout(() => setSaved(draft), 900); }} pendingText="Saving" successText="Saved" errorText="Try again">Save</ActionButton>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
