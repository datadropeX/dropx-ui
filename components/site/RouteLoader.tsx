'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';

/** Shows the pixel loader for a link inside the site, but only when the next page is slow to come. */
export function RouteLoader() {
  const pathname = usePathname();
  const timers = React.useRef<number[]>([]);

  const done = React.useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    window.dxLoader?.hide();
  }, []);

  React.useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element).closest?.('a');
      if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.origin !== location.origin || link.pathname === location.pathname || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
      timers.current.forEach(clearTimeout);
      // Never leave it up for good: after 8 seconds the page comes back.
      timers.current = [window.setTimeout(() => window.dxLoader?.show(), 300), window.setTimeout(done, 8000)];
    }
    document.addEventListener('click', onClick, true);
    window.addEventListener('pageshow', done);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('pageshow', done);
    };
  }, [done]);

  // The first run is the page opening; the script hides that one by itself.
  const first = React.useRef(true);
  React.useEffect(() => {
    if (!first.current) done();
    first.current = false;
  }, [pathname, done]);

  return null;
}
