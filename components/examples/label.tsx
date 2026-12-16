'use client';

import { Input } from '@/registry/dropx/ui/input';
import { Label } from '@/registry/dropx/ui/label';
import { Switch } from '@/registry/dropx/ui/switch';

/** Linked by id: Match htmlFor with the id of the field. Clicking the label focuses it. */
export function LabelById() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="city">City</Label>
      <Input id="city" placeholder="Sylhet" />
    </div>
  );
}

/** Around a control: Switches, checkboxes and radios can sit inside the label. No id needed. */
export function LabelAround() {
  return (
    <Label>
      <Switch defaultChecked /> Show price with VAT
    </Label>
  );
}

/** Optional field: Mark the optional ones in words instead of starring the required ones. */
export function LabelOptional() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="company" className="justify-between">
        Company <span className="font-normal text-muted-foreground">Optional</span>
      </Label>
      <Input id="company" />
    </div>
  );
}

/** Required mark and hint: The mark is only for the eye, so set required on the field too. hint can hold a link. */
export function LabelHint() {
  return (
    <div className="grid w-full max-w-xs gap-5">
      <div className="grid gap-2">
        <Label htmlFor="label-email" required>Email</Label>
        <Input id="label-email" type="email" required placeholder="name@shop.com" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="label-vat" hint="Optional">VAT number</Label>
        <Input id="label-vat" placeholder="13 digits" />
      </div>
    </div>
  );
}

/** Sizes: Match the size of the field below it. */
export function LabelSizes() {
  return (
    <div className="grid justify-items-center gap-4">
      <Label size="sm">Small label</Label>
      <Label>Medium label</Label>
      <Label size="lg">Large label</Label>
    </div>
  );
}
