import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'ZANKAI, web design and development studio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const logo = (await readFile(join(process.cwd(), 'public/img/logo-white.png'))).toString('base64');
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', background: '#000', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 48 }}>
      <img src={`data:image/png;base64,${logo}`} width={700} height={151} alt="" />
      <div style={{ fontSize: 36, color: '#cfcfcf' }}>Web design and development, Tacloban, Philippines</div>
    </div>,
    size,
  );
}
