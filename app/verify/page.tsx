import Link from 'next/link'
import { InfoPage } from '@/components/info-page'
import { RegistrationPanel } from '@/components/registration-panel'

export const metadata = { title: 'Verify your number — MindGate' }

export default function VerifyPage() {
  return <InfoPage eyebrow="PHONE VERIFICATION" title={<>A code opens<br /><em className="font-serif">the next door.</em></>} lead="A secure one-time code confirms access to your account. No code is being sent in this preview because the WhatsApp OTP provider is not configured."><RegistrationPanel /><p style={{ marginTop: 24 }}><Link className="inline-link" href="/register">Back to registration</Link></p></InfoPage>
}
