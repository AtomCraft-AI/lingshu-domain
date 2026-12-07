import { ArrowDown, ArrowRight, Play } from 'lucide-react'

type HeroSectionProps = {
  onExplore: () => void
  onOpenTrailer: () => void
}

export function HeroSection({ onExplore, onOpenTrailer }: HeroSectionProps) {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-wash" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title">
            灵数奇缘<span className="accent-dot">。</span>
          </h1>
          <div className="hero-en">LUV SENSE DIGITAL</div>
          <p className="hero-lead">
            一个教 AI 玩游戏的游戏。融合 2D 横版动作、决策树训练与即时战术，在表里两层世界之间寻找真实。
          </p>
          <div className="hero-cta">
            <button type="button" className="btn-primary" onClick={onExplore}>
              探索世界观 <ArrowRight size={16} />
            </button>
            <button type="button" className="btn-ghost" onClick={onOpenTrailer}>
              <Play size={14} fill="currentColor" /> 观看概念预览
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <img src="/assets/ninilite.png" alt="妮妮莉特角色立绘" />
        </div>
      </div>

      <button type="button" className="hero-scroll" onClick={onExplore}>
        <span>向下浏览</span>
        <ArrowDown size={14} />
      </button>
    </section>
  )
}
