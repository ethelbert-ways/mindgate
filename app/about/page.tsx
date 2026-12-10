import { InfoPage } from '@/components/info-page'

export const metadata = { title: 'About MindGate', description: 'An independent community for intellectual curiosity and constructive action.' }

export default function AboutPage() {
  return <InfoPage eyebrow="THE COMMUNITY" title={<>A place for <em className="font-serif">curious minds.</em></>} lead="MindGate is an independent intellectual community for people who want to think carefully, create practically, and make progress together.">
    <h2>Curiosity before certainty</h2><p>We believe good questions make room for better ideas. Members are encouraged to examine assumptions, look for evidence, and keep learning when a first answer falls short.</p>
    <h2>Disagreement with purpose</h2><p>Constructive disagreement can sharpen a decision. We make space for different conclusions when the reasoning is thoughtful, relevant, and open to new information.</p>
    <h2>Ideas with a practical life</h2><p>Intellectual energy matters most when it helps people act with care. MindGate values initiative, practical creativity, consistency, and a willingness to share responsibility.</p>
    <h2>Integrity in the process</h2><p>The entry challenge is a small sample of reasoning, not a scientific measure of intelligence, personality, religion, or character. We do not reward confidence, complex vocabulary, slogans, or agreement with an assumed viewpoint by themselves.</p>
  </InfoPage>
}
