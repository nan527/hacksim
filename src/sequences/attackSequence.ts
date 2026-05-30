import { useHackSimStore } from '../store/useHackSimStore'
import { cities, latLngToVector3 } from '../data/cities'

export function runAttackSequence() {
  const store = useHackSimStore.getState()
  store.setActiveSequence('attack')
  store.clearAttackLines()

  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      const from = cities[Math.floor(Math.random() * cities.length)]
      let to = cities[Math.floor(Math.random() * cities.length)]
      while (to.name === from.name) to = cities[Math.floor(Math.random() * cities.length)]
      store.addAttackLine({
        id: crypto.randomUUID(),
        from: latLngToVector3(from.lat, from.lng, 2.02),
        to: latLngToVector3(to.lat, to.lng, 2.02),
        progress: 0,
        color: i % 3 === 0 ? '#ff6e40' : '#00ff41',
      })
    }, i * 300)
  }

  const messages = [
    { text: '[*] 启动全球攻击序列...', type: 'warning' as const },
    { text: '[*] 向 12 个节点部署载荷...', type: 'output' as const },
    { text: '[+] 节点 1 已攻陷', type: 'success' as const },
    { text: '[+] 节点 2 已攻陷', type: 'success' as const },
    { text: '[!] 节点 3 检测到防火墙', type: 'warning' as const },
    { text: '[+] 正在绕过防火墙...', type: 'output' as const },
    { text: '[+] 所有节点已攻陷', type: 'success' as const },
    { text: '[!] 系统已被入侵', type: 'error' as const },
  ]

  messages.forEach((msg, i) => {
    setTimeout(() => store.addTerminalLine(msg), i * 800 + 1000)
  })

  setTimeout(() => {
    store.setActiveSequence(null)
  }, 10000)
}
