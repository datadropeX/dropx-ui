'use client';

import { Copy } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/registry/dropx/ui/tooltip';

/** Variants: card is easier to read when there is more to say. */
export function TooltipVariants() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {(['default', 'card', 'brand', 'glass'] as const).map((variant) => (
        <Tooltip key={variant}>
          <TooltipTrigger asChild><Button variant="outline">{variant}</Button></TooltipTrigger>
          <TooltipContent variant={variant} size={variant === 'card' ? 'lg' : 'md'}>Arrives tomorrow by 6 pm</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

/** Sides: It flips to the other side when there is no room. */
export function TooltipSides() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger asChild>
            <Button variant="outline" className="capitalize">{side}</Button>
          </TooltipTrigger>
          <TooltipContent side={side}>Opens on the {side}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

/** With a shortcut: A good place to teach a key. Split several keys with a space. The button still needs its own aria-label. */
export function TooltipShortcut() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Duplicate order"><Copy /></Button>
      </TooltipTrigger>
      <TooltipContent shortcut="Ctrl D">Duplicate</TooltipContent>
    </Tooltip>
  );
}

/** On a disabled button: A disabled button gets no hover, so wrap it in a span that does. */
export function TooltipDisabled() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span tabIndex={0} className="rounded-lg">
          <Button disabled>Publish</Button>
        </span>
      </TooltipTrigger>
      <TooltipContent>Add a product photo first</TooltipContent>
    </Tooltip>
  );
}
