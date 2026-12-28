'use client';

import { useState } from 'react';
import { ArrowUpRight, MessageCircle, ShieldCheck, Sparkles, Headphones, X, Send, Menu } from 'lucide-react';

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  function submitMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    // Demo-only interaction. Connect a secure chat backend before launch.
    setSent(true);
    setMessage('');
  }

  return (
    <main>
      <div className="noise" />
      <header className="nav wrap">
        <a className="brand" href="#home" aria-label="Riva Club home"><span className="brand-mark">R</span><span>RIVA<span className="brand-light">CLUB</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Menu size={20}/></button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#support" onClick={() => setMenuOpen(false)}>Support</a>
          <button className="nav-cta" onClick={() => setChatOpen(true)}>Talk to us <ArrowUpRight size={15}/></button>
        </nav>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> A COMMUNITY BUILT AROUND YOU</div>
          <h1>Your space.<br/><span>Your people.</span><br/>Your Riva.</h1>
          <p className="hero-text">A welcoming place to connect, explore and get help from a real person whenever you need it.</p>
          <div className="hero-actions"><a className="button primary" href="#about">Discover Riva <ArrowUpRight size={17}/></a><button className="button secondary" onClick={() => setChatOpen(true)}><MessageCircle size={17}/> Chat with our team</button></div>
          <div className="trust-line"><ShieldCheck size={16}/> Real support. Clear communication. A human touch.</div>
        </div>
        <div className="hero-art" aria-label="Abstract purple Riva Club visual">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orb-glow"/>
          <div className="monogram">R<span>.</span></div>
          <div className="floating-card card-top"><span className="mini-dot"/> HERE WHEN YOU NEED US</div>
          <div className="floating-card card-bottom"><Headphones size={17}/><span><b>Human support</b><small>One conversation at a time</small></span></div>
        </div>
      </section>

      <section className="marquee"><div>RIVA CLUB <i>✳</i> COMMUNITY <i>✳</i> CONNECTION <i>✳</i> SUPPORT <i>✳</i> RIVA CLUB <i>✳</i> COMMUNITY <i>✳</i> CONNECTION <i>✳</i> SUPPORT</div></section>

      <section className="section wrap" id="about">
        <div className="section-kicker">01 / THE CLUB</div>
        <div className="section-grid"><h2>A more personal<br/><span>kind of experience.</span></h2><div><p className="section-lead">Riva Club is built on a simple idea: people deserve a clear, friendly experience and support that feels genuinely human.</p><p className="muted">Explore what we offer, learn more about the community and reach our team without getting lost in complicated menus.</p></div></div>
      </section>

      <section className="feature-section" id="experience"><div className="wrap">
        <div className="section-kicker">02 / WHAT TO EXPECT</div><div className="feature-heading"><h2>Simple by design.<br/><span>Personal by nature.</span></h2><p>Thoughtful details, straightforward information and a real team ready to help.</p></div>
        <div className="feature-grid">
          <article className="feature-card"><div className="feature-icon"><Sparkles size={21}/></div><div className="feature-num">01</div><h3>A clear experience</h3><p>Find the information you need with a clean layout and easy-to-follow sections.</p></article>
          <article className="feature-card featured"><div className="feature-icon"><MessageCircle size={21}/></div><div className="feature-num">02</div><h3>Real conversations</h3><p>Reach our team directly. No pretending a bot is a person — just honest support.</p><button className="text-link" onClick={() => setChatOpen(true)}>Start a conversation <ArrowUpRight size={15}/></button></article>
          <article className="feature-card"><div className="feature-icon"><ShieldCheck size={21}/></div><div className="feature-num">03</div><h3>Clarity first</h3><p>We aim to make policies, help and next steps easy to understand.</p></article>
        </div>
      </div></section>

      <section className="support-cta wrap" id="support"><div className="cta-glow"/><div className="section-kicker">03 / WE'RE HERE</div><h2>Need a hand?<br/><span>Let's talk.</span></h2><p>Questions, feedback or just want to know more? Send our team a message.</p><button className="button primary" onClick={() => setChatOpen(true)}>Open live chat <MessageCircle size={17}/></button></section>

      <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">R</span><span>RIVA<span className="brand-light">CLUB</span></span></a><span>© {new Date().getFullYear()} Riva Club. All rights reserved.</span><a href="#home">Back to top ↑</a></footer>

      {chatOpen && <div className="chat-backdrop" onClick={() => setChatOpen(false)}><section className="chat-panel" onClick={e => e.stopPropagation()}><div className="chat-head"><div className="chat-avatar"><Headphones size={19}/></div><div><b>Riva Club Support</b><small><span className="online-dot"/> Support team</small></div><button className="close-chat" onClick={() => setChatOpen(false)} aria-label="Close chat"><X size={19}/></button></div><div className="chat-body"><div className="chat-date">START A CONVERSATION</div><div className="chat-bubble">Hey there! 👋 Thanks for reaching out to Riva Club. Leave us a message and our team will get back to you.</div>{sent && <div className="chat-note">Your message is shown in this demo only. Live delivery will be enabled after the support backend is connected.</div>}</div><form className="chat-form" onSubmit={submitMessage}><input value={message} onChange={e => setMessage(e.target.value)} placeholder="Write your message..." aria-label="Your message"/><button type="submit" aria-label="Send message"><Send size={17}/></button></form><div className="chat-disclaimer">Demo chat · Not connected to a live inbox yet</div></section></div>}
    </main>
  );
}
