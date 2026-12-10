import { InfoPage } from '@/components/info-page'

export const metadata = { title: 'Terms — MindGate' }

export default function TermsPage() {
  return <InfoPage eyebrow="TERMS OF USE" title={<>Think freely.<br /><em className="font-serif">Act considerately.</em></>} lead="This is a first draft for discussion, not legal advice. The operator must complete the placeholders, align the terms with the final data flows, and obtain legal review before launch.">
    <h2>Operator and eligibility</h2><p>MindGate is operated by [OWNER / LEGAL ENTITY] in [JURISDICTION]. You must be legally able to use the service where you live. The operator must set any minimum age and eligibility requirements before opening registration.</p>
    <h2>Using the challenge</h2><p>Answer in your own words and do not submit unlawful, harmful, or private information about other people. The challenge is a community-entry process, not a test of intelligence, personality, religion, or character, and it does not guarantee admission to any WhatsApp group.</p>
    <h2>Evaluation and community conduct</h2><p>Responses are considered against a provisional rubric. Some may receive human review. The operator may update the process and community rules transparently. WhatsApp group admission and link-sharing are controlled by WhatsApp and group administrators.</p>
    <h2>Availability and contact</h2><p>The service is provided subject to applicable law and may be changed or paused. For questions, contact [OPERATOR CONTACT EMAIL]. Add governing law, dispute process, and any mandatory consumer terms after legal review.</p>
  </InfoPage>
}
