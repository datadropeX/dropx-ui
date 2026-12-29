'use client';

import { Globe } from '@/registry/dropx/ui/globe';

/** Deliveries: arcs draws light between two places. Drag the globe to turn it. */
export function GlobeDeliveries() {
  const home = { lat: 51.5, lng: -0.12 };
  const cities = [
    { lat: 25.2, lng: 55.3, label: 'Dubai' },
    { lat: 51.5, lng: -0.1, label: 'London' },
    { lat: 1.35, lng: 103.8, label: 'Singapore' },
    { lat: 35.7, lng: 139.7, label: 'Tokyo' },
  ];
  return (
    <Globe
      aria-label="Globe with parcels going from London to Dubai, New York, Singapore and Tokyo"
      center={{ lat: 22, lng: 84 }}
      speed={4}
      markers={[{ ...home, label: 'London', size: 5 }, ...cities]}
      arcs={cities.map((city) => ({ from: home, to: city }))}
    />
  );
}

/** Night: A dark planet with a glow. It looks the same in light and dark mode. */
export function GlobeNight() {
  return <Globe variant="night" density="lg" center={{ lat: 18, lng: 20 }} aria-label="Globe at night" className="max-w-sm" />;
}

/** Clear: See through to the far side. Use it behind a headline. */
export function GlobeClear() {
  return (
    <div className="relative grid w-full place-items-center">
      <Globe variant="clear" speed={14} density="sm" aria-label="See-through globe" className="max-w-sm opacity-45" />
      <p className="pointer-events-none absolute text-center text-3xl font-semibold tracking-tight">Sell to<br />anywhere</p>
    </div>
  );
}

/** Held still: speed={0} with a center shows one place. draggable={false} locks it. */
export function GlobeStill() {
  return <Globe speed={0} draggable={false} center={{ lat: 24, lng: 90 }} markers={[{ lat: 23.8, lng: 90.4, label: 'We ship from here' }]} aria-label="Globe showing London" className="max-w-xs" />;
}
