import { count, desc, eq } from 'drizzle-orm'
import { headers } from 'next/headers'
import { InfoPage } from '@/components/info-page'
import { AdminAccessPanel } from '@/components/admin-access-panel'
import { AdminParticipantList } from '@/components/admin-participant-list'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { participant, user } from '@/lib/db/schema'

export const metadata = { title: 'Administrator access — MindGate', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const [adminCount] = await db.select({ value: count() }).from(user).where(eq(user.role, 'admin'))
  const session = await auth.api.getSession({ headers: await headers() })

  if (session?.user.role === 'admin') {
    const [participantCount] = await db.select({ value: count() }).from(participant)
    const participantRows = await db.select({
      id: participant.id,
      fullName: participant.fullName,
      phoneCiphertext: participant.phoneCiphertext,
      createdAt: participant.createdAt,
    }).from(participant).orderBy(desc(participant.createdAt)).limit(100)

    return <InfoPage eyebrow="ADMINISTRATOR ACCESS" title={<>A secure space<br /><em className="font-serif">for the work.</em></>} lead="Review registration details submitted by people interested in the MindGate community."><section className="admin-dashboard" aria-labelledby="admin-dashboard-heading"><p className="eyebrow">MINDGATE OPERATIONS</p><h2 id="admin-dashboard-heading">Administrator workspace</h2><p>Signed in as {session.user.email}. Phone numbers are revealed only in this protected administrator view.</p><AdminAccessPanel mode="sign-out" /></section><AdminParticipantList participants={participantRows} total={Number(participantCount.value)} /></InfoPage>
  }

  const mode = Number(adminCount.value) === 0
    ? process.env.ADMIN_BOOTSTRAP_SECRET ? 'bootstrap' : 'unavailable'
    : session ? 'unauthorized' : 'sign-in'

  return <InfoPage eyebrow="ADMINISTRATOR ACCESS" title={<>A secure space<br /><em className="font-serif">for the work.</em></>} lead={mode === 'bootstrap' ? 'Establish the first administrator account using the one-time setup secret.' : 'Sign in to the protected MindGate administration area.'}><AdminAccessPanel mode={mode} /></InfoPage>
}
