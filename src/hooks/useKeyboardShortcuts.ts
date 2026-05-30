import { useEffect } from 'react'
import { useHackSimStore } from '../store/useHackSimStore'
import type { MaskType } from '../store/useHackSimStore'
import { runAttackSequence } from '../sequences/attackSequence'
import { runCrackSequence } from '../sequences/crackSequence'
import { runScanSequence } from '../sequences/scanSequence'
import { runDownloadSequence } from '../sequences/downloadSequence'

const MASK_KEYS: Record<string, MaskType> = {
  '1': 'anonymous',
  '2': 'skull',
  '3': 'cyber',
  '4': 'matrix',
}

export function useKeyboardShortcuts() {
  const { setMask, setPaused, isPaused } = useHackSimStore()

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
          runAttackSequence()
          break
        case 'F2':
          e.preventDefault()
          runCrackSequence()
          break
        case 'F3':
          e.preventDefault()
          runScanSequence()
          break
        case 'F4':
          e.preventDefault()
          runDownloadSequence()
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [setMask, setPaused, isPaused])
}
