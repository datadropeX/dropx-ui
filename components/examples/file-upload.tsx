'use client';

import * as React from 'react';
import { Button } from '@/registry/dropx/ui/button';
import { FileUpload, type UploadItem } from '@/registry/dropx/ui/file-upload';

/** Stands in for your server. It counts up, then finishes. */
async function pretend(_file: File, { onProgress, signal }: { onProgress: (part: number) => void; signal: AbortSignal }) {
  for (let part = 0; part <= 1; part += 0.08) {
    if (signal.aborted) return;
    onProgress(part);
    await new Promise((done) => setTimeout(done, 110));
  }
}

/** With progress: upload gets each file and a way to say how far it is. Throw in it to show the retry button. */
export function FileUploadProgress() {
  return <FileUpload className="max-w-md" upload={pretend} accept="image/*,.pdf" />;
}

/** Pictures in tiles: For product photos. Each picture shows itself. */
export function FileUploadTiles() {
  return <FileUpload className="max-w-md" variant="tiles" title="Add photo" accept="image/*" maxFiles={6} upload={pretend} />;
}

/** One line: For a form. The files go along with it under the name you give. */
export function FileUploadRow() {
  const [items, setItems] = React.useState<UploadItem[]>([]);

  return (
    <form className="grid w-full max-w-md gap-3" onSubmit={(event) => event.preventDefault()}>
      <FileUpload variant="row" title="Attach your CV" name="cv" accept=".pdf,.docx" maxFiles={1} maxSize={4} onItemsChange={setItems} />
      <Button type="submit" disabled={!items.length}>Send</Button>
    </form>
  );
}
