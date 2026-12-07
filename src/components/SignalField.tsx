import { useEffect, useRef } from 'react'

type Particle = { x: number; y: number; speed: number; length: number; alpha: number }

export function SignalField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = canvas.getContext('2d')
    if (!context) return

    let frame = 0
    let particles: Particle[] = []
    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = width < 700 ? 14 : 34
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        speed: .12 + Math.random() * .28,
        length: 2 + Math.random() * 9,
        alpha: .08 + Math.random() * .24,
      }))
    }

    const draw = () => {
      if (document.hidden) { frame = 0; return }
      context.clearRect(0, 0, width, height)
      context.strokeStyle = '#b9d6cc'
      context.lineWidth = .55
      particles.forEach(particle => {
        context.globalAlpha = particle.alpha
        context.beginPath()
        context.moveTo(particle.x, particle.y)
        context.lineTo(particle.x + particle.length, particle.y - particle.length * .22)
        context.stroke()
        particle.x += particle.speed
        particle.y -= particle.speed * .22
        if (particle.x > width + 15 || particle.y < -15) {
          particle.x = -15
          particle.y = Math.random() * height
        }
      })
      context.globalAlpha = 1
      frame = window.requestAnimationFrame(draw)
    }
    const onVisibility = () => {
      if (!document.hidden && !frame) frame = window.requestAnimationFrame(draw)
    }

    resize()
    frame = window.requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} className="signal-field" aria-hidden="true" />
}
