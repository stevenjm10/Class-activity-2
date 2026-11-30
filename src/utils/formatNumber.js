// Shows a result without floating point noise (0.1 + 0.2 gives 0.3) and with at most 10 decimals
export function formatNumber(value) {
  if (Number.isInteger(value)) return String(value) // whole numbers keep all their digits
  return String(Number(Number(value.toPrecision(15)).toFixed(10)))
}
