export function formatCurrency(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

/** Limite de dígitos do campo de valor (até R$ 9.999.999.999,99). */
const MAX_DIGITS = 12

/**
 * Máscara de valor: considera só os dígitos digitados, tratando os dois
 * últimos como centavos. Ex.: "12345" → 12345 centavos (R$ 123,45).
 */
export function inputToCents(text: string): number {
  const digits = text.replace(/\D/g, '').slice(0, MAX_DIGITS)
  return Number(digits)
}

/** Ex.: 12345 → "123,45". Zero vira string vazia para mostrar o placeholder. */
export function centsToInput(cents: number): string {
  if (cents === 0) return ''
  return (cents / 100).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}
