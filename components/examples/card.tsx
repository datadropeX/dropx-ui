'use client';

import { Button } from '@/registry/dropx/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/registry/dropx/ui/card';
import { Input } from '@/registry/dropx/ui/input';
import { Label } from '@/registry/dropx/ui/label';
import { Switch } from '@/registry/dropx/ui/switch';

/** Variants: From a flat panel to one that floats. bezel has a machined frame. beam is for one card per view. */
export function CardVariants() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-2 gap-6 sm:grid-cols-3">
      {(['default', 'raised', 'bezel', 'beam', 'brand', 'glass', 'inset', 'flat', 'outline'] as const).map((variant) => (
        <Card key={variant} variant={variant} className="px-5 py-8 text-center text-sm font-medium">
          {variant}
        </Card>
      ))}
    </div>
  );
}

/** Follows the pointer: spotlight puts a soft light under the pointer. interactive lifts the card, so use it on links. */
export function CardSpotlight() {
  return (
    <div className="grid w-full max-w-xl gap-5 sm:grid-cols-2">
      <Card spotlight interactive>
        <CardHeader>
          <CardTitle>Storefront</CardTitle>
          <CardDescription>Your shop, ready in a day.</CardDescription>
        </CardHeader>
        <CardContent className="text-2xl font-semibold">৳ 990</CardContent>
      </Card>
      <Card spotlight interactive>
        <CardHeader>
          <CardTitle>Point of sale</CardTitle>
          <CardDescription>Sell at the counter too.</CardDescription>
        </CardHeader>
        <CardContent className="text-2xl font-semibold">৳ 1,490</CardContent>
      </Card>
    </div>
  );
}

/** Sizes: The padding of the header, content and footer follows along. */
export function CardSizes() {
  return (
    <div className="grid w-full max-w-2xl items-start gap-5 sm:grid-cols-3">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Card key={size} size={size}>
          <CardHeader>
            <CardTitle>Orders</CardTitle>
            <CardDescription>size {size}</CardDescription>
          </CardHeader>
          <CardContent className="text-2xl font-semibold tabular-nums">184</CardContent>
        </Card>
      ))}
    </div>
  );
}

/** Form in a card: The footer keeps the button apart from the fields. */
export function CardForm() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Delivery address</CardTitle>
        <CardDescription>We only use it for this order.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="card-area">Area</Label>
          <Input id="card-area" placeholder="Dhanmondi" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="card-road">Road and house</Label>
          <Input id="card-road" placeholder="Road 7, house 12" />
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="brand" className="w-full">Save address</Button>
      </CardFooter>
    </Card>
  );
}

/** Action in the corner: CardAction sits at the top right of the header. */
export function CardWithAction() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Express delivery</CardTitle>
        <CardDescription>Offer same day delivery inside Dhaka.</CardDescription>
        <CardAction>
          <Switch aria-label="Express delivery" defaultChecked />
        </CardAction>
      </CardHeader>
    </Card>
  );
}
