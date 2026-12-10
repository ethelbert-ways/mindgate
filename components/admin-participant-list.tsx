import { revealPhoneNumber } from '@/lib/phone-protection'

type ParticipantRecord = {
  id: string
  fullName: string
  phoneCiphertext: string
  createdAt: Date
}

const dateFormatter = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'short' })

export function AdminParticipantList({ participants, total }: { participants: ParticipantRecord[]; total: number }) {
  return (
    <section className="admin-participants" aria-labelledby="participant-list-heading">
      <div className="admin-participants-heading">
        <div>
          <p className="eyebrow">REGISTRATION REVIEW</p>
          <h2 id="participant-list-heading">Participant submissions</h2>
        </div>
        <p className="admin-participant-count">{total} {total === 1 ? 'submission' : 'submissions'}</p>
      </div>
      {participants.length === 0 ? (
        <p className="admin-participants-empty">No submissions yet. New registrations will appear here.</p>
      ) : (
        <div className="admin-participant-list">
          {participants.map((entry) => {
            const phoneNumber = revealPhoneNumber(entry.phoneCiphertext)
            return <article className="admin-participant" key={entry.id}>
              <div className="admin-participant-details">
                <h3>{entry.fullName}</h3>
                <a href={`tel:${phoneNumber}`}>{phoneNumber}</a>
              </div>
              <time dateTime={entry.createdAt.toISOString()}>{dateFormatter.format(entry.createdAt)}</time>
            </article>
          })}
        </div>
      )}
      {total > participants.length && <p className="admin-participants-note">Showing the most recent {participants.length} submissions.</p>}
    </section>
  )
}
