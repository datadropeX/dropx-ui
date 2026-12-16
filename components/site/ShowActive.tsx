'use client';

import * as React from 'react';

/** Put inside a scrolling nav: brings the current link into view without moving the page. */
export function ShowActive() {
  const ref = React.useRef<HTMLSpanElement>(null);
  React.useEffect(() => {
    const nav = ref.current?.parentElement;
    const link = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !link) return;
    const offset = link.getBoundingClientRect().top - nav.getBoundingClientRect().top;
    if (offset > nav.clientHeight - 48) nav.scrollTop += offset - nav.clientHeight / 2;
  }, []);
  return <span ref={ref} hidden />;
}
