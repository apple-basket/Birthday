// Only fetch the self-contained edition when the visitor requests a copy.
export async function saveGift(data) {
  const response = await fetch('./keepsake.html')
  if (!response.ok) throw Error('File unavailable')
  const template = await response.text()
  if (!template.includes('/*YOUR_WISH*/null')) throw Error('Invalid template')
  const safe = JSON.stringify(data).replaceAll('<', '\\u003c')
  const file = new Blob([template.replace('/*YOUR_WISH*/null', () => safe)], {
    type: 'text/html;charset=utf-8',
  })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = 'Birthday-Exhibition.html'
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}
