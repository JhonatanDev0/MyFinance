export interface Note {
  id: string
  value: number
  description: string
  category: string
  /** Mês de referência da conta, no formato `YYYY-MM`. */
  referenceMonth: string
  createdAt: number
  paid: boolean
}

export type NoteInput = Omit<Note, 'id' | 'createdAt' | 'paid'>
