/* Generated from the original static markup; edit freely. Text comes from content/ (edit it at /keystatic). */
import { reader, settings } from '@/app/content';
import ContactLinks from './ContactLinks';

export default async function AboutBody() {
  const [s, a] = await Promise.all([settings(), reader.singletons.about.readOrThrow()]);
  return (
    <>

<div id="pt" aria-hidden="true"><img src="/img/logo-white.png" alt="" /></div><div id="cur" aria-hidden="true"><b></b></div>
<header><a href="/" className="wm"><img src="/img/logo-white.png" alt="ZANKAI home" /></a>
<button id="mb" className="mag" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span className="ln a"><i></i></span><span className="ln b"><i></i></span></button><i id="prog"></i></header>
<nav id="menu" aria-label="Main"><ul><li><span className="mask"><a href="/">Home</a></span></li><li><span className="mask"><a href="/work">Work</a></span></li><li><span className="mask"><a href="/services">Services</a></span></li><li><span className="mask"><a href="/about" aria-current="page">About</a></span></li><li><span className="mask"><a href="/contact">Contact</a></span></li></ul>
<div className="mfoot lab"><span>Independent web design and development studio</span><span>{s.location}, <span className="clk"></span></span><a className="btn" href="/contact">Start a project</a></div></nav>
<main>
<section className="hero" id="top"><canvas id="lq" aria-hidden="true"></canvas>
<div className="meta lab"><span>About</span><span>{s.location}, <span className="clk"></span></span><span>Founder and developer</span></div>
<h1 className="serif"><span className="mask"><span>Small studio,</span></span><span className="mask r"><span>one person,</span></span><span className="mask"><span>full attention.</span></span></h1>
<div className="hb"><p className="up">ZANKAI is a web design and development studio run by one person, its founder and developer. Your project gets my full attention from start to finish.</p><a className="btn up" href="/contact">Start a project</a></div></section>
<section className="sec story"><span className="lab">The story</span><p className="serif ink">{a.story}</p></section>
<section className="sec why"><span className="lab">Why ZANKAI</span><div><h2 className="serif split h2">One person. Every step. Delivered.</h2><p className="lead rise">Most businesses don't need an agency. They need someone who understands the goal, builds it properly and is still there after launch. That's ZANKAI: one founder-developer who plans, designs, builds and delivers your project, so nothing gets lost in a hand-off and nothing waits in a queue.<br /><a className="tl" href="/contact">Start a project</a></p></div></section>
<section className="sec me" id="me"><figure className="pt"><div className="pf"><img src={s.photo || "/img/me/center.jpg"} data-d="center" alt={s.founderName ? `Portrait of ${s.founderName}, founder of ZANKAI` : "Portrait of the founder of ZANKAI"} className="on" decoding="async" /><img src="/img/me/left.jpg" data-d="left" alt="" aria-hidden="true" className="" decoding="async" /><img src="/img/me/right.jpg" data-d="right" alt="" aria-hidden="true" className="" decoding="async" /><img src="/img/me/up.jpg" data-d="up" alt="" aria-hidden="true" className="" decoding="async" /><img src="/img/me/up-left.jpg" data-d="up-left" alt="" aria-hidden="true" className="" decoding="async" /><img src="/img/me/down.jpg" data-d="down" alt="" aria-hidden="true" className="" decoding="async" /><img src="/img/me/down-left.jpg" data-d="down-left" alt="" aria-hidden="true" className="" decoding="async" /><img src="/img/me/up-right.jpg" data-d="up-right" alt="" aria-hidden="true" className="" decoding="async" /><img src="/img/me/down-right.jpg" data-d="down-right" alt="" aria-hidden="true" className="" decoding="async" /></div>
<figcaption className="lab"><span>Fig. 1. The founder of ZANKAI</span><span className="mut hv">Move your cursor. I'll keep an eye on it.</span><span className="mut th">Touch the screen. I'll keep an eye on it.</span></figcaption></figure>
<div className="mt"><span className="lab">The person behind ZANKAI</span><h2 className="serif split">This is who you'll be working with.</h2>{s.founderName && <p className="lead rise"><b>{s.founderName}</b>{s.bio && <>. {s.bio}</>}</p>}<p className="lead rise">No account manager in between. When you message ZANKAI, I'm the one who reads it, plans your project and builds it.</p><a className="btn" href="/contact">Start a project with me</a></div></section>
<section className="sec inv open"><h2 className="serif split h2">How I work</h2><div className="prs">{a.howIWork.map((x, i) => <div key={i} className="pr" tabIndex={0}><h3>{x.title}</h3><p>{x.text}</p></div>)}</div></section>
<section className="sec"><h2 className="serif split h2">What you get when I deliver</h2><ol className="dv stag">{a.whatYouGet.map((x, i) => <li key={i}><b>{x.title}</b><span>{x.text}</span></li>)}</ol><a className="btn" href="/contact" style={{"marginTop":"6vh"}}>Start a project</a></section>
<section className="sec"><h2 className="serif split h2">What I work across</h2><div className="sk stag">{a.skills.map((x, i) => <span key={i}>{x}</span>)}</div></section>
<div className="mq" aria-hidden="true"><div><span>Design</span><span>Build</span><span>Launch</span><span>Support</span><span>Design</span><span>Build</span><span>Launch</span><span>Support</span></div></div>
<section className="sec place"><span className="lab">Based in</span><div className="big split">{s.location.split(",")[0]}</div><p className="rise">It's <b className="clk"></b> here right now. I work with clients anywhere, online.</p></section>
<section className="cta" style={{"paddingTop":"4vh"}}><h2 className="serif split">Let's work together.</h2><a className="btn" href="/contact">Start a project</a></section>
</main>
<footer className="sf"><a className="big" href="/contact">Let's build it.</a>
<div className="sfg"><img src="/img/logo-white.png" alt="ZANKAI" /><nav className="lab" aria-label="Footer"><a href="/" data-roll>Home</a><a href="/work" data-roll>Work</a><a href="/services" data-roll>Services</a><a href="/about" data-roll>About</a><a href="/contact" data-roll>Contact</a></nav>
<div className="lab">{s.location}<br /><span className="clk"></span> local time<ContactLinks s={s} roll br /></div><div className="lab"><a href="#top" data-roll>Back to top</a></div></div></footer>

    </>
  );
}
