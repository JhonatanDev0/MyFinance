import type { Note } from '../types/note'
import { formatCurrency } from '../utils/currency'
import { formatMonthLabel } from '../utils/month'
import { NoteItem } from './NoteItem'

interface NoteListProps {
  notes: Note[]
  onEdit: (note: Note) => void
  onRemove: (id: string) => void
  onTogglePaid: (id: string) => void
}

interface MonthGroup {
  key: string
  notes: Note[]
  pending: number
}

/** Agrupa notas já ordenadas por mês de referência. */
function groupByMonth(notes: Note[]): MonthGroup[] {
  const groups: MonthGroup[] = []

  for (const note of notes) {
    let group = groups.at(-1)
    if (group?.key !== note.referenceMonth) {
      group = { key: note.referenceMonth, notes: [], pending: 0 }
      groups.push(group)
    }

    group.notes.push(note)
    if (!note.paid) group.pending += note.value
  }

  return groups
}

export function NoteList({ notes, onEdit, onRemove, onTogglePaid }: NoteListProps) {
  if (notes.length === 0) {
    return (
      <section className="section">
        <p className="section-label">Contas</p>
        <div className="card">
          <div className="empty-state">
            <span className="empty-state__icon" aria-hidden="true">
              📝
            </span>
            <p className="empty-state__title">Nenhuma conta ainda</p>
            <p className="empty-state__subtitle">
              Adicione uma conta para começar.
            </p>
          </div>
        </div>
      </section>
    )
  }

  const groups = groupByMonth(notes)

  return (
    <>
      {groups.map((group) => {
        const allPaid = group.pending === 0

        return (
          <section className="section" key={group.key}>
            <div className="month-header">
              <p className="section-label">{formatMonthLabel(group.key)}</p>
              <span
                className={`month-header__subtotal ${allPaid ? 'positive' : 'negative'}`}
              >
                {allPaid ? 'Tudo pago' : `A pagar ${formatCurrency(group.pending)}`}
              </span>
            </div>
            <div className="card">
              {group.notes.map((note) => (
                <NoteItem
                  key={note.id}
                  note={note}
                  onEdit={onEdit}
                  onRemove={onRemove}
                  onTogglePaid={onTogglePaid}
                />
              ))}
            </div>
          </section>
        )
      })}
    </>
  )
}
