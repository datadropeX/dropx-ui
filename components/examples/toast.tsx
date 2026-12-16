'use client';

import { Button } from '@/registry/dropx/ui/button';
import { toast } from '@/registry/dropx/ui/toast';

/** Looks: Set look on one toast, or on Toaster to change them all. */
export function ToastLooks() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="outline" onClick={() => toast.success('Order placed', 'The receipt is in your email.')}>Card</Button>
      <Button variant="outline" onClick={() => toast({ title: 'Draft saved', description: 'A minute ago', look: 'glass' })}>Glass</Button>
      <Button variant="outline" onClick={() => toast({ title: 'Payment received', variant: 'success', look: 'solid' })}>Solid</Button>
      <Button variant="outline" onClick={() => toast({ title: 'Link copied', variant: 'success', look: 'pill' })}>Pill</Button>
    </div>
  );
}

/** Loading, then done: toast.promise turns one toast into the result. No second toast. */
export function ToastLoading() {
  function publish() {
    const work = new Promise<string>((resolve) => setTimeout(() => resolve('Organic honey'), 1800));
    toast.promise(work, {
      loading: 'Publishing your product',
      success: (name) => `${name} is live`,
      error: 'Could not publish. Try again.',
    });
  }

  return <Button variant="brand" onClick={publish}>Publish product</Button>;
}

/** Time left: timer draws a line that runs out. It waits while the pointer is on the toast. */
export function ToastTimer() {
  return (
    <Button
      variant="outline"
      onClick={() => toast({ title: 'Order cancelled', timer: true, duration: 6000, action: { label: 'Undo', onClick: () => toast('Order is back') } })}
    >
      Cancel order
    </Button>
  );
}

/** Types: Pass a string for a plain note, or use the short forms. */
export function ToastTypes() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="outline" onClick={() => toast('Link copied')}>Plain</Button>
      <Button variant="outline" onClick={() => toast.success('Order placed', 'The receipt is in your email.')}>Success</Button>
      <Button variant="outline" onClick={() => toast({ title: 'Only 3 jars left', variant: 'warning' })}>Warning</Button>
      <Button variant="outline" onClick={() => toast.error('Upload failed', 'Use a photo under 5 MB.')}>Error</Button>
    </div>
  );
}

/** Undo: Let people take an action back instead of asking them first. */
export function ToastUndo() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast({
          title: 'Order archived',
          action: { label: 'Undo', onClick: () => toast('Order is back in your list') },
        })
      }
    >
      Archive order
    </Button>
  );
}

/** Update when done: toast returns an id. Use it to close one and show the next. */
export function ToastPromise() {
  function save() {
    const id = toast({ title: 'Saving changes', duration: 60_000 });
    setTimeout(() => {
      toast.dismiss(id);
      toast.success('Changes saved');
    }, 1500);
  }

  return (
    <Button variant="outline" onClick={save}>
      Save changes
    </Button>
  );
}
