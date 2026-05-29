import { useEffect, useRef, useCallback, useState } from 'react'
import { useHackSimStore } from '../store/useHackSimStore'
import { cities, latLngToVector3 } from '../data/cities'

export type Gesture = 'fist' | 'open' | 'point' | 'peace' | null

function detectGesture(landmarks: any[]): Gesture {
  if (!landmarks || landmarks.length === 0) return null

  const indexTip = landmarks[8]
  const middleTip = landmarks[12]
  const ringTip = landmarks[16]
  const pinkyTip = landmarks[20]
  const indexMcp = landmarks[5]
  const middleMcp = landmarks[9]

  const indexExtended = indexTip.y < indexMcp.y
  const middleExtended = middleTip.y < middleMcp.y
  const ringExtended = ringTip.y < landmarks[13].y
  const pinkyExtended = pinkyTip.y < landmarks[17].y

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

export function useMediaPipeHands() {
  const [gesture, setGesture] = useState<Gesture>(null)
  const { setPaused, isPaused, addAttackLine, gestureEnabled } = useHackSimStore()
  const lastGestureRef = useRef<Gesture>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  const initHands = useCallback(async () => {
    if (!gestureEnabled) return

    const { Hands } = await import('@mediapipe/hands')
    const { Camera } = await import('@mediapipe/camera_utils')

    const video = document.createElement('video')
    video.style.display = 'none'
    video.playsInline = true
    video.autoplay = true
    video.muted = true
    document.body.appendChild(video)
    videoRef.current = video

    const hands = new Hands({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
    })

    hands.setOptions({
      maxNumHands: 1,
      modelComplexity: 0,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    })

    hands.onResults((results) => {
      if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        const detected = detectGesture(results.multiHandLandmarks[0])
        setGesture(detected)

        if (detected !== lastGestureRef.current) {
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
          } else if (detected === 'open') {
            setPaused(!isPaused)
          }
          lastGestureRef.current = detected
        }
      } else {
        setGesture(null)
      }
    })

    const camera = new Camera(video, {
      onFrame: async () => {
        await hands.send({ image: video })
      },
      width: 320,
      height: 240,
    })
    camera.start()
  }, [gestureEnabled, setPaused, isPaused, addAttackLine])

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
