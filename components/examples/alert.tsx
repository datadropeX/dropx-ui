'use client';

import * as React from 'react';
import { DeliveryTruck, Error as ErrorIcon, Info, Success, Warning } from 'dropx-icons/react';
import { Alert, AlertActions, AlertDescription, AlertTitle } from '@/registry/dropx/ui/alert';
import { Button } from '@/registry/dropx/ui/button';

/** Looks: The same message from quiet to loud. Solid is for things people must not miss. */
export function AlertLooks() {
  return (
    <div className="grid w-full max-w-lg gap-4">
      {(['soft', 'outline', 'raised', 'solid'] as const).map((look) => (
        <Alert key={look} look={look} variant="success">
          <Success />
          <AlertTitle>Order placed</AlertTitle>
          <AlertDescription>It leaves our shop in an hour.</AlertDescription>
        </Alert>
      ))}
    </div>
  );
}

/** Banner you can close: banner goes edge to edge at the top of a page. Hide it when onDismiss runs. */
export function AlertBanner() {
  const [open, setOpen] = React.useState(true);

  if (!open) return <Button variant="outline" onClick={() => setOpen(true)}>Show it again</Button>;
  return (
    <Alert look="banner" variant="brand" onDismiss={() => setOpen(false)}>
      <DeliveryTruck />
      <AlertTitle>Free delivery this week</AlertTitle>
      <AlertDescription>On every order over $40.</AlertDescription>
    </Alert>
  );
}

/** Variants: Put the icon first. It takes the colour of the variant. */
export function AlertVariants() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <Alert>
        <DeliveryTruck />
        <AlertTitle>Your parcel left London</AlertTitle>
      </Alert>
      <Alert variant="info">
        <Info />
        <AlertTitle>Prices include VAT</AlertTitle>
      </Alert>
      <Alert variant="success">
        <Success />
        <AlertTitle>Shop details saved</AlertTitle>
      </Alert>
      <Alert variant="warning">
        <Warning />
        <AlertTitle>Your plan ends in 3 days</AlertTitle>
      </Alert>
      <Alert variant="destructive">
        <ErrorIcon />
        <AlertTitle>The payment did not go through</AlertTitle>
      </Alert>
    </div>
  );
}

/** With actions: Say what happened, then offer the way out. */
export function AlertWithActions() {
  return (
    <Alert variant="destructive" className="max-w-md">
      <ErrorIcon />
      <AlertTitle>Your bank declined the payment</AlertTitle>
      <AlertDescription>No money was taken. Check your balance or pay another way.</AlertDescription>
      <AlertActions>
        <Button size="sm">Try again</Button>
        <Button size="sm" variant="outline">Pay on delivery</Button>
      </AlertActions>
    </Alert>
  );
}
