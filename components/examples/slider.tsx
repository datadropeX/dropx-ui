'use client';

import * as React from 'react';
import { Slider } from '@/registry/dropx/ui/slider';

/** Variants and sizes: bar has a thin grip on a thick track, like the volume on a phone. */
export function SliderVariants() {
  return (
    <div className="grid w-full max-w-sm gap-7">
      <Slider size="sm" variant="mono" aria-label="Small" defaultValue={[30]} />
      <Slider aria-label="Medium" defaultValue={[45]} />
      <Slider size="lg" variant="success" aria-label="Large" defaultValue={[60]} />
      <Slider size="bar" aria-label="Bar" defaultValue={[70]} />
    </div>
  );
}

/** Marks: Words under the track. The ones already passed turn dark. */
export function SliderMarks() {
  return (
    <div className="w-full max-w-sm">
      <Slider
        aria-label="Team size"
        defaultValue={[10]}
        max={30}
        step={10}
        marks={[
          { value: 0, label: 'Solo' },
          { value: 10, label: '10' },
          { value: 20, label: '20' },
          { value: 30, label: '30+' },
        ]}
      />
    </div>
  );
}

/** One thumb: The value is always a list, even with a single number in it. */
export function SliderSingle() {
  const [volume, setVolume] = React.useState([60]);

  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="flex justify-between text-sm">
        <span className="font-medium">Volume</span>
        <span className="text-muted-foreground tabular-nums">{volume[0]}%</span>
      </div>
      <Slider aria-label="Volume" value={volume} onValueChange={setVolume} />
    </div>
  );
}

/** Steps: step sets the jump. format writes the text in the bubble. */
export function SliderSteps() {
  return (
    <Slider
      aria-label="Discount"
      className="max-w-sm"
      defaultValue={[15]}
      max={50}
      step={5}
      showValue
      format={(value) => `${value}% off`}
    />
  );
}

/** Vertical: Give it a height. */
export function SliderVertical() {
  return (
    <div className="flex h-44 gap-10">
      <Slider aria-label="Bass" orientation="vertical" defaultValue={[70]} />
      <Slider aria-label="Mid" orientation="vertical" defaultValue={[45]} />
      <Slider aria-label="Treble" orientation="vertical" defaultValue={[60]} />
    </div>
  );
}

/** Disabled: Shows the value without letting it move. */
export function SliderDisabled() {
  return <Slider aria-label="Storage used" className="max-w-sm" defaultValue={[35]} disabled />;
}
