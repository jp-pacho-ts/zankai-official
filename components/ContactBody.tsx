/* Generated from the original static markup; edit freely. */
export default function ContactBody() {
  return (
    <>

<div id="pt" aria-hidden="true"><img src="/img/logo-white.png" alt="" /></div><div id="cur" aria-hidden="true"><b></b></div>
<header><a href="/" className="wm"><img src="/img/logo-white.png" alt="ZANKAI home" /></a>
<button id="mb" className="mag" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span className="ln a"><i></i></span><span className="ln b"><i></i></span></button><i id="prog"></i></header>
<nav id="menu" aria-label="Main"><ul><li><span className="mask"><a href="/">Home</a></span></li><li><span className="mask"><a href="/work">Work</a></span></li><li><span className="mask"><a href="/services">Services</a></span></li><li><span className="mask"><a href="/about">About</a></span></li><li><span className="mask"><a href="/contact" aria-current="page">Contact</a></span></li></ul>
<div className="mfoot lab"><span>Independent web design and development studio</span><span>Tacloban, Philippines, <span className="clk"></span></span><a className="btn" href="/contact">Start a project</a></div></nav>
<main>
<section className="hero" id="top"><canvas id="lq" aria-hidden="true"></canvas>
<div className="meta lab"><span>Contact</span><span>Tacloban, Philippines, <span className="clk"></span></span><span>Taking new projects</span></div>
<h1 className="serif"><span className="mask"><span>Let's</span></span><span className="mask r"><span>build</span></span><span className="mask"><span>something.</span></span></h1>
<div className="hb"><p className="up">Answer a few quick questions about your project. It takes about two minutes, and the more you share, the more useful my first reply will be.</p><a className="btn up" href="#brief">Write your brief</a></div></section>
<section className="sec brief" id="brief"><form id="f" method="post" noValidate>
<fieldset className="rise"><legend>What do you need?</legend><label className="chip"><input type="checkbox" name="need" value="Website" /><span>Website</span></label><label className="chip"><input type="checkbox" name="need" value="Online store" /><span>Online store</span></label><label className="chip"><input type="checkbox" name="need" value="Web app or system" /><span>Web app or system</span></label><label className="chip"><input type="checkbox" name="need" value="Design only" /><span>Design only</span></label><label className="chip"><input type="checkbox" name="need" value="Help with an existing site" /><span>Help with an existing site</span></label></fieldset>
<fieldset className="rise"><legend>Rough budget</legend><label className="chip"><input type="radio" name="budget" value="Under \u20b150,000" /><span>Under ₱50,000</span></label><label className="chip"><input type="radio" name="budget" value="\u20b150,000 to \u20b1150,000" /><span>₱50,000 to ₱150,000</span></label><label className="chip"><input type="radio" name="budget" value="Over \u20b1150,000" /><span>Over ₱150,000</span></label><label className="chip"><input type="radio" name="budget" value="Not sure yet" /><span>Not sure yet</span></label></fieldset>
<fieldset className="rise"><legend>When do you need it?</legend><label className="chip"><input type="radio" name="when" value="As soon as possible" /><span>As soon as possible</span></label><label className="chip"><input type="radio" name="when" value="In 1 to 2 months" /><span>In 1 to 2 months</span></label><label className="chip"><input type="radio" name="when" value="Later this year" /><span>Later this year</span></label><label className="chip"><input type="radio" name="when" value="Not sure yet" /><span>Not sure yet</span></label></fieldset>
<fieldset className="rise"><legend>How can I reach you?</legend><div className="fl">
<label>Your name<input name="n" required autoComplete="name" /></label><label>Your email<input name="e" type="email" required autoComplete="email" /></label>
<label className="full">Business name or current website (optional)<input name="b" /></label>
<label className="full">Anything else I should know?<textarea name="m" rows={3}></textarea></label></div></fieldset>
<button className="btn">{process.env.NEXT_PUBLIC_FORM_ENDPOINT ? "Send project brief" : "Copy project brief"}</button><p id="out" role="status"></p></form>
<aside className="next rise"><h2>What happens next</h2><ol>
<li><div><b>Send your brief</b><span>{process.env.NEXT_PUBLIC_FORM_ENDPOINT ? "Fill in the form and press send." : "Copy it with the button and send it over."}</span></div></li>
<li><div><b>We talk it through</b><span>A short call or chat about goals, timing and budget.</span></div></li>
<li><div><b>You get a plan</b><span>What will be built, when it will be ready, and what it costs.</span></div></li></ol>
<div id="direct" className="t" hidden><span className="lab" style={{"color":"#aaa"}}>Send it to</span></div>
<p className="t lab">It's <span className="clk"></span> in Tacloban right now.</p></aside></section>
</main>
<footer className="sf"><a className="big" href="/contact">Let's build it.</a>
<div className="sfg"><img src="/img/logo-white.png" alt="ZANKAI" /><nav className="lab" aria-label="Footer"><a href="/" data-roll>Home</a><a href="/work" data-roll>Work</a><a href="/services" data-roll>Services</a><a href="/about" data-roll>About</a><a href="/contact" data-roll>Contact</a></nav>
<div className="lab">Tacloban, Philippines<br /><span className="clk"></span> local time</div><div className="lab"><a href="#top" data-roll>Back to top</a></div></div></footer>

    </>
  );
}
