import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { MARK } from '@/lib/loader';
import { getShares } from '@/lib/share';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getShares().map(({ name }) => ({ file: `${name}.png` }));
}

const font = (weight: string) => fs.readFileSync(path.join(process.cwd(), 'node_modules/geist/dist/fonts/geist-sans', `Geist-${weight}.ttf`));

/** The pixel logo of the home page as an SVG. */
const mark = (() => {
  const dots = MARK.split('|').flatMap((row, y) =>
    [...row].flatMap((part, x) => (part === '.' ? [] : [`<rect x="${x * 12}" y="${y * 12}" width="9" height="9" fill="${part === 't' ? ((x + y) % 2 ? '#8b5cf6' : '#5b6cff') : '#16171c'}"/>`])),
  );
  return `data:image/svg+xml;base64,${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="432" height="396" viewBox="0 0 432 396">${dots.join('')}</svg>`).toString('base64')}`;
})();

/** /og/button.png: the picture shown when a link to the page is shared. */
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const name = (await params).file.replace(/\.png$/, '');
  const share = getShares().find((item) => item.name === name);
  if (!share) return new Response('Not found', { status: 404 });
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '64px 72px', background: '#ffffff', color: '#16171c', fontFamily: 'Geist' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 580, height: '100%' }}>
          <div style={{ display: 'flex', fontSize: 34, fontWeight: 600, letterSpacing: -1 }}>DropX UI</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 28, color: '#3a46d9' }}>{share.label}</div>
            <div style={{ display: 'flex', marginTop: 14, fontSize: share.title.length > 18 ? 68 : 84, fontWeight: 600, lineHeight: 1.05, letterSpacing: -3 }}>{share.title}</div>
            <div style={{ display: 'block', marginTop: 24, fontSize: 30, lineHeight: 1.4, color: '#5c606b', lineClamp: 3 }}>{share.text}</div>
          </div>
          <div style={{ display: 'flex', fontSize: 28, color: '#5c606b' }}>ui.datadropx.net</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mark} width={432} height={396} alt="" />
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: 'Geist', data: font('Regular'), weight: 400 }, { name: 'Geist', data: font('SemiBold'), weight: 600 }] },
  );
}
