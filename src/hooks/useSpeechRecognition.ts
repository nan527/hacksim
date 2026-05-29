import { useEffect, useRef, useCallback } from 'react'
import { useHackSimStore } from '../store/useHackSimStore'
import { cities, latLngToVector3 } from '../data/cities'

export function useSpeechRecognition() {
  const storeRef = useRef(useHackSimStore.getState())
  const { voiceEnabled } = useHackSimStore()

  useEffect(() => {
    return useHackSimStore.subscribe((state) => {
      storeRef.current = state
    })
  }, [])

  const handleCommand = useCallback((command: string) => {
    const cmd = command.toLowerCase().trim()
    const store = storeRef.current

    if (cmd.includes('hack')) {
      for (let i = 0; i < 8; i++) {
        setTimeout(() => {
          const from = cities[Math.floor(Math.random() * cities.length)]
          let to = cities[Math.floor(Math.random() * cities.length)]
          while (to.name === from.name) to = cities[Math.floor(Math.random() * cities.length)]
          store.addAttackLine({
            id: crypto.randomUUID(),
            from: latLngToVector3(from.lat, from.lng, 2.02),
            to: latLngToVector3(to.lat, to.lng, 2.02),
            progress: 0,
            color: '#00ff41',
          })
        }, i * 200)
      }
      store.addTerminalLine({ text: '> Voice: hack', type: 'input' })
    } else if (cmd.includes('crack')) {
      store.addTerminalLine({ text: '> Voice: crack', type: 'input' })
      store.setActiveSequence('crack')
    } else if (cmd.includes('scan')) {
      store.addTerminalLine({ text: '> Voice: scan', type: 'input' })
      store.setActiveSequence('scan')
    } else if (cmd.includes('download')) {
      store.addTerminalLine({ text: '> Voice: download', type: 'input' })
      store.setActiveSequence('download')
    } else if (cmd.includes('shield')) {
      store.addTerminalLine({ text: '> Voice: shield', type: 'input' })
    } else if (cmd.includes('stop')) {
      store.setActiveSequence(null)
      store.clearAttackLines()
      store.setPaused(false)
      store.addTerminalLine({ text: '> Voice: stop', type: 'input' })
    }
  }, [])

  useEffect(() => {
    if (!voiceEnabled) return

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition

    if (!SpeechRecognition) {
      console.warn('Speech Recognition not supported')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = false
    recognition.lang = 'en-US'

    recognition.onresult = (event: any) => {
      const last = event.results[event.results.length - 1]
      if (last.isFinal) {
        handleCommand(last[0].transcript)
      }
    }

    recognition.onerror = (event: any) => {
      console.warn('Speech recognition error:', event.error)
    }

    recognition.start()

    return () => {
      recognition.stop()
    }
  }, [voiceEnabled, handleCommand])
}
