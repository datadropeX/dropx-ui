'use client';

import { ArrowRight, Cart, Heart } from 'dropx-icons/react';
import { MotionButton } from '@/registry/dropx/ui/motion-button';

/** All five effects: Move over them, then press. ripple and spark answer the press, the others answer the hover. */
export function MotionButtonEffects() {
  return (
    <div className="flex max-w-lg flex-wrap items-center justify-center gap-3">
      <MotionButton effect="ripple">Ripple</MotionButton>
      <MotionButton effect="fill" variant="outline">Fill</MotionButton>
      <MotionButton effect="magnet" variant="brand">Magnet</MotionButton>
      <MotionButton effect="roll" variant="soft">Roll over me</MotionButton>
      <MotionButton effect="spark" variant="outline">Spark</MotionButton>
    </div>
  );
}

/** Flood from the edge: fill starts where the pointer comes in and leaves where it goes out. */
export function MotionButtonFill() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <MotionButton effect="fill" variant="outline" size="xl" shape="pill">Open a shop <ArrowRight /></MotionButton>
      <MotionButton effect="fill" variant="default" size="xl" shape="pill">See prices</MotionButton>
    </div>
  );
}

/** Pulled to the pointer: magnet moves the button and its label by different amounts. pull sets how far. */
export function MotionButtonMagnet() {
  return (
    <div className="flex items-center gap-8">
      <MotionButton effect="magnet" pull={16} size="xl" variant="brand">Come closer</MotionButton>
      <MotionButton effect="magnet" pull={16} size="icon-lg" shape="pill" variant="outline" aria-label="Open cart"><Cart /></MotionButton>
    </div>
  );
}

/** A small party: spark throws light from where you press. Good for a like or a save. */
export function MotionButtonSpark() {
  return (
    <div className="flex items-center gap-4 py-6">
      <MotionButton effect="spark" size="icon-lg" shape="pill" variant="outline" aria-label="Like"><Heart className="text-destructive!" variant="solid" /></MotionButton>
      <MotionButton effect="spark" variant="brand" size="lg">Claim the offer</MotionButton>
    </div>
  );
}
