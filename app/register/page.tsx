import { InfoPage } from '@/components/info-page'
import { RegistrationPanel } from '@/components/registration-panel'

export const metadata = { title: 'Enter the MindGate challenge', description: 'Begin the MindGate community entry challenge.' }

export default function RegisterPage() {
  return <InfoPage eyebrow="START HERE" title={<>Leave your details.<br /><em className="font-serif">We’ll review them.</em></>} lead="Share your name and phone number for the MindGate team to review. No verification code or account is needed."><RegistrationPanel /></InfoPage>
}
