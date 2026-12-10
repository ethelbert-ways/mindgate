import { createCipheriv, createDecipheriv, createHmac, hkdfSync, randomBytes } from 'node:crypto'

function getMasterKey() {
  const configuredKey = process.env.PHONE_ENCRYPTION_KEY?.trim()
  if (!configuredKey) throw new Error('Phone encryption is not configured.')

  const key = /^[\da-f]{64}$/i.test(configuredKey)
    ? Buffer.from(configuredKey, 'hex')
    : Buffer.from(configuredKey, 'base64')

  if (key.length !== 32) throw new Error('Phone encryption key must contain 32 bytes.')
  return key
}

function deriveKey(purpose: 'encryption' | 'lookup') {
  const info = Buffer.from(`mindgate-phone-${purpose}-v1`)
  return Buffer.from(hkdfSync('sha256', getMasterKey(), Buffer.from('mindgate-phone-v1'), info, 32))
}

export function protectPhoneNumber(phoneNumber: string) {
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', deriveKey('encryption'), iv)
  const encrypted = Buffer.concat([cipher.update(phoneNumber, 'utf8'), cipher.final()])
  const tag = cipher.getAuthTag()
  return `v1.${iv.toString('base64url')}.${tag.toString('base64url')}.${encrypted.toString('base64url')}`
}

export function revealPhoneNumber(ciphertext: string) {
  const [version, encodedIv, encodedTag, encodedValue] = ciphertext.split('.')
  if (version !== 'v1' || !encodedIv || !encodedTag || !encodedValue) {
    throw new Error('Stored phone number has an unsupported format.')
  }

  const decipher = createDecipheriv('aes-256-gcm', deriveKey('encryption'), Buffer.from(encodedIv, 'base64url'))
  decipher.setAuthTag(Buffer.from(encodedTag, 'base64url'))
  return Buffer.concat([
    decipher.update(Buffer.from(encodedValue, 'base64url')),
    decipher.final(),
  ]).toString('utf8')
}

export function hashPhoneNumber(phoneNumber: string) {
  return createHmac('sha256', deriveKey('lookup')).update(phoneNumber).digest('hex')
}
