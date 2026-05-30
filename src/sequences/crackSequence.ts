import { useHackSimStore } from '../store/useHackSimStore'

export function runCrackSequence() {
  const store = useHackSimStore.getState()
  store.setActiveSequence('crack')

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'
  const password = 'R00t#2026!'
  let found = ''

  const messages: { text: string; type: 'input' | 'output' | 'success' | 'warning' }[] = [
    { text: 'hydra -l admin -P /usr/share/wordlists/rockyou.txt', type: 'input' },
    { text: '[*] 启动暴力破解攻击...', type: 'output' },
  ]

  messages.forEach((msg, i) => {
    setTimeout(() => store.addTerminalLine(msg), i * 400)
  })

  let delay = 1000
  for (let i = 0; i < password.length; i++) {
    for (let j = 0; j < 5; j++) {
      setTimeout(() => {
        const randomChar = chars[Math.floor(Math.random() * chars.length)]
        store.addTerminalLine({ text: `  尝试: ${found}${randomChar}...`, type: 'output' })
      }, delay)
      delay += 100
    }
    setTimeout(() => {
      found += password[i]
      store.addTerminalLine({ text: `  [+] 已破解: ${found}`, type: 'success' })
    }, delay)
    delay += 200
  }

  setTimeout(() => {
    store.addTerminalLine({ text: `[访问已授权] 密码: ${password}`, type: 'success' })
  }, delay + 500)

  setTimeout(() => {
    store.setActiveSequence(null)
  }, delay + 3000)
}
