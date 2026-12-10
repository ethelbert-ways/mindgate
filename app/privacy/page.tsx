import { InfoPage } from '@/components/info-page'

export const metadata = { title: 'Privacy — MindGate' }

export default function PrivacyPage() {
  return <InfoPage eyebrow="PRIVACY" title={<>Your thinking is<br /><em className="font-serif">your own.</em></>} lead="This first-draft notice describes the data MindGate is intended to process. It is not legal advice or a certification of compliance. Complete the owner-specific placeholders and obtain legal review before launch.">
    <h2>Who operates MindGate</h2><p>MindGate is operated by [OWNER / LEGAL ENTITY], based in [JURISDICTION]. Contact: [PRIVACY CONTACT EMAIL]. These details must be completed before the service launches.</p>
    <h2>Information collected</h2><p>The intended service collects your preferred name, WhatsApp phone number and verification status, challenge answers, attempt and evaluation records, and the timestamps needed to operate and protect the service. Do not include sensitive personal information in your answers.</p>
    <h2>How information is used</h2><p>Information is used to verify access, save and evaluate challenge attempts, provide human review where needed, administer the community, prevent abuse, and provide the current invitation after qualification. The challenge is not a scientific assessment of identity or character.</p>
    <h2>Service providers and retention</h2><p>MindGate is designed to use managed PostgreSQL and, when configured, a private model endpoint and an approved WhatsApp Business OTP provider. Provider names, regions, retention periods, and any international transfers must be confirmed by the operator before launch. Records are retained only for [RETENTION PERIOD] or as required for legitimate operational and legal needs.</p>
    <h2>Your choices</h2><p>You may request access, correction, or deletion by contacting [PRIVACY CONTACT EMAIL]. A deletion-request workflow and verified processing must be enabled before launch. Applicable rights depend on your location.</p>
    <h2>Security and changes</h2><p>MindGate intends to use access controls and secure server-side processing. No online service can promise absolute security. This notice must be reviewed and updated to reflect the final implementation and local law.</p>
  </InfoPage>
}
