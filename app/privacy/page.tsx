import { InfoPage } from '@/components/info-page'

export const metadata = { title: 'Privacy — MindGate' }

export default function PrivacyPage() {
  return <InfoPage eyebrow="PRIVACY" title={<>Your thinking is<br /><em className="font-serif">your own.</em></>} lead="This first-draft notice describes the data MindGate is intended to process. It is not legal advice or a certification of compliance. Complete the owner-specific placeholders and obtain legal review before launch.">
    <h2>Who operates MindGate</h2><p>MindGate is operated by [OWNER / LEGAL ENTITY], based in [JURISDICTION]. Contact: [PRIVACY CONTACT EMAIL]. These details must be completed before the service launches.</p>
    <h2>Information collected</h2><p>When you submit the registration form, MindGate collects your name, phone number, privacy acknowledgement, and submission timestamp. Phone numbers are encrypted in the database and are only decrypted for authorized administrators reviewing submissions. Do not include sensitive personal information in your answers.</p>
    <h2>How information is used</h2><p>Registration details are used to review requests to join the MindGate community. Phone verification and participant accounts are not part of this registration flow. Submitting the form does not grant challenge access. The challenge is not a scientific assessment of identity or character.</p>
    <h2>Service providers and retention</h2><p>MindGate uses managed PostgreSQL to store registration details. Provider names, regions, retention periods, and any international transfers must be confirmed by the operator before launch. Records are retained only for [RETENTION PERIOD] or as required for legitimate operational and legal needs.</p>
    <h2>Your choices</h2><p>You may request access, correction, or deletion by contacting [PRIVACY CONTACT EMAIL]. A deletion-request workflow and verified processing must be enabled before launch. Applicable rights depend on your location.</p>
    <h2>Security and changes</h2><p>MindGate intends to use access controls and secure server-side processing. No online service can promise absolute security. This notice must be reviewed and updated to reflect the final implementation and local law.</p>
  </InfoPage>
}
