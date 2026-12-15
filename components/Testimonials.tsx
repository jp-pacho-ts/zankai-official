import { reader } from '@/app/content';

const photo = { width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', display: 'block', marginBottom: 14 } as const;

/* Client quotes. Renders nothing until a testimonial is added in /keystatic.
   Home reuses the comparison rows (.cmp/.cr); the inner pages use .sec with lead text. */
export default async function Testimonials({ work }: { work?: boolean }) {
  const list = await reader.collections.testimonials.all();
  if (!list.length) return null;
  const href = (p: string | null) => p && (work ? '#' : '/work#') + p;
  if (!work) return (
    <section className="cmp" id="testimonials"><h2 className="serif split">What clients say</h2><div>
      {list.map(({ slug, entry: t }) => <div key={slug} className="cr">
        <span className="q">{t.photo && <img src={t.photo} alt="" style={photo} />}{t.name}<br /><span className="o">{t.business}</span>{href(t.project) && <><br /><a className="o" href={href(t.project)!}>See the project</a></>}</span>
        <span className="z" style={{ gridColumn: 'span 2' }}>“{t.quote}”</span></div>)}
    </div></section>
  );
  return (
    <section className="sec" id="testimonials"><span className="lab">What clients say</span>
      {list.map(({ slug, entry: t }) => <figure key={slug} className="rise" style={{ marginTop: '6vh' }}>
        {t.photo && <img src={t.photo} alt="" style={photo} />}
        <blockquote className="lead">“{t.quote}”</blockquote>
        <figcaption className="lab mut" style={{ marginTop: 14 }}>{t.name}{t.business && `, ${t.business}`}{href(t.project) && <>, <a href={href(t.project)!}>see the project</a></>}</figcaption></figure>)}
    </section>
  );
}
