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

    // Chinese commands
    if (cmd.includes('攻击') || cmd.includes('hack') || cmd.includes('入侵')) {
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
      store.addTerminalLine({ text: '> 语音指令: 攻击', type: 'success' })
    } else if (cmd.includes('破解') || cmd.includes('密码') || cmd.includes('crack')) {
      store.addTerminalLine({ text: '> 语音指令: 破解', type: 'success' })
      store.setActiveSequence('crack')
    } else if (cmd.includes('扫描') || cmd.includes('scan') || cmd.includes('探测')) {
      store.addTerminalLine({ text: '> 语音指令: 扫描', type: 'success' })
      store.setActiveSequence('scan')
    } else if (cmd.includes('下载') || cmd.includes('download') || cmd.includes('窃取')) {
      store.addTerminalLine({ text: '> 语音指令: 下载', type: 'success' })
      store.setActiveSequence('download')
    } else if (cmd.includes('防护') || cmd.includes('shield') || cmd.includes('防御')) {
      store.addTerminalLine({ text: '> 语音指令: 防护', type: 'warning' })
    } else if (cmd.includes('停止') || cmd.includes('stop') || cmd.includes('取消')) {
      store.setActiveSequence(null)
      store.clearAttackLines()
      store.setPaused(false)
      store.addTerminalLine({ text: '> 语音指令: 停止', type: 'error' })
    }

    store.setHandGesture({ lastAction: cmd })
    setTimeout(() => store.setHandGesture({ lastAction: null }), 2000)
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
    recognition.lang = 'zh-CN'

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
