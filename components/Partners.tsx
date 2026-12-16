import { sorted } from '@/app/content';

/* Past clients, shown as partners on the home page. Invites the first one until it is added in /keystatic.
   .cmp and .cr bring the sticky heading, the lines and the reveal (lib/home.js). */
export default async function Partners() {
  const list = await sorted('partners');
  if (!list.length) return (
    <section className="cmp" id="partners"><h2 className="serif split">Partners</h2><div>
      <div className="cr ptn">Every client becomes a partner. After launch, your business gets featured here. Yours could be the first.</div>
      <a className="btn mag" href="#contact">Start a project</a>
    </div></section>
  );
  return (
    <section className="cmp" id="partners"><h2 className="serif split">Partners</h2><ul className="pts">
      {list.map(({ slug, entry: p }) => {
        const mark = p.logo ? <img src={p.logo} alt={p.name} loading="lazy" decoding="async" /> : p.name;
        return <li key={slug} className="cr">{p.url ? <a href={p.url} target="_blank" rel="noopener">{mark}</a> : mark}</li>;
      })}
    </ul></section>
  );
}
