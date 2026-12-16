'use client';

import * as React from 'react';
import { Button } from '@/registry/dropx/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/registry/dropx/ui/accordion';

/** Variants: Five ways to hold the same rows. Switch to compare. */
export function AccordionVariants() {
  const [variant, setVariant] = React.useState<'plain' | 'separated' | 'boxed' | 'soft' | 'bezel'>('bezel');

  return (
    <div className="grid w-full max-w-md gap-6">
      <div className="flex flex-wrap justify-center gap-1">
        {(['plain', 'separated', 'boxed', 'soft', 'bezel'] as const).map((name) => (
          <Button key={name} size="sm" variant={name === variant ? 'tint' : 'ghost'} onClick={() => setVariant(name)}>{name}</Button>
        ))}
      </div>
      <Accordion type="single" collapsible defaultValue="time" variant={variant}>
        <AccordionItem value="time">
          <AccordionTrigger>How long does delivery take?</AccordionTrigger>
          <AccordionContent>One day in Dhaka, two to three days outside.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="pay">
          <AccordionTrigger>Can I pay in cash?</AccordionTrigger>
          <AccordionContent>Yes. Pay the rider when the parcel arrives.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="return">
          <AccordionTrigger>Can I return it?</AccordionTrigger>
          <AccordionContent>Within 7 days, if it is unopened.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

/** Indicator: A plus, a chevron or nothing, on either side. */
export function AccordionIndicator() {
  return (
    <Accordion type="single" collapsible variant="soft" indicator="chevron" indicatorSide="start" className="w-full max-w-md">
      <AccordionItem value="general">
        <AccordionTrigger>General</AccordionTrigger>
        <AccordionContent className="pl-7">Shop name, address and opening hours.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="payment">
        <AccordionTrigger>Payment</AccordionTrigger>
        <AccordionContent className="pl-7">bKash, Nagad, cards and cash on delivery.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

/** Plain rows: The default look, split by lines. Good inside a card or a narrow column. */
export function AccordionPlain() {
  return (
    <Accordion type="single" collapsible className="max-w-md">
      <AccordionItem value="delivery">
        <AccordionTrigger>How long does delivery take?</AccordionTrigger>
        <AccordionContent>One day inside Dhaka, two to three days outside.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="return">
        <AccordionTrigger>Can I return an order?</AccordionTrigger>
        <AccordionContent>Yes, within 7 days if the seal is not broken.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

/** Several open at once: type="multiple" lets people compare answers. defaultValue becomes a list. */
export function AccordionMultiple() {
  return (
    <Accordion type="multiple" defaultValue={['size', 'care']} variant="separated" className="w-full max-w-md">
      <AccordionItem value="size">
        <AccordionTrigger>Size</AccordionTrigger>
        <AccordionContent>500 g glass jar, 9 cm tall.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="care">
        <AccordionTrigger>Storage</AccordionTrigger>
        <AccordionContent>Keep it at room temperature. Honey can turn solid in winter.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

/** Disabled item: Stays in the list but can't be opened. */
export function AccordionDisabled() {
  return (
    <Accordion type="single" collapsible variant="separated" className="w-full max-w-md">
      <AccordionItem value="details">
        <AccordionTrigger>Order details</AccordionTrigger>
        <AccordionContent>2 jars of organic honey, paid with bKash.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="tracking" disabled>
        <AccordionTrigger>Tracking, opens after pickup</AccordionTrigger>
        <AccordionContent>The rider has the parcel.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
