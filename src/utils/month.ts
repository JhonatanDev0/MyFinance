/** Converte uma data para a chave de mês `YYYY-MM`. */
export function toMonthKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${date.getFullYear()}-${month}`
}

export function currentMonthKey(): string {
  return toMonthKey(new Date())
}

export function isMonthKey(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(value)
}

function parseMonthKey(key: string): Date {
  const [year, month] = key.split('-').map(Number)
  return new Date(year, month - 1, 1)
}

/** Soma (ou subtrai) meses de uma chave `YYYY-MM`. */
export function shiftMonth(key: string, delta: number): string {
  const date = parseMonthKey(key)
  date.setMonth(date.getMonth() + delta)
  return toMonthKey(date)
}

/** Ex.: `2026-12` → `Dezembro de 2026`. */
export function formatMonthLabel(key: string): string {
  const label = parseMonthKey(key).toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  })
  return label.charAt(0).toUpperCase() + label.slice(1)
}
