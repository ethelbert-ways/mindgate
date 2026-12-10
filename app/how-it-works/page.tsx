import Link from 'next/link'
import { InfoPage } from '@/components/info-page'

export const metadata = { title: 'How the MindGate challenge works', description: 'A simple, unhurried explanation of the MindGate entry challenge.' }

export default function HowItWorksPage() {
  return <InfoPage eyebrow="THE CHALLENGE" title={<>A thoughtful process.<br /><em className="font-serif">No countdown.</em></>} lead="The MindGate challenge is designed to give your reasoning room. Here is what to expect, from sign-up through a possible invitation.">
    <h2>1. Register and verify</h2><p>Share your preferred name and WhatsApp number, acknowledge the privacy notice, and verify the number with a one-time code. Verification is not configured yet in this preview, so no code is sent and no account is created.</p>
    <h2>2. Answer two open-ended questions</h2><p>Each attempt presents two questions selected from the 500-question bank. There is no timer. Thoughtful, direct answers are more useful than unnecessarily long ones. Drafts and completed attempts are intended to be saved securely so you can leave and resume later.</p>
    <h2>3. Responses are considered</h2><p>Each answer is evaluated independently against a consistent rubric focused on understanding, reasoning, detail, practicality, and reflection. The evaluator does not judge your worth, identity, intelligence, religion, or character. Uncertain responses go to a human reviewer.</p>
    <h2>4. Continue or qualify</h2><p>Both answers must pass the current provisional threshold for an attempt to qualify. If they do not, you can try a new pair; attempts are unlimited and history is preserved. Qualification leads to the current invitation link, subject to WhatsApp group administrators.</p>
    <p><Link className="inline-link" href="/question-bank">Explore the question bank</Link></p>
  </InfoPage>
}
