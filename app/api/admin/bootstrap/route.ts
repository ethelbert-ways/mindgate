import { timingSafeEqual } from 'node:crypto'
import { NextResponse } from 'next/server'
import { count, eq } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { db, pool } from '@/lib/db'
import { user } from '@/lib/db/schema'

export const runtime = 'nodejs'

function json(message: string, status: number) {
  return NextResponse.json({ message }, { status, headers: { 'Cache-Control': 'no-store' } })
}

function safeSecretMatch(expected: string, supplied: string) {
  const expectedBytes = Buffer.from(expected)
  const suppliedBytes = Buffer.from(supplied)
  return expectedBytes.length === suppliedBytes.length && timingSafeEqual(expectedBytes, suppliedBytes)
}

export async function POST(request: Request) {
  const bootstrapSecret = process.env.ADMIN_BOOTSTRAP_SECRET
  if (!bootstrapSecret) return json('Administrator setup is unavailable.', 503)

  const contentLength = Number(request.headers.get('content-length') ?? '0')
  if (contentLength > 8192) return json('Invalid request.', 413)

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return json('Invalid request.', 400)
  }

  if (!body || typeof body !== 'object') return json('Invalid request.', 400)
  const input = body as Record<string, unknown>
  const name = typeof input.name === 'string' ? input.name.trim() : ''
  const email = typeof input.email === 'string' ? input.email.trim().toLowerCase() : ''
  const password = typeof input.password === 'string' ? input.password : ''
  const suppliedSecret = typeof input.bootstrapSecret === 'string' ? input.bootstrapSecret : ''

  if (!safeSecretMatch(bootstrapSecret, suppliedSecret)) return json('Unable to initialize administrator access.', 401)
  if (name.length < 2 || name.length > 80 || /[\u0000-\u001f\u007f]/.test(name)) return json('Enter a valid name.', 400)
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json('Enter a valid email address.', 400)
  if (password.length < 12 || password.length > 128) return json('Use a password between 12 and 128 characters.', 400)

  const lock = await pool.connect()
  let transactionOpen = false
  try {
    await lock.query('BEGIN')
    transactionOpen = true
    await lock.query('SELECT pg_advisory_xact_lock(731992183012)')

    const [existingAdmin] = await db
      .select({ adminCount: count() })
      .from(user)
      .where(eq(user.role, 'admin'))

    if (Number(existingAdmin.adminCount) > 0) {
      await lock.query('ROLLBACK')
      transactionOpen = false
      return json('Administrator setup has already been completed.', 409)
    }

    await auth.api.createUser({
      body: { name, email, password, role: 'admin' },
    })
    await lock.query('COMMIT')
    transactionOpen = false
    return json('Administrator account created. You can now sign in.', 201)
  } catch (error) {
    if (transactionOpen) await lock.query('ROLLBACK').catch(() => undefined)
    console.error('[v0] Administrator bootstrap failed:', error instanceof Error ? error.name : 'unknown error')
    return json('Unable to initialize administrator access.', 500)
  } finally {
    lock.release()
  }
}
