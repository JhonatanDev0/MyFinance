import { useRegisterSW } from 'virtual:pwa-register/react'
import { ConfirmDialog } from './ConfirmDialog'

const UPDATE_CHECK_INTERVAL = 60 * 60 * 1000

/**
 * Mostra um popup quando uma nova versão do app foi publicada.
 * Verifica atualizações a cada hora e sempre que o app volta ao primeiro plano.
 */
export function UpdatePrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_swUrl, registration) {
      if (!registration) return

      const checkForUpdate = () => {
        if (registration.installing || !navigator.onLine) return
        registration.update().catch(() => {})
      }

      setInterval(checkForUpdate, UPDATE_CHECK_INTERVAL)
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checkForUpdate()
      })
    },
  })

  return (
    <ConfirmDialog
      open={needRefresh}
      title="Nova atualização disponível"
      message="Uma nova versão do MyFinance está pronta. Deseja atualizar agora?"
      confirmLabel="Atualizar"
      cancelLabel="Depois"
      onConfirm={() => updateServiceWorker(true)}
      onCancel={() => setNeedRefresh(false)}
    />
  )
}
