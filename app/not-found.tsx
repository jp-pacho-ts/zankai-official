import './styles/site.css';

export const metadata = { title: 'Page not found | ZANKAI' };

export default function NotFound() {
  return (
    <main style={{ minHeight: '100svh', display: 'grid', placeContent: 'center', gap: 28, padding: '0 6vw', background: '#000', color: '#fff' }}>
      <img src="/img/logo-white.png" alt="ZANKAI" style={{ width: 'min(220px,50vw)' }} />
      <h1 className="serif" style={{ fontSize: 'clamp(3rem,10vw,8rem)' }}>Page not found.</h1>
      <p>This page doesn&apos;t exist or has moved.</p>
      <a className="btn" href="/" style={{ justifySelf: 'start', background: '#fff', color: '#000', borderColor: '#fff' }}>Back to home</a>
    </main>
  );
}
