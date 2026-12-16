'use client';

import { DeliveryTruck, Send } from 'dropx-icons/react';
import { ActionButton } from '@/registry/dropx/ui/action-button';

/** Done: Give action a promise. The button waits, then draws a check. */
export function ActionButtonDone() {
  const wait = () => new Promise((resolve) => setTimeout(resolve, 1400));
  return (
    <ActionButton size="lg" action={wait} pendingText="Booking the rider" successText="Rider is on the way">
      <DeliveryTruck /> Book a rider
    </ActionButton>
  );
}

/** It went wrong: Throw inside action. The button turns red, shakes, and offers another try. */
export function ActionButtonError() {
  const fail = () => new Promise((_, reject) => setTimeout(() => reject(new Error('Card declined')), 1200));
  return <ActionButton size="lg" variant="brand" action={fail} pendingText="Charging the card" errorText="Card declined">Pay ৳ 3,220</ActionButton>;
}

/** Fold up: fold turns the button into a circle while it works. */
export function ActionButtonFold() {
  const wait = () => new Promise((resolve) => setTimeout(resolve, 1600));
  return <ActionButton fold shape="pill" size="xl" action={wait} successText="Sent"><Send /> Send invoice</ActionButton>;
}

/** Run by you: state takes over when a form or a query already knows how things stand. */
export function ActionButtonStates() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {(['idle', 'pending', 'success', 'error'] as const).map((state) => (
        <ActionButton key={state} state={state}>Save</ActionButton>
      ))}
    </div>
  );
}
