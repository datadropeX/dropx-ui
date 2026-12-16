'use client';

import * as React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/registry/dropx/ui/tabs';
import { CopyButton } from './CopyButton';

const GuideContext = React.createContext('');

/** Holds the rules and props once, so each example adds only its own code to the page. */
export function ExampleGuide({ guide, children }: { guide: string; children: React.ReactNode }) {
  return <GuideContext.Provider value={guide}>{children}</GuideContext.Provider>;
}

const panel = 'animate-none! outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring/40 data-[state=inactive]:hidden';

/** A live example and its code behind two tabs. Both stay mounted, so the example keeps its state. */
export function ExampleTabs({ title, note, code, preview, children }: { title: string; note: string; code: string; preview: React.ReactNode; children: React.ReactNode }) {
  const guide = React.useContext(GuideContext);
  return (
    <Tabs defaultValue="preview" className="mt-4 gap-0 overflow-hidden rounded-2xl border bg-card">
      <div className="flex items-center justify-between gap-3 border-b p-2">
        <TabsList size="sm" aria-label={`${title} example`}>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <div className="flex gap-1.5">
          <CopyButton ai label="Copy for AI" ariaLabel={`Copy for AI: ${title}`} value={`${guide}\n\nStart from this example, "${title}". ${note}\n\n\`\`\`tsx\n${code}\n\`\`\`\n`} />
          <CopyButton ariaLabel={`Copy code: ${title}`} value={code} />
        </div>
      </div>
      <TabsContent value="preview" forceMount className={panel}>{preview}</TabsContent>
      <TabsContent value="code" forceMount className={panel}>{children}</TabsContent>
    </Tabs>
  );
}
