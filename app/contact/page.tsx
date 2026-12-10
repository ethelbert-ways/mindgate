import { InfoPage } from '@/components/info-page'

export const metadata = { title: 'Contact MindGate' }

export default function ContactPage() {
  return <InfoPage eyebrow="GET IN TOUCH" title={<>A thoughtful word<br /><em className="font-serif">is always welcome.</em></>} lead="Questions about the community, accessibility, or your privacy? We want to hear from you."><h2>Community and general enquiries</h2><p>Contact [MINDGATE CONTACT EMAIL]. This is an owner-specific placeholder and must be replaced before launch.</p><h2>Privacy requests</h2><p>For access, correction, or deletion requests, contact [PRIVACY CONTACT EMAIL]. Please do not send sensitive personal information in an initial email.</p></InfoPage>
}
