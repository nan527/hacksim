import { useEffect, useRef, useCallback } from 'react'
import { useHackSimStore } from '../store/useHackSimStore'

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

export function useMediaPipeFace(videoRef: React.RefObject<HTMLVideoElement>) {
  const setFaceDetected = useHackSimStore((s) => s.setFaceDetected)
  const landmarksRef = useRef<any>(null)

  const initFaceMesh = useCallback(async () => {
    try {
      await loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/face_mesh.js')
      await loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js')

      const FaceMesh = (window as any).FaceMesh
      const Camera = (window as any).Camera

      if (!FaceMesh || !Camera) {
        console.warn('MediaPipe globals not available')
        return
      }

      const faceMesh = new FaceMesh({
        locateFile: (file: string) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`,
      })

      faceMesh.setOptions({
        maxNumFaces: 1,
        refineLandmarks: true,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5,
      })

      faceMesh.onResults((results: any) => {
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
    } catch (err) {
      console.warn('Failed to initialize face mesh:', err)
    }
  }, [videoRef, setFaceDetected])

  useEffect(() => {
    initFaceMesh()
  }, [initFaceMesh])

  return landmarksRef
}
