import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import { CookieNotice } from '@/components/site/CookieNotice';
import { PageLoader } from '@/components/site/PageLoader';

/** Header and footer stay mounted between pages. Block previews live outside this group, so they get neither. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageLoader />
      <Header />
      {children}
      <Footer />
      <CookieNotice />
    </>
  );
}
