import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { participant } from '@/lib/db/schema'
import { hashPhoneNumber, protectPhoneNumber } from '@/lib/phone-protection'

export const runtime = 'nodejs'

function response(message: string, status: number) {
  return NextResponse.json({ message }, { status, headers: { 'Cache-Control': 'no-store' } })
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) return response('Invalid request.', 403)

  const contentLength = Number(request.headers.get('content-length') ?? '0')
  if (contentLength > 8192) return response('Invalid request.', 413)

  let input: unknown
  try {
    const reader = request.body?.getReader()
    if (!reader) return response('Invalid request.', 400)

    const chunks: Uint8Array[] = []
    let bodyBytes = 0
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      bodyBytes += value.byteLength
      if (bodyBytes > 8192) {
        await reader.cancel()
        return response('Invalid request.', 413)
      }
      chunks.push(value)
    }

    input = JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    return response('Invalid request.', 400)
  }

  if (!input || typeof input !== 'object' || Array.isArray(input)) return response('Invalid request.', 400)
  const values = input as Record<string, unknown>
  const fullName = typeof values.name === 'string' ? values.name.trim() : ''
  const rawPhone = typeof values.phone === 'string' ? values.phone.trim() : ''
  const phoneNumber = rawPhone.replace(/[()\s.-]/g, '')

  if (fullName.length < 2 || fullName.length > 80 || /[\u0000-\u001f\u007f]/.test(fullName)) {
    return response('Enter a valid name.', 400)
  }
  if (!/^\+[1-9]\d{7,14}$/.test(phoneNumber)) {
    return response('Enter a valid number with its country code, such as +2348012345678.', 400)
  }
  if (values.privacyAcknowledged !== true) return response('Please acknowledge the privacy notice to continue.', 400)

  try {
    const phoneLookupHash = hashPhoneNumber(phoneNumber)
    await db.insert(participant).values({
      fullName,
      phoneCiphertext: protectPhoneNumber(phoneNumber),
      phoneLookupHash,
      phoneVerified: false,
      status: 'registered',
      privacyAcknowledgedAt: new Date(),
    }).onConflictDoNothing({ target: participant.phoneLookupHash })

    return response('Thank you. Your details have been sent to the MindGate team for review.', 201)
  } catch (error) {
    console.error('[v0] Participant registration failed:', error instanceof Error ? error.name : 'unknown error')
    return response('We could not save your details right now. Please try again later.', 503)
  }
}
