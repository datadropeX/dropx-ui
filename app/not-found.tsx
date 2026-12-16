import Link from 'next/link';
import { ArrowRight } from 'dropx-icons/react';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import { Button } from '@/registry/dropx/ui/button';

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="wrap grid min-h-[60vh] content-center justify-items-center py-24 text-center">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">This page is not here</h1>
        <p className="mt-4 max-w-md text-lg text-muted-foreground">It may have a new name. Search with the button at the top, or start from one of these.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild><Link href="/components/">All components <ArrowRight /></Link></Button>
          <Button asChild variant="outline"><Link href="/blocks/">All blocks</Link></Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
