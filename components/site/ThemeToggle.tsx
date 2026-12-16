'use client';

import { useRef } from 'react';
import { DarkMode, LightMode } from 'dropx-icons/react';

export function ThemeToggle() {
  const switching = useRef(false);

  async function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    if (switching.current) return;
    const root = document.documentElement;
    const dark = !root.classList.contains('dark');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const applyTheme = () => {
      root.classList.toggle('dark', dark);
      try { localStorage.setItem('dxui-theme', dark ? 'dark' : 'light'); } catch {}
    };

    if (reduce) {
      applyTheme();
      return;
    }

    switching.current = true;
    try {
      if (!document.startViewTransition) {
        applyTheme();
        await root.animate([{ opacity: 0.65 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' }).finished;
        return;
      }

      root.dataset.themeTransition = 'active';
      const transition = document.startViewTransition(applyTheme);
      try {
        await transition.ready;
        await root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
        ).finished;
      } catch {
        // A hidden tab or interrupted transition still keeps the chosen theme.
      }
      await transition.finished;
    } catch {
      applyTheme();
    } finally {
      delete root.dataset.themeTransition;
      switching.current = false;
    }
  }

  return (
    <button
      type="button"
      className="theme-switch group relative grid h-9 w-[68px] shrink-0 grid-cols-2 items-center rounded-full border bg-muted/80 p-[3px] outline-none transition-colors hover:border-foreground/25 focus-visible:ring-[3px] focus-visible:ring-ring/40"
      onClick={toggle}
    >
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:inline">Switch to light mode</span>
      <span aria-hidden className="absolute top-[3px] left-[3px] size-7 rounded-full border border-border/60 bg-card shadow-sm transition-transform duration-500 ease-dx-spring motion-reduce:transition-none dark:translate-x-8" />
      <span aria-hidden className="relative grid place-items-center text-foreground transition-[color,transform] duration-500 motion-reduce:transition-none dark:-rotate-90 dark:scale-90 dark:text-muted-foreground">
        <LightMode size={15} />
      </span>
      <span aria-hidden className="relative grid rotate-90 place-items-center text-muted-foreground transition-[color,transform] duration-500 motion-reduce:transition-none dark:rotate-0 dark:text-brand">
        <DarkMode size={15} />
      </span>
    </button>
  );
}
