import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { CHAPTERS, EXTERNAL_LINKS } from '@/data'

export function StorySection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="story-section" id="story" aria-label="Game 0 剧情篇章">
      <div className="container reveal">
        <div className="story-bar">
          <h2>Game 0 三章剧情</h2>
          <a className="text-link" href={EXTERNAL_LINKS.gameSummary} target="_blank" rel="noreferrer">
            完整剧情梗概 <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="chapter-gallery" role="tablist" aria-label="章节切换">
          {CHAPTERS.map((chapter, index) => {
            const isActive = index === activeIndex
            return (
              <button
                key={chapter.index}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`chapter-card ${isActive ? 'active' : ''}`}
                onClick={() => setActiveIndex(index)}
              >
                <img className="chapter-bg" src={chapter.sceneImage} alt="" loading="lazy" />
                <img className="chapter-person" src={chapter.personImage} alt="" loading="lazy" />
                <div className="chapter-wash" aria-hidden="true" />

                <div className="chapter-inner">
                  <div className="chapter-top">
                    <span>{chapter.index}</span>
                    <span>{chapter.label}</span>
                  </div>

                  <div className="chapter-copy">
                    <h3>{chapter.title}</h3>
                    <p>{chapter.summary}</p>
                    <span className="chapter-status">{chapter.status}</span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
