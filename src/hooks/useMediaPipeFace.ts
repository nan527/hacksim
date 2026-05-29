import { useEffect, useRef, useCallback } from 'react'
import { useHackSimStore } from '../store/useHackSimStore'

export function useMediaPipeFace(videoRef: React.RefObject<HTMLVideoElement>) {
  const setFaceDetected = useHackSimStore((s) => s.setFaceDetected)
  const landmarksRef = useRef<any>(null)

  const initFaceMesh = useCallback(async () => {
    const { FaceMesh } = await import('@mediapipe/face_mesh')
    const { Camera } = await import('@mediapipe/camera_utils')

    const faceMesh = new FaceMesh({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`,
    })

    faceMesh.setOptions({
      maxNumFaces: 1,
      refineLandmarks: true,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    })

    faceMesh.onResults((results) => {
      if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
        landmarksRef.current = results.multiFaceLandmarks[0]
        setFaceDetected(true)
      } else {
        landmarksRef.current = null
        setFaceDetected(false)
      }
    })

    if (videoRef.current) {
      const camera = new Camera(videoRef.current, {
        onFrame: async () => {
          if (videoRef.current) {
            await faceMesh.send({ image: videoRef.current })
          }
        },
        width: 320,
        height: 240,
      })
      camera.start()
    }
  }, [videoRef, setFaceDetected])

  useEffect(() => {
    initFaceMesh()
  }, [initFaceMesh])

  return landmarksRef
}
