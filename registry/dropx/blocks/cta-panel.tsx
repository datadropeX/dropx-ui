import * as React from 'react';
import { ArrowRight, CreditCard, CustomerSupport, DataExport, Phone, type DropXIcon } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { TextReveal } from '@/registry/dropx/ui/text-reveal';
import { Enter } from '@/registry/dropx/ui/enter';
import { MeshGradient } from '@/registry/dropx/ui/mesh-gradient';
import { cn } from '@/registry/dropx/lib/utils';

type CtaPanelProps = {
  className?: string;
  title?: string;
  text?: string;
  promises?: { text: string; icon: DropXIcon }[];
  onStart?: () => void;
  onCall?: () => void;
};

const defaultPromises = [
  { text: 'No card needed to start', icon: CreditCard },
  { text: 'We move your old data for you', icon: DataExport },
  { text: 'A person on the phone until 11 PM', icon: CustomerSupport },
];

/** The last ask on the page, with the three worries people have answered under it. */
export function CtaPanel({ className, title = 'Take your next order on Shopfront', text = 'Free for your first 50 orders each month.', promises = defaultPromises, onStart, onCall }: CtaPanelProps) {
  return (
    <section className={cn('bg-background px-6 py-16 sm:py-20', className)}>
      <Enter from="depth" className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-3xl text-white">
        <MeshGradient colors={['#0f1233', '#3a47c4', '#6a3fb0', '#14527e', '#a2557b']} />
        <div className="flex flex-col gap-8 p-7 sm:p-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <TextReveal as="h2" variant="mask" className="max-w-xl text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-5xl">{title}</TextReveal>
            <p className="mt-4 text-lg text-white/80">{text}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button size="lg" className="bg-white text-[#111216] shadow-none hover:bg-white/90 hover:brightness-100" onClick={onStart}>Start free <ArrowRight /></Button>
            <Button size="lg" variant="ghost" className="text-white ring-1 ring-white/20 ring-inset hover:bg-white/10" onClick={onCall}><Phone /> Call us</Button>
          </div>
        </div>
        <ul className="grid border-t border-white/15 bg-black/15 sm:grid-cols-3 sm:divide-x sm:divide-white/15">
          {promises.map(({ text: promise, icon: Icon }, i) => <li key={promise} className="px-7 py-4 text-sm text-white/90 sm:py-5 lg:px-12"><Enter as="span" from="left" index={i} stagger={0.12} delay={0.45} className="flex items-center gap-3"><Icon size={19} className="shrink-0" /> {promise}</Enter></li>)}
        </ul>
      </Enter>
    </section>
  );
}
