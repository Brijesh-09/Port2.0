import { useEffect, useRef } from 'react'
import createGlobe from 'cobe'

export default function Globe() {
  const canvasRef = useRef(null)

  useEffect(() => {
    let phi = 0
    let width = 0
    let pointerDown = false

    const onResize = () => {
      if (canvasRef.current) width = canvasRef.current.offsetWidth
    }
    onResize()
    window.addEventListener('resize', onResize)

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.25,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 1.4,
      baseColor: [0.6, 0.6, 0.58],
      markerColor: [1, 0.35, 0.21],
      glowColor: [0.15, 0.15, 0.15],
      markers: [{ location: [19.076, 72.8777], size: 0.08 }],
      onRender: (state) => {
        if (!pointerDown) phi += 0.004
        state.phi = phi
        state.width = width * 2
        state.height = width * 2
      },
    })

    const down = () => (pointerDown = true)
    const up = () => (pointerDown = false)
    const canvas = canvasRef.current
    canvas.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)

    return () => {
      globe.destroy()
      window.removeEventListener('resize', onResize)
      canvas.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-full max-w-[480px] aspect-square"
      style={{ contain: 'layout paint size' }}
    />
  )
}
