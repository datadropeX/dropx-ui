'use client';

import * as React from 'react';
import { Success } from 'dropx-icons/react';
import { Button } from '@/registry/dropx/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogTitle,
  DialogTrigger,
} from '@/registry/dropx/ui/dialog';
import { Input } from '@/registry/dropx/ui/input';
import { Label } from '@/registry/dropx/ui/label';

/** Variants: bezel and beam frame a big moment. glass lets the page show through. */
export function DialogVariants() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {(['default', 'bezel', 'glass', 'beam'] as const).map((variant) => (
        <Dialog key={variant}>
          <DialogTrigger asChild><Button variant="outline">{variant}</Button></DialogTrigger>
          <DialogContent variant={variant}>
            <DialogHeader>
              <DialogIcon tone="success"><Success /></DialogIcon>
              <DialogTitle>Your shop is live</DialogTitle>
              <DialogDescription>Share the link and take your first order.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild><Button variant="brand">Open my shop</Button></DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}

/** Sizes and position: sm for a question, xl and full for real work. position="top" suits search. */
export function DialogSizes() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {(['sm', 'md', 'lg', 'xl', 'full'] as const).map((size) => (
        <Dialog key={size}>
          <DialogTrigger asChild><Button variant="outline">{size}</Button></DialogTrigger>
          <DialogContent size={size}>
            <DialogHeader>
              <DialogTitle>Size {size}</DialogTitle>
              <DialogDescription>On a phone every size fits the screen.</DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      ))}
      <Dialog>
        <DialogTrigger asChild><Button variant="outline">top</Button></DialogTrigger>
        <DialogContent position="top" size="lg" showClose={false}>
          <DialogTitle className="sr-only">Search</DialogTitle>
          <DialogDescription className="sr-only">Find a product or an order</DialogDescription>
          <Input variant="underline" size="lg" aria-label="Search" placeholder="Find a product or an order" />
        </DialogContent>
      </Dialog>
    </div>
  );
}

/** With a form: Control open yourself, so the dialog closes only after the save works. */
export function DialogForm() {
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState('Nusrat Jahan');

  return (
    <div className="grid justify-items-center gap-3">
      <p className="text-sm text-muted-foreground">{name}</p>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">Edit name</Button>
        </DialogTrigger>
        <DialogContent>
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              setName(String(new FormData(event.currentTarget).get('name')));
              setOpen(false);
            }}
          >
            <DialogHeader>
              <DialogTitle>Edit your name</DialogTitle>
              <DialogDescription>It shows on receipts and parcels.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-2">
              <Label htmlFor="dialog-name">Name</Label>
              <Input id="dialog-name" name="name" defaultValue={name} required />
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save name</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/** Long content: Let the middle scroll so the buttons stay in view. */
export function DialogScroll() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Read the return policy</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Return policy</DialogTitle>
          <DialogDescription>Last changed in December.</DialogDescription>
        </DialogHeader>
        <div className="grid max-h-60 gap-3 overflow-y-auto text-sm leading-relaxed" tabIndex={0}>
          {Array.from({ length: 8 }, (_, i) => (
            <p key={i}>{i + 1}. You can return an unopened item within 7 days. Keep the receipt and the box it came in.</p>
          ))}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Got it</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** Without the cross: Set showClose to false when people must choose. Esc still closes it. */
export function DialogNoCross() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Leave page</Button>
      </DialogTrigger>
      <DialogContent showClose={false}>
        <DialogHeader>
          <DialogTitle>Leave without saving?</DialogTitle>
          <DialogDescription>Your changes to this product will be lost.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild><Button variant="outline">Keep editing</Button></DialogClose>
          <DialogClose asChild><Button variant="destructive">Leave</Button></DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
