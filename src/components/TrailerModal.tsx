import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play, X } from 'lucide-react'
import { TRAILER_FRAMES } from '@/data'
import { useOverlayEffects } from '@/hooks/usePageEffects'

type TrailerModalProps = {
  onClose: () => void
}

export function TrailerModal({ onClose }: TrailerModalProps) {
  const [step, setStep] = useState(0)
  const [paused, setPaused] = useState(false)

  useOverlayEffects(true, onClose)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        setStep(prev => (prev + 1) % TRAILER_FRAMES.length)
      } else if (event.key === 'ArrowLeft') {
        setStep(prev => (prev - 1 + TRAILER_FRAMES.length) % TRAILER_FRAMES.length)
      } else if (event.key === ' ') {
        event.preventDefault()
        setPaused(prev => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (paused) return
    const timer = window.setTimeout(() => {
      setStep(prev => (prev + 1) % TRAILER_FRAMES.length)
    }, 3600)
    return () => window.clearTimeout(timer)
  }, [paused, step])

  const current = TRAILER_FRAMES[step]
  const goPrev = () => setStep(prev => (prev - 1 + TRAILER_FRAMES.length) % TRAILER_FRAMES.length)
  const goNext = () => setStep(prev => (prev + 1) % TRAILER_FRAMES.length)

  return (
    <div
      className="trailer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="世界观预览"
      onClick={event => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="trailer-dialog">
        {TRAILER_FRAMES.map((frame, index) => (
          <img
            key={frame.image}
            src={frame.image}
            alt={frame.title}
            className={`trailer-frame ${index === step ? 'active' : ''}`}
          />
        ))}
        <div className="trailer-shade" />

        <div className="trailer-top">
          <span className="trailer-counter">
            0{step + 1} / 0{TRAILER_FRAMES.length}
          </span>
          <div className="trailer-controls">
            <button type="button" className="trailer-icon-btn" aria-label="上一幕" onClick={goPrev}>
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              className="trailer-icon-btn"
              aria-label={paused ? '继续播放' : '暂停播放'}
              onClick={() => setPaused(prev => !prev)}
            >
              {paused ? <Play size={15} /> : <Pause size={15} />}
            </button>
            <button type="button" className="trailer-icon-btn" aria-label="下一幕" onClick={goNext}>
              <ArrowRight size={16} />
            </button>
            <button type="button" className="trailer-icon-btn" aria-label="关闭预览" onClick={onClose}>
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="trailer-caption">
          <h2>{current.title}</h2>
          <p>{current.caption}</p>
        </div>

        <div className="trailer-dots">
          {TRAILER_FRAMES.map((frame, index) => (
            <button
              key={frame.title}
              type="button"
              aria-label={`切换到第 ${index + 1} 幕：${frame.title}`}
              className={index < step ? 'done' : index === step && !paused ? 'active' : ''}
              onClick={() => setStep(index)}
            >
              <i key={`${step}-${paused ? 'p' : 'r'}-${index}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
