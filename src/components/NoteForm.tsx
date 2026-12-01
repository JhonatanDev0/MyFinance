import { useLayoutEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { Note, NoteInput } from '../types/note'
import { centsToInput, inputToCents } from '../utils/currency'
import { currentMonthKey, formatMonthLabel, shiftMonth } from '../utils/month'

interface NoteFormProps {
  initialNote?: Note
  categories: string[]
  onSubmit: (input: NoteInput) => void
  onCancel?: () => void
}

interface FormErrors {
  value?: string
  description?: string
}

export function NoteForm({
  initialNote,
  categories,
  onSubmit,
  onCancel,
}: NoteFormProps) {
  const [referenceMonth, setReferenceMonth] = useState(
    initialNote?.referenceMonth ?? currentMonthKey(),
  )
  const [cents, setCents] = useState(
    initialNote ? Math.round(initialNote.value * 100) : 0,
  )
  const [description, setDescription] = useState(
    initialNote?.description ?? '',
  )
  const [category, setCategory] = useState(initialNote?.category ?? '')
  const [errors, setErrors] = useState<FormErrors>({})
  const [showSuggestions, setShowSuggestions] = useState(false)
  const hideSuggestionsTimeout = useRef<ReturnType<typeof setTimeout>>(undefined)
  const formRef = useRef<HTMLFormElement>(null)
  const valueInputRef = useRef<HTMLInputElement>(null)

  // Ao entrar em modo de edição, leva a tela até o formulário e foca o valor.
  // useLayoutEffect roda ainda dentro do clique em "Editar", o que permite ao
  // iOS abrir o teclado.
  useLayoutEffect(() => {
    if (!initialNote) return
    const input = valueInputRef.current
    if (!input) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    input.focus({ preventScroll: true })
    input.setSelectionRange(input.value.length, input.value.length)
    formRef.current?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }, [initialNote])

  const suggestions = categories.filter(
    (option) =>
      option.toLowerCase() !== category.trim().toLowerCase() &&
      option.toLowerCase().includes(category.trim().toLowerCase()),
  )

  function handleSubmit(event: FormEvent) {
    event.preventDefault()

    const newErrors: FormErrors = {}
    if (cents <= 0) {
      newErrors.value = 'Informe um valor maior que zero.'
    }
    if (!description.trim()) {
      newErrors.description = 'Informe uma descrição.'
    }
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    onSubmit({
      referenceMonth,
      value: cents / 100,
      description: description.trim(),
      category: category.trim(),
    })

    if (!initialNote) {
      setCents(0)
      setDescription('')
      setCategory('')
    }
  }

  return (
    <form ref={formRef} className="note-form" onSubmit={handleSubmit}>
      <div className="card month-picker">
        <button
          type="button"
          className="month-picker__arrow"
          aria-label="Mês anterior"
          onClick={() => setReferenceMonth((month) => shiftMonth(month, -1))}
        >
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M10 3L5 8L10 13"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div className="month-picker__label">
          <span className="month-picker__caption">Mês de referência</span>
          <span className="month-picker__value" aria-live="polite">
            {formatMonthLabel(referenceMonth)}
          </span>
        </div>
        <button
          type="button"
          className="month-picker__arrow"
          aria-label="Próximo mês"
          onClick={() => setReferenceMonth((month) => shiftMonth(month, 1))}
        >
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M6 3L11 8L6 13"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="card field-card">
        <div className="field-row">
          <span className="field-row__prefix">R$</span>
          <input
            ref={valueInputRef}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            aria-label="Valor"
            placeholder="0,00"
            value={centsToInput(cents)}
            onChange={(event) => setCents(inputToCents(event.target.value))}
          />
        </div>
        {errors.value && <p className="field-error">{errors.value}</p>}

        <div className="field-row">
          <input
            type="text"
            placeholder="Descrição"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>
        {errors.description && (
          <p className="field-error">{errors.description}</p>
        )}

        <div className="field-row category-field">
          <input
            type="text"
            placeholder="Categoria"
            autoComplete="off"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            onFocus={() => {
              clearTimeout(hideSuggestionsTimeout.current)
              setShowSuggestions(true)
            }}
            onBlur={() => {
              hideSuggestionsTimeout.current = setTimeout(
                () => setShowSuggestions(false),
                100,
              )
            }}
          />
          {showSuggestions && suggestions.length > 0 && (
            <ul className="category-suggestions">
              {suggestions.map((option) => (
                <li key={option}>
                  <button
                    type="button"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => {
                      setCategory(option)
                      setShowSuggestions(false)
                    }}
                  >
                    {option}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {initialNote ? 'Salvar' : 'Adicionar'}
        </button>
        {initialNote && onCancel && (
          <button type="button" className="btn-text" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
