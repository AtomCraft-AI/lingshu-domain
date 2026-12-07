import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { MUTATIONS, SCENES } from '@/data'

export function ScenesSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  const current = SCENES[activeIndex]
  const total = SCENES.length

  const goPrev = () => setActiveIndex(prev => (prev - 1 + total) % total)
  const goNext = () => setActiveIndex(prev => (prev + 1) % total)

  return (
    <section className="scenes-section" id="scenes" aria-label="场景与变异生态">
      <div className="container reveal">
        <div className="scene-viewer">
          <img key={current.image} src={current.image} alt={current.name} />
          <div className="scene-viewer-wash" aria-hidden="true" />

          <div className="scene-arrows">
            <button type="button" aria-label="上一个场景" onClick={goPrev}>
              <ArrowLeft size={16} />
            </button>
            <button type="button" aria-label="下一个场景" onClick={goNext}>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="scene-info">
            <div>
              <span className="scene-tag">{current.tag}</span>
              <h2>{current.name}</h2>
            </div>
            <p>{current.description}</p>
          </div>
        </div>

        <div className="scene-thumbs" role="tablist" aria-label="场景缩略图列表">
          {SCENES.map((scene, index) => (
            <button
              key={scene.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              className={`scene-thumb ${index === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              <div className="scene-thumb-img">
                <img src={scene.image} alt="" loading="lazy" />
              </div>
              <strong>{scene.name}</strong>
            </button>
          ))}
        </div>

        <div className="mutation-strip" aria-label="三类辐射变异生态">
          {MUTATIONS.map(item => (
            <div key={item.symbol} className="mutation-item">
              <b>{item.symbol}</b>
              <div>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
