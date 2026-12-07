import { ArrowUpRight, Menu, Volume2, VolumeX, X } from 'lucide-react'
import { EXTERNAL_LINKS, NAV_ITEMS } from '@/data'
import { useOverlayEffects } from '@/hooks/usePageEffects'
import { BrandMark } from './BrandMark'

type NavbarProps = {
  scrolled: boolean
  activeSection: string
  soundOn: boolean
  menuOpen: boolean
  onToggleSound: () => void
  onOpenMenu: () => void
  onCloseMenu: () => void
  onNavigate: (id: string) => void
}

export function Navbar({
  scrolled,
  activeSection,
  soundOn,
  menuOpen,
  onToggleSound,
  onOpenMenu,
  onCloseMenu,
  onNavigate,
}: NavbarProps) {
  useOverlayEffects(menuOpen, onCloseMenu)

  const handleSelect = (id: string) => {
    onCloseMenu()
    onNavigate(id)
  }

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <button type="button" onClick={() => onNavigate('top')} aria-label="返回灵数奇缘首页">
          <BrandMark />
        </button>

        <nav className="nav-links" aria-label="主导航">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              type="button"
              className={activeSection === item.id ? 'active' : ''}
              aria-current={activeSection === item.id ? 'location' : undefined}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="sound-toggle"
            aria-pressed={soundOn}
            aria-label={soundOn ? '关闭环境音' : '开启环境音'}
            onClick={onToggleSound}
          >
            {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
            <span>{soundOn ? '静音' : '环境音'}</span>
          </button>

          <a
            className="nav-doc-link"
            href={EXTERNAL_LINKS.whitepaper}
            target="_blank"
            rel="noreferrer"
          >
            白皮书 <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            className="menu-trigger"
            aria-label="打开导航菜单"
            aria-expanded={menuOpen}
            onClick={onOpenMenu}
          >
            <Menu size={18} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="页面导航"
          onClick={event => {
            if (event.target === event.currentTarget) onCloseMenu()
          }}
        >
          <div className="drawer-panel">
            <div className="drawer-head">
              <BrandMark />
              <button
                type="button"
                className="drawer-close"
                aria-label="关闭导航菜单"
                onClick={onCloseMenu}
              >
                <X size={18} />
              </button>
            </div>

            <nav className="drawer-nav" aria-label="移动端导航">
              {NAV_ITEMS.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className={activeSection === item.id ? 'active' : ''}
                  onClick={() => handleSelect(item.id)}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={16} />
                </button>
              ))}
            </nav>

            <div className="drawer-foot">
              <a
                className="btn-primary"
                href={EXTERNAL_LINKS.whitepaper}
                target="_blank"
                rel="noreferrer"
              >
                阅读完整白皮书 <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
