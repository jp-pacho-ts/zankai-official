/* Generated from the original static markup; edit freely. Text comes from content/ (edit it at /keystatic). */
import { reader, settings, sorted } from '@/app/content';
import ContactLinks from './ContactLinks';
import Partners from './Partners';
import Testimonials from './Testimonials';

export default async function HomeBody() {
  const [s, h, packages, faq] = await Promise.all([settings(), reader.singletons.home.readOrThrow(), sorted('packages'), sorted('faq')]);
  return (
    <>

<div id="load" aria-hidden="true"><div className="lw"><img src="/img/logo-white.png" alt="" /></div><span className="lab t">ZANKAI, web design and development</span><span className="n">0</span></div>
<div id="cur" aria-hidden="true"><b></b></div><div id="pt" aria-hidden="true" style={{"position":"fixed","inset":"0","zIndex":"70","background":"#000","pointerEvents":"none","clipPath":"inset(100% 0 0 0)"}}></div>
<header><a href="#top" className="wm"><img src="/img/logo-white.png" alt="ZANKAI" /></a>
<button id="mb" className="mag" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span className="ln a"><i></i></span><span className="ln b"><i></i></span></button><i id="prog"></i></header>
<nav id="menu" aria-label="Main"><ul><li><span className="mask"><a href="/" aria-current="page">Home</a></span></li><li><span className="mask"><a href="/work">Work</a></span></li><li><span className="mask"><a href="/services">Services</a></span></li><li><span className="mask"><a href="/about">About</a></span></li><li><span className="mask"><a href="/contact">Contact</a></span></li></ul>
<div className="mfoot lab"><span>Independent web design and development studio</span><span>{s.location}, <span className="clk2"></span></span><a className="btn mag" href="#contact">Start a project</a></div></nav>
<section className="hero" id="top"><canvas id="lq" aria-hidden="true"></canvas>
<div className="meta lab"><span>Web design and development studio</span><span>{s.location}, <span id="clk">local time</span></span><span>{s.takingProjects ? 'Taking new projects' : 'Booked up for now'}</span></div>
<h1 className="serif">{h.heroLines.map((l, i) => <span key={i} className={i === 1 ? 'mask r' : 'mask'}><span>{l}</span></span>)}</h1>
<div className="hb"><p className="up">{h.subheading}</p>
<a className="btn mag up" href="#contact">Start a project</a></div></section>
<section className="mani"><span className="lab">Why ZANKAI</span>
<div><p className="serif" id="ink">{h.whyText}</p><span className="lab sig">Founder and developer, ZANKAI</span></div></section>
<div className="mq" aria-hidden="true"><div><span>Design</span><span>Develop</span><span>Launch</span><span>Support</span><span>Design</span><span>Develop</span><span>Launch</span><span>Support</span></div></div>
<section className="cmp"><h2 className="serif split">Why work with one developer</h2><div>
<div className="cr hd"><span></span><span>A typical agency</span><span>ZANKAI</span></div>
{h.compareRows.map((r, i) => <div key={i} className="cr"><span className="q">{r.question}</span><span className="o">{r.agency}</span><span className="z">{r.zankai}</span></div>)}</div></section>
<section id="work" data-cursor="Scroll"><div className="wk">
<div className="wl"><span className="lab">Sample builds, with made-up data</span>
<div className="wts">
<div className="wt"><h2>Online stores</h2><p>Sell around the clock. Products, cart and checkout, designed for customers shopping on their phones.</p></div>
<div className="wt"><h2>Booking systems</h2><p>Let customers book themselves, day or night, instead of waiting for you to answer messages.</p></div>
<div className="wt"><h2>Dashboards</h2><p>See sales, orders and customers on one screen, without digging through spreadsheets.</p></div></div>
<div className="wbar lab" aria-hidden="true"><span id="wn">1 of 3</span><i><b></b></i></div></div>
<div className="stage"><div className="tilt"><div className="lap"><div className="lbar" aria-hidden="true"><i></i><i></i><i></i><span id="url">northline.shop</span></div>
<div className="scr"><div className="trk">
<div className="sv"><p className="cap">Online store</p><div className="nv"><b>Northline</b><span>New</span><span>Bags</span><span>Caps</span><span id="cart" role="status">Cart (0)</span></div>
<div className="sh"><div><h4>Everyday carry, made to last.</h4><span className="mut">Sample store with made-up products</span><button className="s k" data-add="2400">Add the Orbit lamp, ₱2,400</button></div><div className="obj o1"></div></div>
<div className="pg"><div className="pi"><div className="obj o2"></div><div className="pm"><span>Field tote<br />₱1,450</span><button className="s" data-add="1450">Add</button></div></div>
<div className="pi"><div className="obj o3"></div><div className="pm"><span>Block wallet<br />₱890</span><button className="s" data-add="890">Add</button></div></div>
<div className="pi"><div className="obj o4"></div><div className="pm"><span>Loop strap<br />₱520</span><button className="s" data-add="520">Add</button></div></div>
<div className="pi"><div className="obj o5"></div><div className="pm"><span>Steel flask<br />₱980</span><button className="s" data-add="980">Add</button></div></div></div></div>
<div className="sv"><p className="cap">Booking system</p><div className="nv"><b>Lumen Café</b><span>Menu</span><span>Visit</span><span>Book a table</span></div>
<div className="bk"><div><h4>Book a table</h4><div className="cal" aria-label="Sample calendar"></div></div>
<div><span className="mut">Saturday, pick a time</span><div className="slots"><button className="s slot" aria-pressed="false">9:00 AM</button><button className="s slot" aria-pressed="false">11:30 AM</button><button className="s slot" aria-pressed="false">2:00 PM</button><button className="s slot" aria-pressed="false">6:30 PM</button></div>
<div className="sum"><span className="mut">Your booking</span><strong id="book" role="status">Saturday, no time picked</strong><span>2 guests</span></div></div></div></div>
<div className="sv"><p className="cap">Dashboard</p><div className="db"><div className="side"><b>Northline</b><span className="on">Overview</span><span>Orders</span><span>Products</span><span>Customers</span></div>
<div className="dm"><div className="dh"><h4>Overview</h4><span><button className="s range" aria-pressed="true">This week</button> <button className="s range" aria-pressed="false">Last week</button></span></div>
<div className="kp"><div><span className="mut">Orders</span><strong id="tot">171</strong></div><div><span className="mut">Revenue</span><strong id="rev">₱182k</strong></div><div><span className="mut">New customers</span><strong id="cus">48</strong></div></div>
<div className="chart" role="img" aria-label="Sample daily orders chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div></div>
</div></div></div>
<div className="ph" aria-hidden="true"><div className="pscr"><div className="ptrk">
<div className="ps"><h5>Orbit lamp</h5><div className="obj o1"></div><span>₱2,400</span><span className="s k" style={{"textAlign":"center"}}>Add to cart</span></div>
<div className="ps"><h5>Saturday</h5><div className="pl"><span>9:00 AM</span><span>11:30 AM</span><span>2:00 PM</span><span>6:30 PM</span></div><span className="mut">2 guests</span></div>
<div className="ps"><h5>171 orders</h5><span className="mut">This week</span><div className="pbars"><i style={{"height":"30%"}}></i><i style={{"height":"45%"}}></i><i style={{"height":"36%"}}></i><i style={{"height":"58%"}}></i><i style={{"height":"72%"}}></i><i style={{"height":"100%"}}></i><i style={{"height":"66%"}}></i></div></div>
</div></div></div></div></div>
</div></section>
<section id="services" className="inv"><h2 className="serif split">What I can build for you</h2><div className="acc">
{h.serviceSummaries.map((v, i) => <div key={i} className={i ? 'pn' : 'pn on'} tabIndex={0} role="button" aria-expanded={i ? 'false' : 'true'}><div className="pbg" aria-hidden="true"><span>{v.title}</span><span>{v.title}</span></div><span className="pv" aria-hidden="true">{v.title}</span><span className="pk" aria-hidden="true">+</span>
<div className="pc"><h3>{v.title}</h3><p>{v.text}</p><ul>{v.points.map((p, j) => <li key={j}>{p}</li>)}</ul></div></div>)}
</div></section>
<section id="process"><div className="pin"><span className="lab">From first message to launch, in four steps</span><div className="dig" aria-hidden="true"><div><span>01</span><span>02</span><span>03</span><span>04</span></div></div></div>
<div className="steps"><div className="rail" aria-hidden="true"><b></b></div>{h.processSteps.map((p, i) => <div key={i} className="st"><h3>{p.title}</h3><p>{p.text}</p></div>)}</div></section>
<Testimonials />
<Partners />
<section className="cmp" id="pricing"><h2 className="serif split">Starting prices</h2><div>
<div className="cr hd"><span></span><span>What's included</span><span>Starting at</span></div>
{packages.map(({ slug, entry: p }) => <div key={slug} className="cr"><span className="q">{p.name}<br /><span className="o">{p.timeline}</span>{p.featured && <><br /><span className="lab">Most popular</span></>}</span><span className="o">{p.included.join(', ')}</span><span className="z">{p.price}</span></div>)}</div></section>
<section className="faq"><h2 className="serif split">Before you ask</h2><div>
{faq.map(({ slug, entry: q }) => <details key={slug}><summary>{q.question}</summary><p>{q.answer}</p></details>)}</div></section>
<section className="gw"><img src="/img/logo-black.png" alt="ZANKAI" /><p>Designed, coded and launched under one name.</p></section>
<section id="contact" className="inv"><h2 className="serif split">{h.ctaHeading}</h2><p className="csub">{h.ctaText} For more detail, use the <a href="/contact">full project brief</a>.</p>
<form id="f" method="post"><label>Your name<input name="n" required autoComplete="name" /></label><label>Your email<input name="e" type="email" required autoComplete="email" /></label>
<label className="full">What are we building?<textarea name="m" rows={2} required></textarea></label><button className="btn mag">{process.env.NEXT_PUBLIC_FORM_ENDPOINT ? "Send project brief" : "Copy project brief"}</button><p id="out" role="status"></p></form>
</section>
<footer className="ft"><img src="/img/logo-black.png" alt="ZANKAI" /><div className="lab"><span>Web design, development and software</span><span>{s.location}</span><a href="/work">Work</a><a href="/services">Services</a><a href="/about">About</a><a href="/contact">Contact</a><ContactLinks s={s} /><a href="#top"><span className="roll"><span data-t="Back to top">Back to top</span></span></a></div></footer>

    </>
  );
}
