import { create } from 'zustand'

export type MaskType = 'anonymous' | 'skull' | 'cyber' | 'matrix'
export type SequenceType = 'attack' | 'crack' | 'scan' | 'download' | null

export interface AttackLine {
  id: string
  from: [number, number, number]
  to: [number, number, number]
  progress: number
  color: string
}

export interface TerminalLine {
  id: string
  text: string
  type: 'input' | 'output' | 'success' | 'error' | 'warning'
  timestamp: number
}

export interface MetricsData {
  packetsPerSec: number
  activeThreats: number
  nodesCompromised: number
  totalNodes: number
  dataExfiltrated: number
  totalData: number
}

interface HandGestureData {
  handCenter: { x: number; y: number } | null
  pinchDistance: number | null
  gesture: string | null
  lastAction: string | null
}

interface HackSimStore {
  // Earth
  isPaused: boolean
  attackLines: AttackLine[]
  setPaused: (paused: boolean) => void
  addAttackLine: (line: AttackLine) => void
  updateAttackLines: (lines: AttackLine[]) => void
  clearAttackLines: () => void

  // Face
  currentMask: MaskType
  faceDetected: boolean
  setMask: (mask: MaskType) => void
  setFaceDetected: (detected: boolean) => void

  // Terminal
  terminalHistory: TerminalLine[]
  addTerminalLine: (line: Omit<TerminalLine, 'id' | 'timestamp'>) => void
  clearTerminal: () => void

  // Metrics
  metrics: MetricsData
  updateMetrics: (metrics: Partial<MetricsData>) => void

  // Sequences
  activeSequence: SequenceType
  setActiveSequence: (seq: SequenceType) => void

  // Controls
  voiceEnabled: boolean
  gestureEnabled: boolean
  toggleVoice: () => void
  toggleGesture: () => void

  // Hand gesture data
  handGesture: HandGestureData
  setHandGesture: (data: Partial<HandGestureData>) => void
}

export const useHackSimStore = create<HackSimStore>((set) => ({
  // Earth
  isPaused: false,
  attackLines: [],
  setPaused: (paused) => set({ isPaused: paused }),
  addAttackLine: (line) =>
    set((state) => ({ attackLines: [...state.attackLines, line] })),
  updateAttackLines: (lines) => set({ attackLines: lines }),
  clearAttackLines: () => set({ attackLines: [] }),

  // Face
  currentMask: 'anonymous',
  faceDetected: false,
  setMask: (mask) => set({ currentMask: mask }),
  setFaceDetected: (detected) => set({ faceDetected: detected }),

  // Terminal
  terminalHistory: [],
  addTerminalLine: (line) =>
    set((state) => ({
      terminalHistory: [
        ...state.terminalHistory,
        { ...line, id: crypto.randomUUID(), timestamp: Date.now() },
      ],
    })),
  clearTerminal: () => set({ terminalHistory: [] }),

  // Metrics
  metrics: {
    packetsPerSec: 0,
    activeThreats: 0,
    nodesCompromised: 0,
    totalNodes: 1024,
    dataExfiltrated: 0,
    totalData: 10,
  },
  updateMetrics: (partial) =>
    set((state) => ({ metrics: { ...state.metrics, ...partial } })),

  // Sequences
  activeSequence: null,
  setActiveSequence: (seq) => set({ activeSequence: seq }),

  // Controls
  voiceEnabled: false,
  gestureEnabled: false,
  toggleVoice: () => set((state) => ({ voiceEnabled: !state.voiceEnabled })),
  toggleGesture: () =>
    set((state) => ({ gestureEnabled: !state.gestureEnabled })),

  // Hand gesture data
  handGesture: { handCenter: null, pinchDistance: null, gesture: null, lastAction: null },
  setHandGesture: (data) =>
    set((state) => ({ handGesture: { ...state.handGesture, ...data } })),
}))
