/* Generated from the original static markup; edit freely. Text comes from content/ (edit it at /keystatic). */
import { settings, sorted } from '@/app/content';
import ContactLinks from './ContactLinks';

export default async function ServicesBody() {
  const [s, services, packages] = await Promise.all([settings(), sorted('services'), sorted('packages')]);
  return (
    <>

<div id="pt" aria-hidden="true"><img src="/img/logo-white.png" alt="" /></div><div id="cur" aria-hidden="true"><b></b></div>
<header><a href="/" className="wm"><img src="/img/logo-white.png" alt="ZANKAI home" /></a>
<button id="mb" className="mag" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span className="ln a"><i></i></span><span className="ln b"><i></i></span></button><i id="prog"></i></header>
<nav id="menu" aria-label="Main"><ul><li><span className="mask"><a href="/">Home</a></span></li><li><span className="mask"><a href="/work">Work</a></span></li><li><span className="mask"><a href="/services" aria-current="page">Services</a></span></li><li><span className="mask"><a href="/about">About</a></span></li><li><span className="mask"><a href="/contact">Contact</a></span></li></ul>
<div className="mfoot lab"><span>Independent web design and development studio</span><span>{s.location}, <span className="clk"></span></span><a className="btn" href="/contact">Start a project</a></div></nav>
<main>
<section className="hero" id="top"><canvas id="lq" aria-hidden="true"></canvas>
<div className="meta lab"><span>Services</span><span>{s.location}, <span className="clk"></span></span><span>Working with clients anywhere</span></div>
<h1 className="serif"><span className="mask"><span>What I can</span></span><span className="mask r"><span>build for</span></span><span className="mask"><span>your business.</span></span></h1>
<div className="hb"><p className="up">Design, development and support, all from one person. Pick what you need, or just describe the problem and I'll suggest the right mix.</p><a className="btn up" href="/contact">Start a project</a></div></section>
<nav className="jump stag" aria-label="Services on this page">{services.map(({ slug, entry: v }) => <a key={slug} href={'#' + slug}><span>Service</span>{v.title}</a>)}</nav>
{services.map(({ slug, entry: v }, i) => <section key={slug} className={i % 2 ? 'svx inv open' : 'svx'} id={slug}>
<div className="svh"><h2 className="serif split">{v.title}</h2><p className="lead rise">{v.summary}<br /><a className="tl" href="/contact">Start a {v.title.toLowerCase()} project</a></p></div>
<div className="svg"><div><h3 className="lab mut">What's included</h3><ul className="ls stag">{v.included.map((x, j) => <li key={j}>{x}</li>)}</ul></div><div><h3 className="lab mut">Good for</h3><ul className="ls stag">{v.goodFor.map((x, j) => <li key={j}>{x}</li>)}</ul></div>
<div><h3 className="lab mut">What you get</h3><div className="chips stag">{v.youGet.map((x, j) => <span key={j}>{x}</span>)}</div><h3 className="lab mut" style={{ marginTop: '5vh' }}>Starting price and timeline</h3><ul className="ls">{v.startingPrice && <li>From {v.startingPrice}</li>}{v.timeline && <li>{v.timeline}</li>}</ul></div></div>
<div className="bigw" aria-hidden="true"><span>{v.title}</span><span>{v.title}</span><span>{v.title}</span></div></section>)}
<section className={services.length % 2 ? 'svx inv open' : 'svx'} id="pricing">
<div className="svh"><h2 className="serif split">Starting prices</h2><p className="lead rise">Every project gets a fixed quote in its plan before any work starts. These are where prices begin.<br /><a className="tl" href="/contact">Get a quote</a></p></div>
<div className="svg">{packages.map(({ slug, entry: p }) => <div key={slug}><h3 className="lab mut">{p.name}{p.featured && ', most popular'}</h3><ul className="ls stag"><li><b>{p.price}</b></li>{p.included.map((x, j) => <li key={j}>{x}</li>)}<li>{p.timeline}</li></ul></div>)}</div></section>
<section className="cta"><span className="lab">Not sure what you need?</span><h2 className="serif split">Describe the problem. I'll suggest the fix.</h2><a className="btn" href="/contact">Start a project</a></section>
</main>
<footer className="sf"><a className="big" href="/contact">Let's build it.</a>
<div className="sfg"><img src="/img/logo-white.png" alt="ZANKAI" /><nav className="lab" aria-label="Footer"><a href="/" data-roll>Home</a><a href="/work" data-roll>Work</a><a href="/services" data-roll>Services</a><a href="/about" data-roll>About</a><a href="/contact" data-roll>Contact</a></nav>
<div className="lab">{s.location}<br /><span className="clk"></span> local time<ContactLinks s={s} roll br /></div><div className="lab"><a href="#top" data-roll>Back to top</a></div></div></footer>

    </>
  );
}
