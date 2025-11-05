"use client"

import { useEffect, useRef } from "react"

interface TVNoiseProps {
  opacity?: number
  intensity?: number
  speed?: number
}

export default function TVNoise({ opacity = 0.1, intensity = 0.5, speed = 30 }: TVNoiseProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    let animationId: number

    const animate = () => {
      const imageData = ctx.createImageData(canvas.width, canvas.height)
      const data = imageData.data

      for (let i = 0; i < data.length; i += 4) {
        const rand = Math.random() * 255
        data[i] = rand
        data[i + 1] = rand
        data[i + 2] = rand
        data[i + 3] = opacity * 255
      }

      ctx.putImageData(imageData, 0, 0)
      animationId = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(animationId)
  }, [opacity])

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none w-full h-full" style={{ opacity }} />
}
