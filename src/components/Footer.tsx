import { ArrowUp } from 'lucide-react'
import { EXTERNAL_LINKS } from '@/data'
import { BrandMark } from './BrandMark'

type FooterProps = {
  onScrollTop: () => void
}

export function Footer({ onScrollTop }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-row">
          <BrandMark />
          <div className="footer-links">
            <a href={EXTERNAL_LINKS.whitepaper} target="_blank" rel="noreferrer">
              项目白皮书
            </a>
            <a href={EXTERNAL_LINKS.progress} target="_blank" rel="noreferrer">
              开发进度
            </a>
            <a href={EXTERNAL_LINKS.repoEngine} target="_blank" rel="noreferrer">
              Dora SSR 引擎
            </a>
            <a href={EXTERNAL_LINKS.licensing} target="_blank" rel="noreferrer">
              版权说明
            </a>
            <button type="button" onClick={onScrollTop} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              返回顶部 <ArrowUp size={14} />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>《灵数奇缘》开源社区驱动项目 · 基于 Dora SSR 引擎</span>
          <span>社区非代码资产按 CC BY 4.0（Level 1）共享署名</span>
        </div>
      </div>
    </footer>
  )
}
