import type { Metadata } from 'next';
import { C, DocHead, P, Reference, Section } from '@/components/site/Doc';
import { CookieSettings } from '@/components/site/CookieNotice';
import { GA_ID } from '@/lib/analytics';
import { GITHUB_URL } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Privacy and cookies', description: 'What this site stores in your browser, what it counts, and how to turn counting off.', path: '/privacy/', picture: 'home' });

export default function PrivacyPage() {
  return (
    <main className="wrap pt-10 pb-24 sm:pt-14">
      <article className="mx-auto max-w-3xl">
        <DocHead title="Privacy and cookies">You can read, copy and install everything here without an account. This page lists all that is stored.</DocHead>

        <Section title="Kept in your browser">
          <P>These make the site remember your choices. They stay on your device and are never sent to us.</P>
          <Reference
            head={['Name', 'What it remembers']}
            rows={[
              [<C key="a">dxui-theme</C>, 'Light or dark mode'],
              [<C key="b">dxui-pm</C>, 'npm, pnpm, yarn or bun, for the commands'],
              [<C key="c">dxui-consent</C>, 'Your answer about counting visits'],
            ]}
          />
        </Section>

        <Section title="Visitor counts">
          {GA_ID ? (
            <>
              <P>If you say yes, Google Analytics counts your visit. It sets two cookies, <C>_ga</C> and <C>_ga_*</C>, that last up to two years and tell a returning visitor from a new one.</P>
              <P>It tells us which pages are opened, which component&apos;s code or install command is copied, which search result is opened, the country, and the kind of device. What you type in the search box is not sent. Ad features are off.</P>
              <P>If you say no, or have not answered, nothing from Google loads.</P>
            </>
          ) : (
            <P>Off. This site loads no analytics and sets no cookies.</P>
          )}
          <CookieSettings className="mt-5 h-10 rounded-lg border bg-card px-4 text-sm font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring" />
        </Section>

        <Section title="In your own project">
          <P>The components and blocks you install send nothing anywhere. They are plain code in your project.</P>
        </Section>

        <Section title="Questions">
          <P>Open an issue on <a href={`${GITHUB_URL}/issues`}>GitHub</a>.</P>
        </Section>
      </article>
    </main>
  );
}
