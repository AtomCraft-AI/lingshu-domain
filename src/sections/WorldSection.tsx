import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { EXTERNAL_LINKS, WORLD_LAYERS, type WorldLayerKey } from '@/data'

export function WorldSection() {
  const [activeLayer, setActiveLayer] = useState<WorldLayerKey>('surface')

  return (
    <section className="world-section" id="world" aria-label="表里世界观">
      <div className={`world-grid focus-${activeLayer}`}>
        {WORLD_LAYERS.map(layer => {
          const isActive = activeLayer === layer.key
          return (
            <button
              key={layer.key}
              type="button"
              className={`world-panel ${isActive ? 'active' : ''}`}
              aria-pressed={isActive}
              onClick={() => setActiveLayer(layer.key)}
            >
              <img className="world-panel-img" src={layer.image} alt={layer.imageAlt} />
              <div className="world-panel-wash" aria-hidden="true" />

              <div className="world-panel-head">
                <strong>{layer.title}</strong>
                <span>{layer.subtitle}</span>
              </div>

              <div className="world-panel-body">
                <h2>{layer.headline}</h2>
                <p>{layer.body}</p>
                <p className="world-panel-note">{layer.note}</p>
              </div>
            </button>
          )
        })}
      </div>

      <div className="container">
        <div className="world-footer-bar">
          <span>点击任一侧切换表里视角，查看两层世界背后的因果关系</span>
          <a className="text-link" href={EXTERNAL_LINKS.worldStory} target="_blank" rel="noreferrer">
            阅读完整世界设定 <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
