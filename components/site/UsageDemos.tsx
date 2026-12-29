'use client';

import * as React from 'react';
import { Button } from '@/registry/dropx/ui/button';
import { Input } from '@/registry/dropx/ui/input';
import { Label } from '@/registry/dropx/ui/label';
import { NumberInput } from '@/registry/dropx/ui/number-input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/registry/dropx/ui/select';
import { toast } from '@/registry/dropx/ui/toast';

/** The order button from the Usage page, with a pretend server. */
export function PlaceOrderDemo() {
  const [saving, setSaving] = React.useState(false);
  const [works, setWorks] = React.useState(true);
  async function place() {
    setSaving(true);
    await new Promise((done) => setTimeout(done, 1100));
    setSaving(false);
    if (works) toast.success('Order placed', 'We sent the receipt to your email.');
    else toast.error('Order not placed', 'Check your connection and try again.');
    setWorks(!works);
  }
  return (
    <div className="grid justify-items-center gap-3">
      <Button variant="brand" loading={saving} onClick={place}>Place order</Button>
      <p className="text-sm text-muted-foreground">Next press {works ? 'works' : 'fails'}</p>
    </div>
  );
}

export function FieldsDemo() {
  const [area, setArea] = React.useState('london');
  const [quantity, setQuantity] = React.useState(1);
  return (
    <div className="grid w-full max-w-sm gap-5">
      <div className="grid gap-2"><Label htmlFor="use-phone">Phone</Label><Input id="use-phone" type="tel" placeholder="020 7946 0142" /></div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="use-area">Area</Label>
          <Select value={area} onValueChange={setArea}>
            <SelectTrigger id="use-area"><SelectValue placeholder="Pick an area" /></SelectTrigger>
            <SelectContent><SelectItem value="london">London</SelectItem><SelectItem value="manchester">Manchester</SelectItem></SelectContent>
          </Select>
        </div>
        <div className="grid gap-2"><Label>Jars</Label><NumberInput aria-label="Jars" value={quantity} onValueChange={setQuantity} min={1} max={10} /></div>
      </div>
      <p className="rounded-lg bg-muted px-3 py-2 font-mono text-[13px] text-muted-foreground">area = &quot;{area}&quot;, quantity = {quantity}</p>
    </div>
  );
}
