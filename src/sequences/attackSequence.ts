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
    { text: '[*] Initiating global attack sequence...', type: 'warning' as const },
    { text: '[*] Deploying payload to 12 nodes...', type: 'output' as const },
    { text: '[+] Node 1 compromised', type: 'success' as const },
    { text: '[+] Node 2 compromised', type: 'success' as const },
    { text: '[!] Firewall detected on Node 3', type: 'warning' as const },
    { text: '[+] Bypassing firewall...', type: 'output' as const },
    { text: '[+] All nodes compromised', type: 'success' as const },
    { text: '[!] SYSTEM COMPROMISED', type: 'error' as const },
  ]

  messages.forEach((msg, i) => {
    setTimeout(() => store.addTerminalLine(msg), i * 800 + 1000)
  })

  setTimeout(() => {
    store.setActiveSequence(null)
  }, 10000)
}
