import { AlertCircle } from 'lucide-react'

export function RegistrationPanel() {
  return <div className="registration-panel">
    <div className="setup-notice" role="status"><AlertCircle aria-hidden="true" /><p><strong>Verification is not configured yet.</strong> This preview will not send a code or create an account. Connect the WhatsApp Business OTP provider to enable registration.</p></div>
    <form className="registration-form">
      <label htmlFor="full-name">Preferred or full name</label>
      <input id="full-name" name="name" autoComplete="name" placeholder="How should we address you?" disabled />
      <label htmlFor="phone">WhatsApp phone number</label>
      <div className="phone-input-row"><select aria-label="Country code" disabled defaultValue=""><option value="">Country code</option><option value="+1">United States / Canada (+1)</option><option value="+44">United Kingdom (+44)</option><option value="+91">India (+91)</option><option value="+234">Nigeria (+234)</option><option value="+27">South Africa (+27)</option><option value="+61">Australia (+61)</option></select><input id="phone" name="phone" type="tel" autoComplete="tel-national" placeholder="Phone number" disabled /></div>
      <label className="privacy-ack"><input type="checkbox" disabled /><span>I have read and acknowledge the <a href="/privacy">privacy notice</a>.</span></label>
      <button type="button" disabled>Continue to verification</button>
      <p className="registration-caption">We will only use your number for verification and challenge access.</p>
    </form>
  </div>
}
