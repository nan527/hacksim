import { useEffect, useRef, useCallback, useState } from 'react'
import { useHackSimStore } from '../store/useHackSimStore'
import { cities, latLngToVector3 } from '../data/cities'

export type Gesture = 'fist' | 'open' | 'point' | 'peace' | 'pinch' | null

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve()
      return
    }
    const script = document.createElement('script')
    script.src = src
    script.crossOrigin = 'anonymous'
    script.onload = () => resolve()
    script.onerror = () => reject(new Error(`Failed to load ${src}`))
    document.head.appendChild(script)
  })
}

function dist2D(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2)
}

function detectGesture(landmarks: any[]): Gesture {
  if (!landmarks || landmarks.length < 21) return null

  // Use Y-axis comparison with wrist-relative thresholds
  // This is more robust than pure angle-based detection
  const wrist = landmarks[0]
  const middleMcp = landmarks[9]
  const palmSize = dist2D(wrist, middleMcp)

  // Finger tip and MCP positions
  const indexTip = landmarks[8]
  const indexMcp = landmarks[5]
  const middleTip = landmarks[12]
  const middleMcpPos = landmarks[9]
  const ringTip = landmarks[16]
  const ringMcp = landmarks[13]
  const pinkyTip = landmarks[20]
  const pinkyMcp = landmarks[17]
  const thumbTip = landmarks[4]

  // A finger is "extended" if its tip is significantly above its MCP (in screen coords, y is down)
  // Use palmSize-relative threshold for different hand sizes/distances
  const threshold = palmSize * 0.3

  const indexExtended = indexTip.y < indexMcp.y - threshold
  const middleExtended = middleTip.y < middleMcpPos.y - threshold
  const ringExtended = ringTip.y < ringMcp.y - threshold
  const pinkyExtended = pinkyTip.y < pinkyMcp.y - threshold

  // Pinch: thumb tip close to index tip
  const pinchDist = dist2D(thumbTip, indexTip)
  const isPinching = pinchDist < palmSize * 0.3

  // Classification (order matters — check specific patterns first)
  if (isPinching && !middleExtended && !ringExtended && !pinkyExtended) {
    return 'pinch'
  }
  if (!indexExtended && !middleExtended && !ringExtended && !pinkyExtended) {
    return 'fist'
  }
  if (indexExtended && middleExtended && ringExtended && pinkyExtended) {
    return 'open'
  }
  if (indexExtended && !middleExtended && !ringExtended && !pinkyExtended) {
    return 'point'
  }
  if (indexExtended && middleExtended && !ringExtended && !pinkyExtended) {
    return 'peace'
  }

  return null
}

// Exponential smoothing
function smoothValue(current: number, target: number, smoothing: number): number {
  return current + (target - current) * smoothing
}

export function useMediaPipeHands() {
  const [gesture, setGesture] = useState<Gesture>(null)
  const { setPaused, isPaused, addAttackLine, gestureEnabled, setHandGesture } = useHackSimStore()
  const lastGestureRef = useRef<Gesture>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const smoothedPosRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 })
  const smoothedPinchRef = useRef<number>(0)
  const lastRawPosRef = useRef<{ x: number; y: number } | null>(null)
  const lastActionTimeRef = useRef<number>(0)

  const initHands = useCallback(async () => {
    if (!gestureEnabled) return

    try {
      await loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js')
      await loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js')

      const Hands = (window as any).Hands
      const Camera = (window as any).Camera

      if (!Hands || !Camera) {
        console.warn('MediaPipe Hands globals not available')
        return
      }

      const video = document.createElement('video')
      video.style.display = 'none'
      video.playsInline = true
      video.autoplay = true
      video.muted = true
      document.body.appendChild(video)
      videoRef.current = video

      const hands = new Hands({
        locateFile: (file: string) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
      })

      hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5,
      })

      hands.onResults((results: any) => {
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
          const landmarks = results.multiHandLandmarks[0]
          const detected = detectGesture(landmarks)

          setGesture(detected)

          // Smooth hand center position
          const wrist = landmarks[0]
          const middleMcp = landmarks[9]
          const handCenterX = (wrist.x + middleMcp.x) / 2
          const handCenterY = (wrist.y + middleMcp.y) / 2

          smoothedPosRef.current = {
            x: smoothValue(smoothedPosRef.current.x, handCenterX, 0.25),
            y: smoothValue(smoothedPosRef.current.y, handCenterY, 0.25),
          }
          lastRawPosRef.current = { x: handCenterX, y: handCenterY }

          // Smooth pinch distance
          const thumbTip = landmarks[4]
          const indexTip = landmarks[8]
          const rawPinch = dist2D(thumbTip, indexTip)
          smoothedPinchRef.current = smoothValue(smoothedPinchRef.current, rawPinch, 0.3)

          setHandGesture({
            handCenter: { x: smoothedPosRef.current.x, y: smoothedPosRef.current.y },
            pinchDistance: smoothedPinchRef.current,
            gesture: detected,
          })

          // Trigger discrete actions on gesture CHANGE (with cooldown)
          const now = Date.now()
          if (detected !== lastGestureRef.current && detected !== null) {
            if (now - lastActionTimeRef.current > 1500) {
              lastActionTimeRef.current = now

              if (detected === 'fist') {
                const from = cities[Math.floor(Math.random() * cities.length)]
                let to = cities[Math.floor(Math.random() * cities.length)]
                while (to.name === from.name) to = cities[Math.floor(Math.random() * cities.length)]
                addAttackLine({
                  id: crypto.randomUUID(),
                  from: latLngToVector3(from.lat, from.lng, 2.02),
                  to: latLngToVector3(to.lat, to.lng, 2.02),
                  progress: 0,
                  color: '#00ff41',
                })
                setHandGesture({ lastAction: 'fist_attack' })
                setTimeout(() => setHandGesture({ lastAction: null }), 2000)
              } else if (detected === 'open') {
                setPaused(!isPaused)
                setHandGesture({ lastAction: 'open_toggle' })
                setTimeout(() => setHandGesture({ lastAction: null }), 2000)
              } else if (detected === 'peace') {
                setHandGesture({ lastAction: 'peace_scan' })
                setTimeout(() => setHandGesture({ lastAction: null }), 2000)
              } else if (detected === 'point') {
                setHandGesture({ lastAction: 'point_rotate' })
                setTimeout(() => setHandGesture({ lastAction: null }), 2000)
              }
            }
          }
          lastGestureRef.current = detected
        } else {
          setGesture(null)
          lastGestureRef.current = null
          lastRawPosRef.current = null
          smoothedPosRef.current = { x: 0.5, y: 0.5 }
          smoothedPinchRef.current = 0
          setHandGesture({ handCenter: null, pinchDistance: null, gesture: null })
        }
      })

      const camera = new Camera(video, {
        onFrame: async () => {
          await hands.send({ image: video })
        },
        width: 640,
        height: 480,
      })
      camera.start()
    } catch (err) {
      console.warn('Failed to initialize hand tracking:', err)
    }
  }, [gestureEnabled, setPaused, isPaused, addAttackLine, setHandGesture])

  useEffect(() => {
    initHands()
    return () => {
      if (videoRef.current) {
        videoRef.current.remove()
      }
    }
  }, [initHands])

  return gesture
}
