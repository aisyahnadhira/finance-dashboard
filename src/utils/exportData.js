function downloadBlob(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.rel = 'noopener'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}

function escapeCsvCell(value) {
  const s = String(value ?? '')
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`
  return s
}

export function exportTransactionsJson(transactions) {
  const body = JSON.stringify(transactions, null, 2)
  downloadBlob(body, `transactions-${Date.now()}.json`, 'application/json;charset=utf-8')
}

export function exportTransactionsCsv(transactions) {
  const headers = ['id', 'date', 'amount', 'category', 'type']
  const lines = [
    headers.join(','),
    ...transactions.map((row) =>
      headers.map((h) => escapeCsvCell(row[h])).join(','),
    ),
  ]
  const csv = '\uFEFF' + lines.join('\r\n')
  downloadBlob(csv, `transactions-${Date.now()}.csv`, 'text/csv;charset=utf-8')
}
