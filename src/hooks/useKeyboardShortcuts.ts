import { useEffect } from 'react'
import { useHackSimStore, MaskType } from '../store/useHackSimStore'
import { cities, latLngToVector3 } from '../data/cities'

const MASK_KEYS: Record<string, MaskType> = {
  '1': 'anonymous',
  '2': 'skull',
  '3': 'cyber',
  '4': 'matrix',
}

function generateRandomAttack() {
  const fromCity = cities[Math.floor(Math.random() * cities.length)]
  let toCity = cities[Math.floor(Math.random() * cities.length)]
  while (toCity.name === fromCity.name) {
    toCity = cities[Math.floor(Math.random() * cities.length)]
  }
  return {
    id: crypto.randomUUID(),
    from: latLngToVector3(fromCity.lat, fromCity.lng, 2.02),
    to: latLngToVector3(toCity.lat, toCity.lng, 2.02),
    progress: 0,
    color: '#00ff41',
  }
}

export function useKeyboardShortcuts() {
  const { setMask, setPaused, isPaused, addAttackLine, clearAttackLines } = useHackSimStore()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Mask switching
      if (MASK_KEYS[e.key]) {
        setMask(MASK_KEYS[e.key])
        return
      }

      switch (e.key) {
        case ' ':
          e.preventDefault()
          setPaused(!isPaused)
          break
        case 'Escape':
          break
        case 'F1':
          e.preventDefault()
          for (let i = 0; i < 8; i++) {
            setTimeout(() => addAttackLine(generateRandomAttack()), i * 200)
          }
          break
        case 'F2':
          e.preventDefault()
          break
        case 'F3':
          e.preventDefault()
          break
        case 'F4':
          e.preventDefault()
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [setMask, setPaused, isPaused, addAttackLine, clearAttackLines])
}
