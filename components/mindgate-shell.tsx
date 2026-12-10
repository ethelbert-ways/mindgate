'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowDownRight, ArrowRight, Menu, X } from 'lucide-react'

const navigation = [
  { href: '/about', label: 'About' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/question-bank', label: 'Question bank' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="MindGate home">
        <span className="wordmark-mark" aria-hidden="true"><span /></span>
        <span>MINDGATE</span>
      </Link>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {navigation.map((item) => (
          <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>{item.label}</Link>
        ))}
        <Link className="nav-cta" href="/register" onClick={() => setOpen(false)}>
          Enter the challenge <ArrowRight aria-hidden="true" />
        </Link>
      </nav>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link className="wordmark" href="/">
          <span className="wordmark-mark" aria-hidden="true"><span /></span>
          <span>MINDGATE</span>
        </Link>
        <p>A community for people who think carefully<br />and build with intention.</p>
      </div>
      <nav className="footer-links" aria-label="Footer navigation">
        <Link href="/about">About</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <div className="footer-bottom"><span>Independent by nature. Open by design.</span><span>© MindGate</span></div>
    </footer>
  )
}

export function PortalVisual() {
  return (
    <div className="portal-scene" aria-hidden="true">
      <div className="portal-orbit portal-orbit-outer" />
      <div className="portal-orbit portal-orbit-inner" />
      <div className="portal-frame portal-frame-back" />
      <div className="portal-frame portal-frame-front"><span /></div>
      <div className="portal-floor" />
      <div className="portal-caption"><span>AN OPENING, NOT AN ANSWER</span><ArrowDownRight /></div>
    </div>
  )
}

export function DimensionMark({ index }: { index: string }) {
  return <span className="dimension-mark font-mono" aria-hidden="true">{index}</span>
}
