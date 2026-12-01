import type { Note } from '../types/note'
import { isMonthKey, toMonthKey } from '../utils/month'

const STORAGE_KEY = 'myfinance:notes'

/**
 * Normaliza uma nota vinda do armazenamento ou de um backup, aplicando
 * migrações de versões antigas. Retorna `null` se o formato for inválido.
 */
export function normalizeNote(value: unknown): Note | null {
  if (!value || typeof value !== 'object') return null
  const raw = value as Record<string, unknown>

  if (
    typeof raw.id !== 'string' ||
    typeof raw.value !== 'number' ||
    typeof raw.description !== 'string' ||
    typeof raw.category !== 'string' ||
    typeof raw.createdAt !== 'number'
  ) {
    return null
  }

  return {
    id: raw.id,
    value: raw.value,
    description: raw.description,
    category: raw.category,
    createdAt: raw.createdAt,
    paid: typeof raw.paid === 'boolean' ? raw.paid : false,
    referenceMonth: isMonthKey(raw.referenceMonth)
      ? raw.referenceMonth
      : toMonthKey(new Date(raw.createdAt)),
  }
}

export function loadNotes(): Note[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return []

  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .map(normalizeNote)
      .filter((note): note is Note => note !== null)
  } catch {
    return []
  }
}

export function saveNotes(notes: Note[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
}
