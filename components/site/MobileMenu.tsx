'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Menu, Repository } from 'dropx-icons/react';
import { Sheet, SheetBody, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/registry/dropx/ui/sheet';
import { Button } from '@/registry/dropx/ui/button';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { navigation } from '@/lib/navigation';

/** Phone-size menu: a sheet from the right with the main links, staggered in. */
export function MobileMenu({ githubUrl, iconsUrl }: { githubUrl: string; iconsUrl: string }) {
  const [open, setOpen] = React.useState(false);
  const reduce = useReducedMotion();
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="size-9 rounded-full border bg-card lg:hidden" aria-label="Open menu">
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[90vw] max-w-sm rounded-[24px]">
        <SheetHeader className="gap-4 p-6 pr-14">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl border bg-card shadow-dx-1"><Logo size={24} animate={false} /></span>
            <SheetTitle>DropX <span className="font-normal text-muted-foreground">UI</span></SheetTitle>
          </div>
          <SheetDescription>Small details. Real depth. Yours to build.</SheetDescription>
        </SheetHeader>
        <SheetBody className="flex flex-col gap-1 px-4 pb-5">
          <p className="px-3 pt-2 pb-3 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">Explore the library</p>
          {navigation.map((l, i) => (
            <motion.div key={l.href} initial={reduce ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reduce ? 0 : 0.25, delay: reduce ? 0 : 0.05 + i * 0.05 }}>
              <SheetClose asChild>
                <Link href={l.href} className="group flex items-center justify-between rounded-2xl px-3 py-4 text-xl font-medium tracking-tight hover:bg-accent hover:text-accent-foreground">
                  <span className="flex items-center gap-4"><span className="font-mono text-[11px] font-normal text-muted-foreground">0{i + 1}</span>{l.label}</span>
                  <ArrowRight size={18} className="text-muted-foreground! transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                </Link>
              </SheetClose>
            </motion.div>
          ))}
          <motion.div initial={reduce ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reduce ? 0 : 0.25, delay: reduce ? 0 : 0.3 }}>
            <a href={iconsUrl} className="flex items-center justify-between rounded-xl px-3 py-3 text-lg font-semibold hover:bg-muted">
              DropX Icons <ArrowUpRight size={18} className="text-muted-foreground!" />
            </a>
          </motion.div>
          <div className="mt-auto grid gap-3 border-t pt-5">
            <div className="mb-2 flex items-center justify-between px-1"><span className="text-sm text-muted-foreground">Appearance</span><ThemeToggle /></div>
            <Button asChild variant="outline"><a href={githubUrl}><Repository /> GitHub</a></Button>
            <SheetClose asChild>
              <Button asChild><Link href="/docs/installation/">Get started <ArrowRight /></Link></Button>
            </SheetClose>
          </div>
        </SheetBody>
      </SheetContent>
    </Sheet>
  );
}
