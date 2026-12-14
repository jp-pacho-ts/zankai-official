import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: 'ZANKAI | Web design and development',
  description: 'ZANKAI is a web design and development studio run by one developer in Tacloban, Philippines.',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks the page as scripted before first paint, so the loader and curtain show immediately (as in the static site). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
