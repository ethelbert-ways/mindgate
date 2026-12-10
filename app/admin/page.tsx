import { InfoPage } from '@/components/info-page'

export const metadata = { title: 'Administrator access — MindGate', robots: { index: false, follow: false } }

export default function AdminPage() {
  return <InfoPage eyebrow="ADMINISTRATOR ACCESS" title={<>A secure space<br /><em className="font-serif">for the work.</em></>} lead="The MindGate administration area is protected and is not available until secure administrator authentication and server-side authorization are configured."><div className="setup-notice" role="status"><p>Access is unavailable in this preview. No admin dashboard or participant records are exposed without an authorized session.</p></div></InfoPage>
}
