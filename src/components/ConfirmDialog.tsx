import { useEffect, useId, useRef, useState } from 'react'

const CLOSE_DURATION = 150

interface ConfirmDialogProps {
  open: boolean
  title: string
  message: string
  confirmLabel: string
  cancelLabel?: string
  destructive?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel = 'Cancelar',
  destructive,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const titleId = useId()
  const messageId = useId()
  const cancelButtonRef = useRef<HTMLButtonElement>(null)
  const [prevOpen, setPrevOpen] = useState(open)
  const [closing, setClosing] = useState(false)
  const [content, setContent] = useState({
    title,
    message,
    confirmLabel,
    destructive,
  })

  if (open !== prevOpen) {
    setPrevOpen(open)
    setClosing(!open)
  }

  if (
    open &&
    (content.title !== title ||
      content.message !== message ||
      content.confirmLabel !== confirmLabel ||
      content.destructive !== destructive)
  ) {
    setContent({ title, message, confirmLabel, destructive })
  }

  useEffect(() => {
    if (!closing) return
    const timeout = setTimeout(() => setClosing(false), CLOSE_DURATION)
    return () => clearTimeout(timeout)
  }, [closing])

  useEffect(() => {
    if (!open) return
    // Foca o botão de cancelar sem exibir o anel de foco: o popup pode abrir
    // sem interação (ex.: aviso de atualização) e o anel ficaria cortado.
    cancelButtonRef.current?.focus({ focusVisible: false })

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onCancel()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onCancel])

  if (!open && !closing) return null

  return (
    <div
      className={`modal-overlay ${closing ? 'closing' : ''}`}
      onClick={onCancel}
    >
      <div
        className={`modal-card ${closing ? 'closing' : ''}`}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={messageId}
        onClick={(event) => event.stopPropagation()}
      >
        <p className="modal-title" id={titleId}>
          {content.title}
        </p>
        <p className="modal-message" id={messageId}>
          {content.message}
        </p>
        <div className="modal-actions">
          <button
            type="button"
            className="btn-text"
            ref={cancelButtonRef}
            onClick={onCancel}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className={`btn-text ${content.destructive ? 'destructive' : ''}`}
            onClick={onConfirm}
          >
            {content.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
