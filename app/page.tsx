"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const partners = [
  { name: "Joe’s Auto Repair", category: "Automotive", icon: "🚙", blurb: "Honest neighborhood service, from oil changes to road-trip checks.", offer: "$10 off any oil change", school: "Desert Valley Schools", impact: "$4,830", color: "blue" },
  { name: "Maria’s Mexican Grill", category: "Restaurants", icon: "🌮", blurb: "Family recipes, bright flavors, and a table for the whole community.", offer: "Free kids meal Tuesdays", school: "Canyon Ridge Elementary", impact: "$5,970", color: "coral" },
  { name: "Desert Family Dentistry", category: "Health & Wellness", icon: "😁", blurb: "Friendly preventive dental care for every generation.", offer: "$49 new patient exam", school: "Mesa Learning Community", impact: "$4,840", color: "teal" },
  { name: "Sunrise Home & Garden", category: "Home Services", icon: "🌱", blurb: "Local experts helping Arizona homes and gardens thrive.", offer: "15% off one service", school: "Desert Valley Schools", impact: "$3,615", color: "green" },
  { name: "Bright Side Books", category: "Retail", icon: "📚", blurb: "Stories, gifts, and weekend workshops for curious young minds.", offer: "Buy 2 children’s books, get 1", school: "Canyon Ridge Elementary", impact: "$2,940", color: "purple" },
  { name: "Copper State Playhouse", category: "Entertainment", icon: "🎭", blurb: "Live local theatre and creative classes for all ages.", offer: "20% off family tickets", school: "Mesa Learning Community", impact: "$2,480", color: "orange" },
];

const categories = ["All", ...Array.from(new Set(partners.map((p) => p.category)))];

function Logo() {
  return <Link className="logo" href="#top" aria-label="ECO SHARE home"><span className="logoMark"><i /><i /><i /></span><span>ECO <b>SHARE</b></span></Link>;
}

export default function Home() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const filtered = useMemo(() => partners.filter((p) => (category === "All" || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase())), [category, query]);
  const toast = (message: string) => { setNotice(message); window.setTimeout(() => setNotice(""), 2600); };

  return <main id="top">
    <header className="nav"><Logo/><nav aria-label="Primary navigation"><a href="#how">How it works</a><a href="#impact">Impact</a><a href="#partners">Local partners</a><a href="#stories">Stories</a></nav><button className="navCta" onClick={() => document.querySelector("#join")?.scrollIntoView({behavior:"smooth"})}>Join ECO SHARE <span>→</span></button></header>

    <section className="hero wrap">
      <div className="heroCopy">
        <div className="eyebrow"><span>●</span> COMMUNITY COMMERCE, MADE VISIBLE</div>
        <h1>Shop local.<br/>Support schools.<br/><em>Strengthen communities.</em></h1>
        <p>When local families support participating businesses, everyone benefits. ECO SHARE turns everyday purchasing power into measurable funding for local schools.</p>
        <div className="actions"><a className="button primary" href="#partners">Explore Local Partners <span>→</span></a><a className="button secondary" href="#join">Become a Business Partner</a></div>
        <div className="proof"><div className="faces"><span>👩🏽</span><span>👨🏻</span><span>👩🏾</span><span>🧑🏼</span></div><div><b>3,816 families</b><small>already making local impact</small></div></div>
      </div>
      <div className="loopCard" aria-label="The ECO SHARE community impact loop">
        <div className="loopGlow"/><div className="loopTitle"><span>THE COMMUNITY LOOP</span><b>Every purchase moves us forward</b></div>
        <div className="loop">
          <div className="loopCenter"><span className="logoMark"><i/><i/><i/></span><b>ECO<br/>SHARE</b><small>connects it all</small></div>
          <div className="orbitItem business"><span>🏪</span><div><b>Local businesses</b><small>Join & give back</small></div></div>
          <div className="orbitItem families"><span>👨‍👩‍👧</span><div><b>Families</b><small>Choose local</small></div></div>
          <div className="orbitItem schools"><span>🏫</span><div><b>Schools</b><small>Receive funding</small></div></div>
          <div className="orbitItem growth"><span>↗</span><div><b>Businesses grow</b><small>Community wins</small></div></div>
        </div>
        <div className="liveImpact"><span className="pulse"/><div><small>LIVE COMMUNITY IMPACT</small><b>$184,720 <em>generated</em></b></div></div>
      </div>
    </section>

    <section className="impactBand" id="impact"><div className="wrap">
      <div className="sectionIntro inverse"><div><span className="eyebrow light">TRANSPARENT BY DESIGN</span><h2>Impact you can see.<br/>Progress we can share.</h2></div><p>Clear reporting connects every action to a real community outcome—so families, businesses, and schools can see what they build together.</p></div>
      <div className="metrics"><article className="metric featured"><span>↗ 12.4% this year</span><strong>$184,720</strong><b>Generated for local schools</b><div className="spark"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></article><article className="metric"><div className="metricIcon">🏪</div><strong>147</strong><b>Participating businesses</b><small>28 joined this quarter</small></article><article className="metric"><div className="metricIcon">◎</div><strong>8,429</strong><b>Community purchases</b><small>Tracked referrals & visits</small></article><article className="metric"><div className="metricIcon">♥</div><strong>3,816</strong><b>Participating families</b><small>Across 12 school communities</small></article></div>
      <div className="month"><span>This month</span><b>$14,280 generated for schools</b><div><i style={{width:"78%"}}/><small>78% of monthly community goal</small></div></div>
    </div></section>

    <section className="how wrap" id="how"><div className="sectionIntro"><div><span className="eyebrow">SIMPLE BY DESIGN</span><h2>A stronger community<br/>in four simple steps.</h2></div><p>No extra spending. No complicated programs. Just intentional local choices that add up to meaningful school support.</p></div>
      <div className="steps">{[
        ["01","🏪","Businesses join","Local businesses become trusted ECO SHARE Community Partners."],
        ["02","⌖","Families discover","Families find businesses actively supporting their schools."],
        ["03","🛍️","Communities shop local","Residents choose local partners for everyday needs."],
        ["04","🎓","Schools benefit","Funding grows—and community results are shared publicly."],
      ].map((s,i)=><article className="step" key={s[0]}><span className="stepNo">{s[0]}</span><div className={`stepIcon s${i}`}>{s[1]}</div><h3>{s[2]}</h3><p>{s[3]}</p>{i<3&&<i className="stepArrow">→</i>}</article>)}</div>
    </section>

    <section className="directory" id="partners"><div className="wrap"><div className="sectionIntro"><div><span className="eyebrow">MEET YOUR LOCAL PARTNERS</span><h2>Good for your neighborhood.<br/><em>Great for your schools.</em></h2></div><p>Discover nearby businesses committed to your community—and unlock exclusive offers along the way.</p></div>
      <div className="filters"><label><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search local businesses…" aria-label="Search local businesses"/></label><div className="chips">{categories.map(c=><button onClick={()=>setCategory(c)} className={category===c?"active":""} key={c}>{c}</button>)}</div></div>
      <div className="partnerGrid">{filtered.map((p,idx)=><article className="partner" key={p.name}><div className={`partnerImage ${p.color}`}><span>{p.icon}</span><b>✓ ECO SHARE PARTNER</b></div><div className="partnerBody"><div className="category">{p.category}</div><h3>{p.name}</h3><p>{p.blurb}</p><div className="offer"><span>✦</span><div><small>COMMUNITY OFFER</small><b>{p.offer}</b></div></div><div className="school">🏫 Supports {p.school}</div><div className="partnerFoot"><div><small>IMPACT GENERATED</small><strong>{p.impact}</strong></div><button onClick={()=>idx===0?location.href=`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/business/`:toast(`${p.name} profile is coming in the next pilot.`)}>View business →</button></div></div></article>)}</div>
      {filtered.length===0&&<div className="empty">No partners match that search yet. Try another name or category.</div>}
    </div></section>

    <section className="family wrap"><div className="familyVisual"><div className="sun"/><div className="familyCard"><span className="eyebrow">YOUR FAMILY’S IMPACT</span><strong>$126</strong><b>generated for local schools this year</b><div className="familyStats"><span><b>14</b><small>partners supported</small></span><span><b>22</b><small>community actions</small></span></div><h4>Recent activity</h4>{["Maria’s Mexican Grill","Joe’s Auto Repair","Desert Family Dentistry"].map((x,i)=><div className="activity" key={x}><span>{["🌮","🚙","😁"][i]}</span><b>{x}</b><small>+${["8.40","12.00","6.75"][i]}</small></div>)}</div></div><div className="familyCopy"><span className="eyebrow">SMALL CHOICES. REAL RESULTS.</span><h2>Make your family’s local impact feel tangible.</h2><p>See how everyday choices add up, discover new community partners, and celebrate the impact your household helps create—without student-level tracking.</p><Link className="textLink" href="/school">See a community dashboard <span>→</span></Link></div></section>

    <section className="stories wrap" id="stories"><div className="sectionIntro"><div><span className="eyebrow">COMMUNITY STORIES • DEMO CONTENT</span><h2>Momentum worth sharing.</h2></div><a className="textLink" href="#stories">View all stories →</a></div><div className="storyGrid">{[
      ["BUSINESS SPOTLIGHT","🌯","Local restaurant helps generate $12,000 for neighborhood schools","4 min read"],
      ["COMMUNITY NEWS","🤝","25 new businesses join Desert Valley ECO SHARE Community","3 min read"],
      ["IMPACT STORY","🎒","Families generate $18,420 for schools this semester","5 min read"],
    ].map((s,i)=><article className={`story st${i}`} key={s[2]}><div className="storyArt">{s[1]}</div><span>{s[0]}</span><h3>{s[2]}</h3><small>Demo story · {s[3]}</small></article>)}</div></section>

    <section className="trust"><div className="wrap trustInner"><div><span className="eyebrow light">TRUST & TRANSPARENCY</span><h2>Know where the<br/><em>impact goes.</em></h2><p>ECO SHARE is being built around clear contribution formulas and public reporting—not vague promises. The production model will disclose how business contributions become school funding.</p><Link href="/school" className="button white">Explore the impact dashboard →</Link></div><div className="ledger"><div className="ledgerHead"><span>COMMUNITY IMPACT LEDGER</span><b>Public view</b></div>{[["Business contributions","$18,400","🏪"],["Verified community activity","8,429","◎"],["School funding this month","$14,280","🎓"],["Aggregate program result","$184,720","↗"]].map((x,i)=><div className="ledgerRow" key={x[0]}><span className={`ledIcon l${i}`}>{x[2]}</span><div><small>{x[0]}</small><b>{x[1]}</b></div><i>✓ Reported</i></div>)}<small className="demoNote">Illustrative beta data • Updated monthly</small></div></div></section>

    <section className="join wrap" id="join"><div className="joinCopy"><span className="eyebrow">FOR LOCAL BUSINESS OWNERS</span><h2>Grow your business.<br/><em>Support your community.</em></h2><p>Reach local families, build goodwill, share targeted offers, and show the real school impact your business helps create.</p><ul><li>✓ Recognized community partner profile</li><li>✓ Offers, referrals & engagement analytics</li><li>✓ Transparent school impact reporting</li></ul><Link className="button primary" href="/business-partners">See the partner plan →</Link></div><div className="priceCard"><span>BETA PARTNER PLAN</span><h3>ECO SHARE<br/>Community Partner</h3><div className="price"><strong>$299</strong><small>/ month</small></div><p><b>$75</b> of the illustrative monthly partnership supports participating local schools.</p><div className="priceNote">Demo pricing • Configurable before launch</div><button onClick={()=>toast("Thanks! Partner applications open with the pilot launch.")}>Become a Community Partner →</button></div></section>

    <footer><div className="wrap footerTop"><div><Logo/><p>Together we can make a difference—one local choice at a time.</p></div><div><b>Explore</b><a href="#how">How it works</a><a href="#partners">Local partners</a><Link href="/school">Community impact</Link></div><div><b>Partner</b><Link href="/business-partners">For businesses</Link><Link href="/schools">For schools</Link><a href="#stories">Stories</a></div><div><b>Company</b><Link href="/about">About ECO SHARE</Link><a href="#trust">Transparency</a><a href="mailto:hello@ecoshare.community">Contact</a></div></div><div className="wrap footerBottom"><span>© 2026 ECO SHARE • Arizona beta concept</span><span>Demo data shown for illustrative purposes</span></div></footer>
    {notice&&<div className="toast" role="status">✓ {notice}</div>}
  </main>;
}
