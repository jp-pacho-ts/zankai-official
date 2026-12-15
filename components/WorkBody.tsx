/* Generated from the original static markup; edit freely. Text comes from content/ (edit it at /keystatic). */
import { Fragment } from 'react';
import { settings, sorted } from '@/app/content';
import ContactLinks from './ContactLinks';
import Testimonials from './Testimonials';

const fill = { width: '100%', height: '100%', objectFit: 'cover', display: 'block' } as const;

/* The interactive demos for the three sample projects, keyed by project slug. lib/work.js drives them by id.
   Any other project shows its screenshots in the same laptop and phone frames. */
const demos: Record<string, { screen: React.ReactNode; phone: React.ReactNode; preview: React.ReactNode }> = {
  northline: { screen: <><div className="sv"><p className="cap" hidden>Online store</p><div className="nv"><b>Northline</b><span>New</span><span>Bags</span><span>Caps</span><span id="cart" role="status">Cart (0)</span></div>
<div className="sh"><div><h4>Everyday carry, made to last.</h4><span className="mut">Sample store with made-up products</span><button className="s k" data-add="2400">Add the Orbit lamp, ₱2,400</button></div><div className="obj o1"></div></div>
<div className="pg"><div className="pi"><div className="obj o2"></div><div className="pm"><span>Field tote<br />₱1,450</span><button className="s" data-add="1450">Add</button></div></div>
<div className="pi"><div className="obj o3"></div><div className="pm"><span>Block wallet<br />₱890</span><button className="s" data-add="890">Add</button></div></div>
<div className="pi"><div className="obj o4"></div><div className="pm"><span>Loop strap<br />₱520</span><button className="s" data-add="520">Add</button></div></div>
<div className="pi"><div className="obj o5"></div><div className="pm"><span>Steel flask<br />₱980</span><button className="s" data-add="980">Add</button></div></div></div></div></>, phone: <><div className="ps"><h5>Orbit lamp</h5><div className="obj o1"></div><span>₱2,400</span><span className="s k" style={{"textAlign":"center"}}>Add to cart</span></div></>, preview: <><div><div className="obj o1"></div></div></> },
  lumen: { screen: <><div className="sv"><p className="cap" hidden>Booking system</p><div className="nv"><b>Lumen Café</b><span>Menu</span><span>Visit</span><span>Book a table</span></div>
<div className="bk"><div><h4>Book a table</h4><div className="cal" aria-label="Sample calendar"></div></div>
<div><span className="mut">Saturday, pick a time</span><div className="slots"><button className="s slot" aria-pressed="false">9:00 AM</button><button className="s slot" aria-pressed="false">11:30 AM</button><button className="s slot" aria-pressed="false">2:00 PM</button><button className="s slot" aria-pressed="false">6:30 PM</button></div>
<div className="sum"><span className="mut">Your booking</span><strong id="book" role="status">Saturday, no time picked</strong><span>2 guests</span></div></div></div></div></>, phone: <><div className="ps"><h5>Saturday</h5><div className="pl"><span>9:00 AM</span><span>11:30 AM</span><span>2:00 PM</span><span>6:30 PM</span></div><span className="mut">2 guests</span></div></>, preview: <><div className="mc"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></> },
  admin: { screen: <><div className="sv"><p className="cap" hidden>Dashboard</p><div className="db"><div className="side"><b>Northline</b><span className="on">Overview</span><span>Orders</span><span>Products</span><span>Customers</span></div>
<div className="dm"><div className="dh"><h4>Overview</h4><span><button className="s range" aria-pressed="true">This week</button> <button className="s range" aria-pressed="false">Last week</button></span></div>
<div className="kp"><div><span className="mut">Orders</span><strong id="tot">171</strong></div><div><span className="mut">Revenue</span><strong id="rev">₱182k</strong></div><div><span className="mut">New customers</span><strong id="cus">48</strong></div></div>
<div className="chart" role="img" aria-label="Sample daily orders chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div></div></>, phone: <><div className="ps"><h5>171 orders</h5><span className="mut">This week</span><div className="pbars"><i style={{"height":"30%"}}></i><i style={{"height":"45%"}}></i><i style={{"height":"36%"}}></i><i style={{"height":"58%"}}></i><i style={{"height":"72%"}}></i><i style={{"height":"100%"}}></i><i style={{"height":"66%"}}></i></div></div></>, preview: <><div className="mb"><i style={{"height":"35%"}}></i><i style={{"height":"52%"}}></i><i style={{"height":"44%"}}></i><i style={{"height":"70%"}}></i><i style={{"height":"86%"}}></i><i style={{"height":"100%"}}></i></div></> },
};

export default async function WorkBody() {
  const [s, projects] = await Promise.all([settings(), sorted('projects')]);
  return (
    <>

<div id="pt" aria-hidden="true"><img src="/img/logo-white.png" alt="" /></div><div id="cur" aria-hidden="true"><b></b></div>
<header><a href="/" className="wm"><img src="/img/logo-white.png" alt="ZANKAI home" /></a>
<button id="mb" className="mag" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span className="ln a"><i></i></span><span className="ln b"><i></i></span></button><i id="prog"></i></header>
<nav id="menu" aria-label="Main"><ul><li><span className="mask"><a href="/">Home</a></span></li><li><span className="mask"><a href="/work" aria-current="page">Work</a></span></li><li><span className="mask"><a href="/services">Services</a></span></li><li><span className="mask"><a href="/about">About</a></span></li><li><span className="mask"><a href="/contact">Contact</a></span></li></ul>
<div className="mfoot lab"><span>Independent web design and development studio</span><span>{s.location}, <span className="clk"></span></span><a className="btn" href="/contact">Start a project</a></div></nav>
<main>
<section className="hero" id="top"><canvas id="lq" aria-hidden="true"></canvas>
<div className="meta lab"><span>Sample projects</span><span>{s.location}, <span className="clk"></span></span><span>Invented brands and data</span></div>
<h1 className="serif"><span className="mask"><span>Work that</span></span><span className="mask r"><span>works on</span></span><span className="mask"><span>every screen.</span></span></h1>
<div className="hb"><p className="up">A look at what I can build for your business: an online store, a booking system and a dashboard. These are sample projects with invented brands and numbers, made to show the quality and detail you can expect.</p><a className="btn up" href="/contact">Start a project</a></div></section>
<section className="sec"><span className="lab">Projects</span><div className="idx" style={{"marginTop":"4vh"}}>
{projects.map(({ slug, entry: p }, i) => <a key={slug} className="row" href={'#' + slug} data-p={i}><span className="nm">{p.name}</span><span className="lab">{p.type}</span><span className="lab mut">{p.isSample ? 'Sample' : ''}</span></a>)}
<a className="row" href="/contact" data-p={projects.length}><span className="nm">Your business</span><span className="lab">Your project</span><span className="lab mut">Let's talk</span></a></div>
<div id="wpv" aria-hidden="true">{projects.map(({ slug, entry: p }) => <Fragment key={slug}>{demos[slug]?.preview ?? <div>{p.images[0] && <img src={p.images[0]} alt="" style={fill} />}</div>}</Fragment>)}<div style={{"background":"#000","display":"grid","placeItems":"center"}}><img src="/img/logo-white.png" alt="" style={{"width":"62%"}} /></div></div></section>
{projects.map(({ slug, entry: p }, i) => { const d = demos[slug]; return (
<section key={slug} className={i % 2 ? 'cs flip inv open' : 'cs'} id={slug} data-cursor={d ? 'Try it' : undefined}>
<div className="ci">{p.isSample && <span className="lab mut">Sample project with an invented brand</span>}<h2 className="serif split">{p.name}</h2><p className="lead rise">{p.brief}</p><dl className="facts stag"><div><dt className="lab mut">Type</dt><dd>{p.type}</dd></div><div><dt className="lab mut">Designed for</dt><dd>{p.designedFor}</dd></div><div><dt className="lab mut">Includes</dt><dd>{p.includes}</dd></div></dl><a className="tl rise" href="/contact">Start a project like this</a>{p.liveUrl && <><br /><a className="tl rise" href={p.liveUrl} target="_blank" rel="noopener">Visit the live site</a></>}</div>
<div className="cm"><div className="tilt"><div className="lap"><div className="lbar" aria-hidden="true"><i></i><i></i><i></i><span>{p.url}</span></div><div className="scr">{d ? d.screen : p.images[0] && <img src={p.images[0]} alt={`${p.name} on a laptop`} style={fill} />}
</div></div>
<div className="ph" aria-hidden="true"><div className="pscr">{d ? d.phone : (p.images[1] || p.images[0]) && <img src={p.images[1] || p.images[0]} alt="" style={fill} />}</div></div></div></div></section>); })}
<Testimonials work />
<div className="mq" aria-hidden="true"><div><span>Stores</span><span>Bookings</span><span>Dashboards</span><span>Websites</span><span>Stores</span><span>Bookings</span><span>Dashboards</span><span>Websites</span></div></div>
<section className="cta"><span className="lab">Like what you see?</span><h2 className="serif split">Your business could be next.</h2><a className="btn" href="/contact">Start a project</a></section>
</main>
<footer className="sf"><a className="big" href="/contact">Let's build it.</a>
<div className="sfg"><img src="/img/logo-white.png" alt="ZANKAI" /><nav className="lab" aria-label="Footer"><a href="/" data-roll>Home</a><a href="/work" data-roll>Work</a><a href="/services" data-roll>Services</a><a href="/about" data-roll>About</a><a href="/contact" data-roll>Contact</a></nav>
<div className="lab">{s.location}<br /><span className="clk"></span> local time<ContactLinks s={s} roll br /></div><div className="lab"><a href="#top" data-roll>Back to top</a></div></div></footer>

    </>
  );
}
