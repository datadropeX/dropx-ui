'use client';

import { SlideButton } from '@/registry/dropx/ui/slide-button';

/** Slide to pay: onConfirm can return a promise. The knob spins until it is settled. */
export function SlideButtonPay() {
  const pay = () => new Promise((resolve) => setTimeout(resolve, 1400));
  return <SlideButton onConfirm={pay} doneText="Paid ৳ 3,220" resetAfter={2400}>Slide to pay ৳ 3,220</SlideButton>;
}

/** Sent back: Throw, and the knob slides home while the track shakes. */
export function SlideButtonError() {
  const fail = () => new Promise((_, reject) => setTimeout(() => reject(new Error('No network')), 900));
  return <SlideButton tone="destructive" onConfirm={fail}>Slide to close the shop</SlideButton>;
}

/** Tones and sizes: Four colours, and md for tight places. */
export function SlideButtonTones() {
  return (
    <div className="grid w-full max-w-xs gap-3">
      <SlideButton tone="success" resetAfter={1500}>Slide to accept the order</SlideButton>
      <SlideButton tone="mono" resetAfter={1500}>Slide to unlock</SlideButton>
      <SlideButton size="md" resetAfter={1500}>Slide to check in</SlideButton>
    </div>
  );
}
