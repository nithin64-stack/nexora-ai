import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Command, Compass, FileSearch, Orbit, Sparkles, Target, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

const features = [
  { icon: Compass, number: '01', title: 'Find your next move', copy: 'Discover hand-picked opportunities that match where you want to go.' },
  { icon: FileSearch, number: '02', title: 'Show up with confidence', copy: 'Get clear, practical feedback on your resume and how to strengthen it.' },
  { icon: Target, number: '03', title: 'Make progress visible', copy: 'Keep applications, skills, and next steps in one calm, focused space.' },
]
export default function Landing() {
  return <div className="landing">
    <nav className="landing-nav"><Link to="/" className="brand"><span className="brand-mark"><Command size={19} /></span><span>NEXORA<span className="brand-ai"> AI</span></span></Link>
      <div className="landing-links"><a href="#features">Platform</a><a href="#how">How it works</a><a href="#about">About</a></div>
      <div className="landing-auth"><Link to="/login" className="nav-login">Log in</Link><Link to="/signup" className="button button-primary nav-cta">Get started <ArrowUpRight size={15} /></Link></div>
    </nav>
    <main>
      <section className="hero-section">
        <div className="hero-orb orb-one" /><div className="hero-orb orb-two" /><div className="hero-grid" />
        <motion.div className="hero-content" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
          <div className="announcement"><span className="announcement-dot" /><Sparkles size={14} /> A little more clarity for your career journey <ArrowUpRight size={13} /></div>
          <h1>Your future starts<br />with one <span>intelligent move.</span></h1>
          <p className="hero-description">The career companion for your next chapter. Find opportunities, grow your skills, and make every next step feel a little clearer.</p>
          <div className="hero-cta"><Link to="/signup" className="button button-primary button-large">Find your next move <ArrowRight size={17} /></Link><Link to="/app/internships" className="button button-glass button-large">Explore opportunities <ArrowUpRight size={16} /></Link></div>
          <div className="hero-social-proof"><div className="mini-avatars"><span>A</span><span>M</span><span>J</span><span>+</span></div><span><b>Made for wherever you are</b><small>From first application to first day</small></span></div>
        </motion.div>
        <motion.div className="hero-dashboard glass" initial={{ opacity: 0, x: 30, rotateY: -8 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} transition={{ duration: .8, delay: .15 }}>
          <div className="mock-top"><span><i /><i /><i /></span><span className="mock-window">nexora.ai / overview</span><span><Sparkles size={14} /></span></div>
          <div className="mock-welcome"><div><span className="eyebrow">MONDAY, MAY 12</span><h3>Your next chapter, Alex.</h3><p>Small steps add up. Here’s where you’re headed.</p></div><div className="mock-avatar">A</div></div>
          <div className="mock-stats"><div><span>Applications</span><b>08</b><small><span className="green-dot" /> 3 in progress</small></div><div><span>Profile strength</span><b>72<span className="mock-percent">%</span></b><small className="purple-text">+12% this month</small></div><div><span>Saved roles</span><b>12</b><small>Across 6 companies</small></div></div>
          <div className="mock-chart"><div className="mock-chart-head"><span>Career momentum</span><span className="chart-period">Last 8 weeks⌄</span></div><div className="chart-lines"><div className="chart-line" /><div className="chart-line" /><div className="chart-line" /><svg viewBox="0 0 550 95" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#9b7aff" stopOpacity=".3" /><stop offset="100%" stopColor="#9b7aff" stopOpacity="0" /></linearGradient></defs><path d="M0 75 C35 69 44 43 75 55 S115 72 147 47 188 52 220 36 263 64 294 45 336 22 367 34 405 39 438 17 476 27 505 10 530 20 550 3 V95 H0Z" fill="url(#area)" /><path d="M0 75 C35 69 44 43 75 55 S115 72 147 47 188 52 220 36 263 64 294 45 336 22 367 34 405 39 438 17 476 27 505 10 530 20 550 3" fill="none" stroke="#a78bfa" strokeWidth="2.4" /></svg></div><div className="chart-x"><span>W1</span><span>W2</span><span>W3</span><span>W4</span><span>W5</span><span>W6</span><span>W7</span><span>W8</span></div></div>
          <div className="mock-bottom"><span className="mock-check"><Check size={14} /></span><span><b>A good week to keep going.</b><small>2 opportunities match your interests</small></span><ArrowUpRight size={15} /></div>
        </motion.div>
        <a href="#features" className="hero-scroll"><ArrowDown size={14} /> SCROLL TO EXPLORE</a>
        <div className="hero-index">01 <span>/</span> 04</div>
      </section>
      <section className="trust-strip"><span>BUILT FOR THE NEXT GENERATION OF</span><div><b>curious minds</b><i>✳</i><b>early careers</b><i>✳</i><b>bold beginnings</b><i>✳</i><b>what comes next</b></div></section>
      <section className="feature-section" id="features"><div className="section-heading"><span className="eyebrow">A BETTER WAY FORWARD</span><h2>Make room for<br /><span>what’s next.</span></h2><p>Career growth isn't one big leap. It's a collection of small, considered moves. We're here for all of them.</p></div>
        <div className="feature-grid">{features.map((feature) => <motion.article className="feature-card glass" key={feature.number} whileHover={{ y: -5 }}><div className="feature-top"><span className="feature-icon"><feature.icon size={20} /></span><span>{feature.number} / 03</span></div><h3>{feature.title}</h3><p>{feature.copy}</p><span className="feature-arrow"><ArrowUpRight size={17} /></span></motion.article>)}</div>
      </section>
      <section className="how-section" id="how"><div className="how-visual"><div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" /><div className="orbit-core"><Orbit size={31} /></div><div className="orbit-node node-a"><Compass size={17} /></div><div className="orbit-node node-b"><Zap size={17} /></div><div className="orbit-node node-c"><Target size={17} /></div><span className="orbit-label">YOUR OWN ORBIT</span></div><div className="how-copy"><span className="eyebrow">YOUR JOURNEY, YOUR PACE</span><h2>Less noise.<br /><span>More momentum.</span></h2><p>One thoughtful workspace for the things that move your career forward. No pressure to have it all figured out. Just a clearer next step.</p><div className="how-points"><span><Check size={15} /> Your goals, all in one place</span><span><Check size={15} /> Progress that feels like yours</span><span><Check size={15} /> Practical tools, no magic promises</span></div><Link to="/signup" className="button button-primary">Start your journey <ArrowRight size={16} /></Link></div></section>
      <section className="testimonial-section" id="about"><span className="eyebrow">A NOTE FROM THE COMMUNITY</span><div className="quote-mark">“</div><blockquote>It helped me turn the overwhelming question of “what now?” into a few small things I could actually do today.</blockquote><div className="quote-person"><div className="quote-avatar">M</div><div><b>Maya R.</b><span>Student · Demo testimonial</span></div></div><p className="demo-caption">Illustrative demo testimonial</p></section>
      <section className="bottom-cta"><div className="cta-glow" /><div><span className="eyebrow">THE NEXT STEP IS YOURS</span><h2>Let's see where<br /><span>you could go.</span></h2></div><Link to="/signup" className="button button-primary button-large">Get started for free <ArrowRight size={17} /></Link></section>
    </main>
    <footer className="landing-footer"><Link to="/" className="brand"><span className="brand-mark"><Command size={17} /></span><span>NEXORA<span className="brand-ai"> AI</span></span></Link><span>Thoughtful tools for your next chapter.</span><span>© 2025 Nexora AI <i>·</i> Demo experience</span></footer>
  </div>
}
