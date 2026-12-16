'use client';

import * as React from 'react';
import { Avatar as AvatarPrimitive } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/dropx/lib/utils';

const avatarVariants = cva(
  'relative flex shrink-0 overflow-visible bg-card',
  {
    variants: {
      size: { xs: 'size-6 text-[10px]', sm: 'size-8 text-xs', md: 'size-10 text-sm', lg: 'size-12 text-base', xl: 'size-16 text-lg', '2xl': 'size-24 text-2xl' },
      shape: { circle: 'rounded-full', square: 'rounded-[28%]' },
      ring: {
        card: 'shadow-[0_0_0_2px_var(--card),var(--dx-shadow-1)]',
        none: '',
        brand: 'shadow-[0_0_0_2px_var(--card),0_0_0_4px_var(--brand)]',
        /** A moving ring, for a person who is live or has a new story. */
        beam: 'shadow-[0_0_0_2px_var(--card)] before:absolute before:-inset-1 before:-z-10 before:animate-dx-beam before:rounded-[inherit] before:bg-[conic-gradient(from_var(--dx-angle),var(--brand),var(--brand-2),var(--success),var(--brand))] motion-reduce:before:animate-none isolate',
      },
    },
    defaultVariants: { size: 'md', shape: 'circle', ring: 'card' },
  },
);

type AvatarProps = React.ComponentProps<typeof AvatarPrimitive.Root> &
  VariantProps<typeof avatarVariants> & {
    /** Adds a small status dot at the bottom right. */
    status?: 'online' | 'away' | 'offline';
  };

const dot = { online: 'bg-success', away: 'bg-warning', offline: 'bg-muted-foreground' };

function Avatar({ className, size, shape, ring, status, children, ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root data-slot="avatar" className={cn(avatarVariants({ size, shape, ring }), className)} {...props}>
      <span className="flex size-full overflow-hidden rounded-[inherit]">{children}</span>
      {status && (
        <span
          aria-label={status}
          className={cn('absolute right-0 bottom-0 size-[28%] min-w-2 rounded-full ring-2 ring-card', dot[status])}
        />
      )}
    </AvatarPrimitive.Root>
  );
}

function AvatarImage({ className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return <AvatarPrimitive.Image data-slot="avatar-image" className={cn('aspect-square size-full object-cover', className)} {...props} />;
}

const tints = [
  'bg-[#e8ebff] text-[#3a46d9] dark:bg-[#232a5c] dark:text-[#b8c0ff]',
  'bg-[#f1e8ff] text-[#7c3aed] dark:bg-[#33204f] dark:text-[#d4b8ff]',
  'bg-[#e0f5ec] text-[#0b6b46] dark:bg-[#123a2b] dark:text-[#8be0b9]',
  'bg-[#fff1dc] text-[#8f5200] dark:bg-[#3d2a10] dark:text-[#f5c77e]',
  'bg-[#ffe6ec] text-[#b4234c] dark:bg-[#45192a] dark:text-[#ffabc0]',
  'bg-[#dff3fb] text-[#0a6288] dark:bg-[#10333f] dark:text-[#93dbf5]',
];

type AvatarFallbackProps = React.ComponentProps<typeof AvatarPrimitive.Fallback> & {
  /** A full name. Writes the initials and picks a colour that stays the same for that name. */
  name?: string;
};

function AvatarFallback({ className, name, children, ...props }: AvatarFallbackProps) {
  const words = name?.trim().split(/\s+/) ?? [];
  const initials = [words[0], words.length > 1 ? words[words.length - 1] : ''].map((word) => Array.from(word ?? '')[0] ?? '').join('').toUpperCase();
  const tint = name ? tints[Array.from(name).reduce((sum, letter) => sum + letter.codePointAt(0)!, 0) % tints.length] : 'bg-accent text-accent-foreground';
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn('flex size-full items-center justify-center font-semibold', tint, className)}
      {...props}
    >
      {children ?? initials}
    </AvatarPrimitive.Fallback>
  );
}

/** Overlaps avatars. Pass max to show "+N" for the rest. */
function AvatarGroup({ className, children, max, ...props }: React.ComponentProps<'div'> & { max?: number }) {
  const list = React.Children.toArray(children);
  const shown = max ? list.slice(0, max) : list;
  const rest = list.length - shown.length;
  return (
    <div data-slot="avatar-group" className={cn('flex items-center -space-x-2', className)} {...props}>
      {shown}
      {rest > 0 && (
        <span className="relative grid size-10 place-items-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground shadow-[0_0_0_2px_var(--card)]">
          +{rest}
        </span>
      )}
    </div>
  );
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup };
