import { InfoPage } from '@/components/info-page'
import { RegistrationPanel } from '@/components/registration-panel'

export const metadata = { title: 'Enter the MindGate challenge', description: 'Begin the MindGate community entry challenge.' }

export default function RegisterPage() {
  return <InfoPage eyebrow="START HERE" title={<>Step in with<br /><em className="font-serif">an open mind.</em></>} lead="Share a few details to begin. Your progress is designed to be private, saved, and available when you return."><RegistrationPanel /></InfoPage>
}
