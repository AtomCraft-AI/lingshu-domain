import { useEffect, useRef, useState } from 'react'
import { BrainCircuit, MousePointer2, RotateCcw } from 'lucide-react'
import { GAMEPLAY_MODES, TRAINING_STAGES } from '@/data'

export function GameplaySection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(25)
  const [sampling, setSampling] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  const current = GAMEPLAY_MODES[activeIndex]
  const isComplete = progress >= 100

  const handleSample = () => {
    if (sampling) return
    if (isComplete) {
      setProgress(0)
      return
    }
    setSampling(true)
    timerRef.current = window.setTimeout(() => {
      setProgress(prev => Math.min(100, prev + 25))
      setSampling(false)
      timerRef.current = null
    }, 520)
  }

  const unlockedStage = [...TRAINING_STAGES].reverse().find(stage => progress >= stage.threshold)

  return (
    <section className="gameplay-section" id="gameplay" aria-label="核心玩法">
      <div className="container reveal">
        <div className="gameplay-stage">
          <div className="gameplay-list" role="tablist" aria-label="游戏玩法循环">
            {GAMEPLAY_MODES.map((mode, index) => (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                className={`gameplay-tab ${index === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(index)}
              >
                <span className="gameplay-tab-num">{mode.index}</span>
                <span>
                  <strong>{mode.title}</strong>
                  <small>{mode.subtitle}</small>
                </span>
              </button>
            ))}
          </div>

          <div className="gameplay-viewport" role="tabpanel">
            <img key={current.image} src={current.image} alt={`${current.title}：${current.subtitle}`} />
            <div className="gameplay-viewport-wash" aria-hidden="true" />
            <div className="gameplay-caption">
              <h2>{current.title}</h2>
              <p>{current.description}</p>
            </div>
          </div>
        </div>

        <div className="training-bar">
          <div className="training-meta">
            <BrainCircuit size={20} />
            <div>
              <strong>AI 决策树采样模拟</strong>
              <span>{sampling ? '正在采集本次操作样本…' : unlockedStage ? unlockedStage.detail : '点击右侧按钮记录示范操作'}</span>
            </div>
          </div>

          <div className="training-nodes" aria-label="决策树节点解锁进度">
            {TRAINING_STAGES.map(stage => {
              const unlocked = progress >= stage.threshold
              return (
                <div key={stage.label} className={`training-node ${unlocked ? 'unlocked' : ''}`}>
                  <b>{stage.label}</b>
                  <small>{unlocked ? '已习得' : '待采样'}</small>
                </div>
              )
            })}
          </div>

          <div className="training-controls">
            <span className="training-pct">{progress}%</span>
            <button
              type="button"
              className="training-btn"
              disabled={sampling}
              onClick={handleSample}
            >
              {isComplete ? (
                <>
                  <RotateCcw size={14} /> 重新训练
                </>
              ) : (
                <>
                  <MousePointer2 size={14} /> {sampling ? '采集中…' : '记录一次示范'}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
