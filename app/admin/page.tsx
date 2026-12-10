import { count, eq } from 'drizzle-orm'
import { headers } from 'next/headers'
import { InfoPage } from '@/components/info-page'
import { AdminAccessPanel } from '@/components/admin-access-panel'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { user } from '@/lib/db/schema'

export const metadata = { title: 'Administrator access — MindGate', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const [adminCount] = await db.select({ value: count() }).from(user).where(eq(user.role, 'admin'))
  const session = await auth.api.getSession({ headers: await headers() })

  if (session?.user.role === 'admin') {
    return <InfoPage eyebrow="ADMINISTRATOR ACCESS" title={<>A secure space<br /><em className="font-serif">for the work.</em></>} lead="Administrator access is active. This protected workspace is ready for participant operations as those modules are added."><section className="admin-dashboard" aria-labelledby="admin-dashboard-heading"><p className="eyebrow">MINDGATE OPERATIONS</p><h2 id="admin-dashboard-heading">Administrator workspace</h2><p>Signed in as {session.user.email}. Participant records remain protected behind this server-verified administrator session.</p><AdminAccessPanel mode="sign-out" /></section></InfoPage>
  }

  const mode = Number(adminCount.value) === 0
    ? process.env.ADMIN_BOOTSTRAP_SECRET ? 'bootstrap' : 'unavailable'
    : session ? 'unauthorized' : 'sign-in'

  return <InfoPage eyebrow="ADMINISTRATOR ACCESS" title={<>A secure space<br /><em className="font-serif">for the work.</em></>} lead={mode === 'bootstrap' ? 'Establish the first administrator account using the one-time setup secret.' : 'Sign in to the protected MindGate administration area.'}><AdminAccessPanel mode={mode} /></InfoPage>
}
