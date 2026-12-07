import { useCallback, useEffect, useRef, useState } from 'react'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { SignalField } from '@/components/SignalField'
import { TrailerModal } from '@/components/TrailerModal'
import { NAV_ITEMS } from '@/data'
import { usePageNavigation, useScrollReveal } from '@/hooks/usePageEffects'
import { CharactersSection } from '@/sections/CharactersSection'
import { CommunitySection } from '@/sections/CommunitySection'
import { GameplaySection } from '@/sections/GameplaySection'
import { HeroSection } from '@/sections/HeroSection'
import { ScenesSection } from '@/sections/ScenesSection'
import { StorySection } from '@/sections/StorySection'
import { WorldSection } from '@/sections/WorldSection'

const SECTION_IDS = NAV_ITEMS.map(item => item.id)

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [trailerOpen, setTrailerOpen] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const audioRef = useRef<AudioContext | null>(null)

  const { scrolled, activeSection } = usePageNavigation(SECTION_IDS)
  useScrollReveal()

  useEffect(() => {
    return () => {
      audioRef.current?.close().catch(() => {})
    }
  }, [])

  const scrollToSection = useCallback((id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const toggleSound = useCallback(async () => {
    if (soundOn) {
      await audioRef.current?.suspend()
      setSoundOn(false)
      return
    }
    if (!audioRef.current) {
      const ctx = new AudioContext()
      audioRef.current = ctx
      const master = ctx.createGain()
      master.gain.value = 0.022
      master.connect(ctx.destination)
      ;[55, 82.41, 110].forEach((freq, index) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = index === 1 ? 'triangle' : 'sine'
        osc.frequency.value = freq
        gain.gain.value = index === 0 ? 0.7 : 0.25
        osc.connect(gain)
        gain.connect(master)
        osc.start()
      })
    }
    await audioRef.current.resume()
    setSoundOn(true)
  }, [soundOn])

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        跳至正文
      </a>

      <SignalField />
      <div className="scroll-progress" aria-hidden="true">
        <i />
      </div>

      <Navbar
        scrolled={scrolled}
        activeSection={activeSection}
        soundOn={soundOn}
        menuOpen={menuOpen}
        onToggleSound={toggleSound}
        onOpenMenu={() => setMenuOpen(true)}
        onCloseMenu={() => setMenuOpen(false)}
        onNavigate={scrollToSection}
      />

      <main id="main-content">
        <HeroSection
          onExplore={() => scrollToSection('world')}
          onOpenTrailer={() => setTrailerOpen(true)}
        />
        <WorldSection />
        <GameplaySection />
        <CharactersSection />
        <ScenesSection />
        <StorySection />
        <CommunitySection />
      </main>

      <Footer onScrollTop={() => scrollToSection('top')} />

      {trailerOpen && <TrailerModal onClose={() => setTrailerOpen(false)} />}
    </div>
  )
}

export default App
