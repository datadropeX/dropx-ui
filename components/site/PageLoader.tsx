import { loaderHtml, loaderScript } from '@/lib/loader';
import { RouteLoader } from './RouteLoader';

/**
 * The pixel logo that covers a page while it opens. A small script in the HTML draws it, so it
 * shows before React starts, and CSS takes it away even if the script fails (globals.css).
 */
export function PageLoader() {
  return (
    <>
      <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: `${loaderHtml}<script>${loaderScript}</script>` }} />
      <RouteLoader />
    </>
  );
}
