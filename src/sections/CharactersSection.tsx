import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { CHARACTERS } from '@/data'

export function CharactersSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [artMode, setArtMode] = useState<'portrait' | 'chibi'>('portrait')
  const swipeStart = useRef({ x: 0, y: 0 })

  const char = CHARACTERS[activeIndex]
  const total = CHARACTERS.length

  const goPrev = () => setActiveIndex(prev => (prev - 1 + total) % total)
  const goNext = () => setActiveIndex(prev => (prev + 1) % total)

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') goNext()
    if (event.key === 'ArrowLeft') goPrev()
  }

  return (
    <section
      className="characters-section"
      id="characters"
      aria-label="角色档案"
      style={{ '--char-color': char.color } as React.CSSProperties}
      onKeyDown={handleKeyDown}
    >
      <div className="container reveal">
        <div
          className="characters-stage"
          onPointerDown={event => {
            swipeStart.current = { x: event.clientX, y: event.clientY }
          }}
          onPointerUp={event => {
            const dx = event.clientX - swipeStart.current.x
            const dy = event.clientY - swipeStart.current.y
            if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy)) {
              if (dx < 0) goNext()
              else goPrev()
            }
          }}
        >
          <div className="char-info">
            <span className="char-role">{char.role}</span>
            <div className="char-name-row">
              <h2>{char.name}</h2>
              <span>{char.en}</span>
            </div>

            <blockquote className="char-quote">“{char.quote}”</blockquote>
            <p className="char-desc">{char.description}</p>

            <dl className="char-stats">
              {char.stats.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className="char-footer-actions">
              <div className="mode-switch" role="group" aria-label="立绘与 Q 版切换">
                <button
                  type="button"
                  className={artMode === 'portrait' ? 'active' : ''}
                  aria-pressed={artMode === 'portrait'}
                  onClick={() => setArtMode('portrait')}
                >
                  立绘
                </button>
                <button
                  type="button"
                  className={artMode === 'chibi' ? 'active' : ''}
                  aria-pressed={artMode === 'chibi'}
                  onClick={() => setArtMode('chibi')}
                >
                  Q 版
                </button>
              </div>

              <a className="text-link" href={char.docUrl} target="_blank" rel="noreferrer">
                查看完整设定 <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className={`char-portrait ${artMode === 'chibi' ? 'is-chibi' : ''}`}>
            <img
              key={`${char.id}-${artMode}`}
              src={artMode === 'chibi' ? char.chibi : char.image}
              alt={`${char.name}${artMode === 'chibi' ? ' Q 版形象' : '角色立绘'}`}
            />
          </div>

          <div className="char-roster" role="tablist" aria-label="切换角色">
            {CHARACTERS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                className={index === activeIndex ? 'active' : ''}
                onClick={() => setActiveIndex(index)}
              >
                <span className="char-roster-avatar">
                  <img src={item.chibi} alt="" loading="lazy" />
                </span>
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.id} · {item.en}</small>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="char-mobile-bar">
          <button type="button" aria-label="上一名角色" onClick={goPrev}>
            <ArrowLeft size={16} />
          </button>
          <span>
            {char.id} / 0{total} · {char.name}
          </span>
          <button type="button" aria-label="下一名角色" onClick={goNext}>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
