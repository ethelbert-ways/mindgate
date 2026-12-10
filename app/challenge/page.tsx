import Link from 'next/link'
import { InfoPage } from '@/components/info-page'

export const metadata = { title: 'Your challenge — MindGate' }

export default function ChallengePage() {
  return <InfoPage eyebrow="YOUR CHALLENGE" title={<>Take your time.<br /><em className="font-serif">Think it through.</em></>} lead="Each attempt contains two open-ended questions. There is no countdown, and direct, thoughtful answers are welcome."><div className="setup-notice" role="status"><p>Challenge access is not available in this preview. Registration, secure participant sessions, and server-backed question selection must be configured before questions or drafts can be served.</p></div><p style={{ marginTop: 24 }}><Link className="button-primary" href="/register">Begin registration</Link></p></InfoPage>
}
