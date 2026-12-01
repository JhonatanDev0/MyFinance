import { useState } from 'react'
import { BackupControls } from './components/BackupControls'
import { ConfirmDialog } from './components/ConfirmDialog'
import { NoteForm } from './components/NoteForm'
import { NoteList } from './components/NoteList'
import { TotalCard } from './components/TotalCard'
import { UpdatePrompt } from './components/UpdatePrompt'
import { useNotes } from './hooks/useNotes'
import type { Note, NoteInput } from './types/note'

interface ConfirmState {
  title: string
  message: string
  confirmLabel: string
  destructive?: boolean
  onConfirm: () => void
}

function App() {
  const {
    notes,
    totals,
    categories,
    addNote,
    updateNote,
    removeNote,
    replaceNotes,
    togglePaid,
  } = useNotes()
  const [editingNote, setEditingNote] = useState<Note | null>(null)
  const [confirmState, setConfirmState] = useState<ConfirmState | null>(null)

  function handleSubmit(input: NoteInput) {
    if (editingNote) {
      updateNote(editingNote.id, input)
      setEditingNote(null)
    } else {
      addNote(input)
    }
  }

  function handleRemove(id: string) {
    const note = notes.find((item) => item.id === id)
    if (!note) return

    setConfirmState({
      title: 'Excluir conta',
      message: `Excluir "${note.description}"? Essa ação não pode ser desfeita.`,
      confirmLabel: 'Excluir',
      destructive: true,
      onConfirm: () => {
        removeNote(id)
        if (editingNote?.id === id) setEditingNote(null)
        setConfirmState(null)
      },
    })
  }

  function handleRequestImport(importedNotes: Note[]) {
    setConfirmState({
      title: 'Importar backup',
      message: `Isso vai substituir suas ${notes.length} contas atuais pelas ${importedNotes.length} do arquivo. Essa ação não pode ser desfeita.`,
      confirmLabel: 'Importar',
      destructive: true,
      onConfirm: () => {
        replaceNotes(importedNotes)
        setEditingNote(null)
        setConfirmState(null)
      },
    })
  }

  return (
    <main className="page">
      <h1 className="large-title">MyFinance</h1>

      <section className="section">
        <TotalCard pending={totals.pending} paid={totals.paid} />
      </section>

      <section className="section">
        <p className="section-label">
          {editingNote ? 'Editar conta' : 'Nova conta'}
        </p>
        <NoteForm
          key={editingNote?.id ?? 'new'}
          initialNote={editingNote ?? undefined}
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={editingNote ? () => setEditingNote(null) : undefined}
        />
      </section>

      <NoteList
        notes={notes}
        onEdit={setEditingNote}
        onRemove={handleRemove}
        onTogglePaid={togglePaid}
      />

      <section className="section">
        <p className="section-label">Backup</p>
        <BackupControls notes={notes} onRequestImport={handleRequestImport} />
      </section>

      <ConfirmDialog
        open={confirmState !== null}
        title={confirmState?.title ?? ''}
        message={confirmState?.message ?? ''}
        confirmLabel={confirmState?.confirmLabel ?? ''}
        destructive={confirmState?.destructive}
        onConfirm={() => confirmState?.onConfirm()}
        onCancel={() => setConfirmState(null)}
      />

      <UpdatePrompt />
    </main>
  )
}

export default App
