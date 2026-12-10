import Link from 'next/link'
import { InfoPage } from '@/components/info-page'

export const metadata = { title: 'Your progress — MindGate' }

export default function ProgressPage() {
  return <InfoPage eyebrow="YOUR PROGRESS" title={<>A place to<br /><em className="font-serif">pick up again.</em></>} lead="Your attempts and saved drafts belong to you. Sign in to view your current status and continue where you left off."><div className="setup-notice" role="status"><p>Participant sessions and progress storage are not configured yet. No progress is stored in this preview.</p></div><p style={{ marginTop: 24 }}><Link className="button-primary" href="/register">Register to begin</Link></p></InfoPage>
}
