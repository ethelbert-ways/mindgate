import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, Circle, Compass, Eye, Lightbulb, MoveUpRight, Scale, Sparkles, Target, Users, Waypoints } from 'lucide-react'
import { DimensionMark, PortalVisual, SiteFooter, SiteHeader } from '@/components/mindgate-shell'

const dimensions = [
  { name: 'Persistence', detail: 'Keep moving, change what is not working.', icon: Waypoints },
  { name: 'Deep thinking', detail: 'Look beneath the first obvious answer.', icon: Compass },
  { name: 'Cooperation', detail: 'Make progress with people, not around them.', icon: Users },
  { name: 'Innovation', detail: 'Find a useful path through constraints.', icon: Lightbulb },
  { name: 'Observation', detail: 'Notice the details that change the picture.', icon: Eye },
  { name: 'Ambition', detail: 'Turn a worthwhile idea into deliberate action.', icon: Target },
  { name: 'Consistency', detail: 'Build trust through dependable choices.', icon: Check },
  { name: 'Growth mindset', detail: 'Treat feedback as information, not a verdict.', icon: Sparkles },
  { name: 'Judgment & openness', detail: 'Hold a view while staying open to evidence.', icon: Scale },
  { name: 'Intellectual responsibility', detail: 'Be accountable for what you claim and do.', icon: Circle },
]

export function MindGateHome() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-rule" /> A COMMUNITY FOR THOUGHTFUL ACTION</p>
            <h1>The way you think changes what you can <em className="font-serif">build.</em></h1>
            <p className="hero-description">A two-question challenge for people who value clear reasoning, practical creativity, and constructive collaboration.</p>
            <div className="hero-actions">
              <Link className="button-primary" href="/register">Enter the challenge <ArrowRight aria-hidden="true" /></Link>
              <Link className="button-text" href="#about-mindgate">Discover MindGate <MoveUpRight aria-hidden="true" /></Link>
            </div>
            <p className="hero-note"><span className="note-dot" /> No timer. Your progress stays yours.</p>
          </div>
          <PortalVisual />
          <div className="hero-index"><span>01</span><span className="index-line" /><span>10 DIMENSIONS</span></div>
        </section>

        <section className="intro-section" id="about-mindgate">
          <p className="eyebrow">A DIFFERENT KIND OF ENTRY</p>
          <div className="intro-grid">
            <h2>Not a test of who you are.<br /><em className="font-serif">A window into how you reason.</em></h2>
            <div className="intro-body">
              <p>MindGate is an independent intellectual community shaped by curiosity, integrity, and the willingness to think together. The challenge offers a small sample of how you approach real-world situations.</p>
              <p>There are no trick answers, no countdown, and no claim to measure intelligence or character. We care about the quality of your reasoning—not whether you reach a preferred conclusion.</p>
              <Link className="inline-link" href="/about">More about MindGate <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <section className="dimensions-section" id="dimensions">
          <div className="section-heading">
            <div><p className="eyebrow">WHAT WE VALUE</p><h2>Ten ways to<br /><em className="font-serif">think things through.</em></h2></div>
            <p>Each dimension is an invitation to explore an approach—not a label to assign to a person.</p>
          </div>
          <div className="dimension-grid">
            {dimensions.map((dimension, index) => {
              const Icon = dimension.icon
              return <article className="dimension-card" key={dimension.name}>
                <div className="dimension-card-top"><DimensionMark index={String(index + 1).padStart(2, '0')} /><Icon aria-hidden="true" /></div>
                <h3>{dimension.name}</h3><p>{dimension.detail}</p>
              </article>
            })}
          </div>
        </section>

        <section className="process-section" id="how-it-works">
          <div className="process-heading"><p className="eyebrow">A CLEAR, UNHURRIED PROCESS</p><h2>Thoughtful by design.<br /><em className="font-serif">Simple by nature.</em></h2></div>
          <div className="process-steps">
            <article><span className="step-index font-mono">01 / ARRIVE</span><h3>Share your details</h3><p>Send your name and phone number for review by the MindGate team. No verification code is involved.</p></article>
            <article><span className="step-index font-mono">02 / CONSIDER</span><h3>Answer two questions</h3><p>Take your time. There is no clock, and your saved progress will be waiting when you return.</p></article>
            <article><span className="step-index font-mono">03 / REFLECT</span><h3>Get a fair review</h3><p>Responses are considered against a consistent rubric. Uncertain cases receive human review.</p></article>
          </div>
          <div className="process-foot"><span>Two open-ended questions per attempt</span><span>Unlimited attempts</span><span>Both answers must pass to qualify</span><Link className="inline-link" href="/how-it-works">See how it works <ArrowUpRight aria-hidden="true" /></Link></div>
        </section>

        <section className="bank-teaser">
          <div className="bank-teaser-mark"><span>MG</span><span>001—500</span></div>
          <div><p className="eyebrow">A QUESTION BANK BUILT FOR CURIOSITY</p><h2>Five hundred prompts.<br /><em className="font-serif">Room for your own thinking.</em></h2></div>
          <Link className="button-outline" href="/question-bank">Explore the question bank <ArrowRight aria-hidden="true" /></Link>
        </section>

        <section className="faq-section">
          <div><p className="eyebrow">GOOD QUESTIONS, FIRST</p><h2>Before you<br /><em className="font-serif">step through.</em></h2></div>
          <div className="faq-list">
            <details><summary>Is MindGate an IQ or personality test?</summary><p>No. MindGate is a community entry challenge using open-ended prompts. A two-answer attempt is not a validated measure of personality, intelligence, or character.</p></details>
            <details><summary>How long does the challenge take?</summary><p>There is no countdown. Give each question the time and thought it deserves, and return later if you need to.</p></details>
            <details><summary>What if my responses need a closer look?</summary><p>Some responses are sent to a human reviewer. Your progress is saved, and we will not promise a review time unless one is configured.</p></details>
            <details><summary>What happens when I qualify?</summary><p>You will see the current community invitation. WhatsApp group admission and link-sharing remain under the control of WhatsApp and the group administrators.</p></details>
          </div>
        </section>
        <section className="closing-section"><p className="eyebrow">THE NEXT STEP IS YOURS</p><h2>Good thinking<br />is better <em className="font-serif">together.</em></h2><Link className="button-light" href="/register">Enter the challenge <ArrowRight aria-hidden="true" /></Link></section>
      </main>
      <SiteFooter />
    </>
  )
}
