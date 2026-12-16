import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import { GeistMono } from 'geist/font/mono';
import { TooltipProvider } from '@/registry/dropx/ui/tooltip';
import { Toaster } from '@/registry/dropx/ui/toast';
import { PixelTrail } from '@/components/site/PixelTrail';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://ui.datadropx.net'),
  title: { default: 'DropX UI: free React components with soft 3D depth', template: '%s | DropX UI' },
  description:
    'Free MIT React components by DataDropX. Soft 3D depth, glass, smooth motion and matching DropX Icons. Copy them into your project with the shadcn CLI.',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0c0f' },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('dxui-theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.classList.toggle('dark',t==='dark')}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={GeistMono.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster />
        <PixelTrail />
      </body>
    </html>
  );
}
