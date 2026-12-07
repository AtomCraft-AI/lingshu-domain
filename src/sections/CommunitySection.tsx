import { ArrowUpRight, BookOpen, Code2, Headphones, Sparkles } from 'lucide-react'
import { CONTRIBUTION_LANES, EXTERNAL_LINKS } from '@/data'

const LANE_ICONS = {
  tech: Code2,
  art: Sparkles,
  audio: Headphones,
  writing: BookOpen,
} as const

export function CommunitySection() {
  return (
    <section className="community-section" id="community" aria-label="社区共创">
      <div className="container reveal">
        <div className="community-layout">
          <div className="community-copy">
            <h2>参与《灵数奇缘》共创</h2>
            <p>
              这是一款由开源社区共同推进的文创与技术项目。程序代码基于 MIT 开源，美术、文案与设定由贡献者共享署名授权，随时欢迎新的创作者加入。
            </p>
            <div className="community-actions">
              <a
                className="btn-primary"
                href={EXTERNAL_LINKS.communityActivity}
                target="_blank"
                rel="noreferrer"
              >
                加入社区 <ArrowUpRight size={15} />
              </a>
              <a
                className="btn-ghost"
                href={EXTERNAL_LINKS.repoGame}
                target="_blank"
                rel="noreferrer"
              >
                查看游戏源码 <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="lane-grid">
            {CONTRIBUTION_LANES.map(lane => {
              const Icon = LANE_ICONS[lane.id]
              return (
                <a
                  key={lane.id}
                  className="lane-card"
                  href={lane.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="lane-card-head">
                    <Icon size={20} />
                    <ArrowUpRight size={15} />
                  </div>
                  <div>
                    <strong>{lane.title}</strong>
                    <p>{lane.detail}</p>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
