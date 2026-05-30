import { useHackSimStore } from '../store/useHackSimStore'

export function runScanSequence() {
  const store = useHackSimStore.getState()
  store.setActiveSequence('scan')

  const messages: { text: string; type: 'input' | 'output' | 'success' | 'warning' }[] = [
    { text: 'nmap -sn 192.168.1.0/24', type: 'input' },
    { text: '[*] 扫描 256 台主机...', type: 'output' },
    { text: '[■■■■■■■■■■■■■■■■■■■■] 100%', type: 'output' },
    { text: '[+] 发现 47 台活跃主机', type: 'success' },
    { text: '', type: 'output' },
    { text: '端口     状态  服务', type: 'output' },
    { text: '22/tcp   开放  ssh', type: 'output' },
    { text: '80/tcp   开放  http', type: 'output' },
    { text: '443/tcp  开放  https', type: 'output' },
    { text: '3306/tcp 开放  mysql', type: 'warning' },
    { text: '5432/tcp 开放  postgresql', type: 'warning' },
    { text: '8080/tcp 开放  http-proxy', type: 'output' },
    { text: '', type: 'output' },
    { text: '[!] 检测到入侵 - 端口 3306 存在漏洞', type: 'error' },
  ]

  messages.forEach((msg, i) => {
    setTimeout(() => store.addTerminalLine(msg), i * 500)
  })

  setTimeout(() => {
    store.setActiveSequence(null)
  }, messages.length * 500 + 2000)
}
