import { useHackSimStore } from '../store/useHackSimStore'

export function runDownloadSequence() {
  const store = useHackSimStore.getState()
  store.setActiveSequence('download')

  const files = [
    { name: 'SECRET_PLANS.pdf', size: '2.4MB' },
    { name: 'CLASSIFIED.docx', size: '1.8MB' },
    { name: 'PASSWORDS.db', size: '0.5MB' },
    { name: 'TARGET_LIST.xlsx', size: '1.2MB' },
    { name: 'NETWORK_MAP.pptx', size: '3.1MB' },
  ]

  store.addTerminalLine({ text: 'scp -r target:/classified/ ./loot/', type: 'input' })

  let delay = 500
  files.forEach((file) => {
    setTimeout(() => {
      store.addTerminalLine({
        text: `DOWNLOADING: ${file.name} [${file.size}]`,
        type: 'output',
      })
    }, delay)
    delay += 800

    for (let pct = 0; pct <= 100; pct += 20) {
      setTimeout(() => {
        const filled = Math.floor(pct / 5)
        const bar = '■'.repeat(filled) + '□'.repeat(20 - filled)
        store.addTerminalLine({ text: `  [${bar}] ${pct}%`, type: 'output' })
      }, delay)
      delay += 200
    }

    setTimeout(() => {
      store.addTerminalLine({ text: `  [+] ${file.name} complete`, type: 'success' })
    }, delay)
    delay += 300
  })

  setTimeout(() => {
    store.addTerminalLine({
      text: `Transfer complete. ${files.length} files (9.0MB)`,
      type: 'success',
    })
    store.setActiveSequence(null)
  }, delay + 500)
}
