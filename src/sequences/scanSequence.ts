import { useHackSimStore } from '../store/useHackSimStore'

export function runScanSequence() {
  const store = useHackSimStore.getState()
  store.setActiveSequence('scan')

  const messages: { text: string; type: 'input' | 'output' | 'success' | 'warning' }[] = [
    { text: 'nmap -sn 192.168.1.0/24', type: 'input' },
    { text: '[*] Scanning 256 hosts...', type: 'output' },
    { text: '[■■■■■■■■■■■■■■■■■■■■] 100%', type: 'output' },
    { text: '[+] Found 47 active hosts', type: 'success' },
    { text: '', type: 'output' },
    { text: 'PORT     STATE  SERVICE', type: 'output' },
    { text: '22/tcp   open   ssh', type: 'output' },
    { text: '80/tcp   open   http', type: 'output' },
    { text: '443/tcp  open   https', type: 'output' },
    { text: '3306/tcp open   mysql', type: 'warning' },
    { text: '5432/tcp open   postgresql', type: 'warning' },
    { text: '8080/tcp open   http-proxy', type: 'output' },
    { text: '', type: 'output' },
    { text: '[!] BREACH DETECTED - Vulnerability found on port 3306', type: 'error' },
  ]

  messages.forEach((msg, i) => {
    setTimeout(() => store.addTerminalLine(msg), i * 500)
  })

  setTimeout(() => {
    store.setActiveSequence(null)
  }, messages.length * 500 + 2000)
}
