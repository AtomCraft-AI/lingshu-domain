import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type CinematicMotionOptions = {
  onPlayChange: (index: number) => void
  onSceneChange: (index: number) => void
}

export function scrollToGameplayFrame(index: number) {
  const trigger = ScrollTrigger.getById('gameplay-reel')
  if (!trigger) return
  const progress = (index + 0.5) / 4
  window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * progress, behavior: 'smooth' })
}

export function scrollToSceneFrame(index: number) {
  const trigger = ScrollTrigger.getById('scene-reel')
  if (trigger) {
    window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * (index / 4), behavior: 'smooth' })
    return
  }
  const viewport = document.querySelector<HTMLElement>('.expedition-viewport')
  const frame = viewport?.querySelectorAll<HTMLElement>('.expedition-main')[index]
  if (viewport && frame) viewport.scrollTo({ left: frame.offsetLeft - viewport.offsetLeft, behavior: 'smooth' })
}

export function useCinematicMotion({ onPlayChange, onSceneChange }: CinematicMotionOptions) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const progress = document.querySelector<HTMLElement>('.scroll-progress i')
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progress) progress.style.transform = `scaleY(${max > 0 ? window.scrollY / max : 0})`
    }
    window.addEventListener('scroll', updateProgress, { passive: true })
    updateProgress()

    if (reduced) return () => window.removeEventListener('scroll', updateProgress)

    const cleanups: (() => void)[] = []
    const context = gsap.context(() => {
      const media = gsap.matchMedia()

      gsap.timeline({ delay: 1.42, defaults: { ease: 'power3.out' } })
        .from('.hero-bg', { scale: 1.13, duration: 2.4 }, 0)
        .from('.hero-character', { xPercent: 12, opacity: 0, duration: 1.6 }, .1)
        .from('.hero-kicker', { clipPath: 'inset(0 100% 0 0)', duration: .8 }, .3)
        .from('.hero h1 > span', { yPercent: 115, rotate: 2, duration: 1.15, stagger: .12 }, .35)
        .from('.hero-en, .hero-content > p, .hero-cta', { y: 24, opacity: 0, duration: .8, stagger: .1 }, .8)
        .from('.hero-bottom, .hero-coordinates, .hero-side-text', { opacity: 0, duration: 1 }, 1.15)

      gsap.to('.hero-bg', {
        yPercent: 15,
        scale: 1.09,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .7 },
      })
      gsap.to('.hero-character', {
        yPercent: 18,
        xPercent: -5,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .8 },
      })
      gsap.to('.hero-content', {
        yPercent: -28,
        opacity: .1,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: '35% top', end: 'bottom top', scrub: .6 },
      })

      gsap.fromTo('.surface-panel > img', { xPercent: -6, scale: 1.18 }, {
        xPercent: 5,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: { trigger: '#world', start: 'top bottom', end: 'bottom top', scrub: .8 },
      })
      gsap.fromTo('.reality-panel > img', { xPercent: 6, scale: 1.18 }, {
        xPercent: -5,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: { trigger: '#world', start: 'top bottom', end: 'bottom top', scrub: .8 },
      })
      gsap.from('.world-fracture', {
        clipPath: 'inset(50% 0 50% 0)',
        ease: 'none',
        scrollTrigger: { trigger: '#world', start: 'top 80%', end: 'top 20%', scrub: .5 },
      })

      media.add('(min-width: 901px)', () => {
        let playIndex = 0
        ScrollTrigger.create({
          id: 'gameplay-reel',
          trigger: '#gameplay',
          start: 'top top',
          end: () => `+=${window.innerHeight * 3.2}`,
          pin: true,
          scrub: .55,
          anticipatePin: 1,
          onUpdate: self => {
            const next = Math.min(3, Math.floor(self.progress * 4))
            if (next !== playIndex) {
              playIndex = next
              onPlayChange(next)
            }
            gsap.set('.reel-image img', { scale: 1 + self.progress * .1, xPercent: self.progress * -2 })
          },
        })

        const track = document.querySelector<HTMLElement>('.scene-track')
        const viewport = document.querySelector<HTMLElement>('.expedition-viewport')
        if (track && viewport) {
          let sceneIndex = 0
          gsap.to(track, {
            x: () => -(track.scrollWidth - viewport.clientWidth),
            ease: 'none',
            scrollTrigger: {
              id: 'scene-reel',
              trigger: '#scenes',
              start: 'top top',
              end: () => `+=${window.innerHeight * 3.6}`,
              pin: true,
              scrub: .65,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: self => {
                const next = Math.min(4, Math.round(self.progress * 4))
                if (next !== sceneIndex) {
                  sceneIndex = next
                  onSceneChange(next)
                }
              },
            },
          })
        }

        gsap.utils.toArray<HTMLElement>('.film-chapters article').forEach((article, index) => {
          const person = article.querySelector('.film-person')
          const scene = article.querySelector('.film-scene')
          gsap.fromTo(person, { yPercent: 9 + index * 2 }, {
            yPercent: -3,
            ease: 'none',
            scrollTrigger: { trigger: '#story', start: 'top bottom', end: 'bottom top', scrub: .7 },
          })
          gsap.fromTo(scene, { yPercent: -4, scale: 1.1 }, {
            yPercent: 4,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: { trigger: '#story', start: 'top bottom', end: 'bottom top', scrub: .9 },
          })
        })
      })

      gsap.utils.toArray<HTMLElement>('.mutation-line').forEach((line, index) => {
        const timeline = gsap.timeline({ scrollTrigger: { trigger: line, start: 'top 84%', once: true } })
        timeline
          .from(line, { clipPath: index % 2 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', duration: .9, ease: 'power3.inOut' })
          .from(line.querySelector('b'), { rotate: -35, scale: 1.5, opacity: 0, duration: .7, ease: 'back.out(1.8)' }, .25)
          .from(line.querySelectorAll('div, p'), { x: index % 2 ? -35 : 35, opacity: 0, duration: .6, stagger: .08 }, .4)
      })

      gsap.from('.film-heading h2', {
        clipPath: 'inset(0 0 100% 0)',
        yPercent: 40,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.film-heading', start: 'top 82%', once: true },
      })

      const cinema = document.querySelector<HTMLElement>('#characters')
      if (cinema && window.matchMedia('(pointer:fine)').matches) {
        const moveImageX = gsap.quickTo('.cinema-bg', 'x', { duration: .8, ease: 'power3.out' })
        const moveImageY = gsap.quickTo('.cinema-bg', 'y', { duration: .8, ease: 'power3.out' })
        const moveNameX = gsap.quickTo('.cinema-name', 'x', { duration: 1, ease: 'power3.out' })
        const onPointerMove = (event: PointerEvent) => {
          const rect = cinema.getBoundingClientRect()
          const x = (event.clientX - rect.left) / rect.width - .5
          const y = (event.clientY - rect.top) / rect.height - .5
          moveImageX(x * 24)
          moveImageY(y * 12)
          moveNameX(x * -12)
        }
        const onPointerLeave = () => { moveImageX(0); moveImageY(0); moveNameX(0) }
        cinema.addEventListener('pointermove', onPointerMove)
        cinema.addEventListener('pointerleave', onPointerLeave)
        cleanups.push(() => {
          cinema.removeEventListener('pointermove', onPointerMove)
          cinema.removeEventListener('pointerleave', onPointerLeave)
        })
      }

      if (window.matchMedia('(pointer:fine)').matches) {
        const cursor = document.querySelector<HTMLElement>('.cursor-reticle')
        if (cursor) {
          const cursorX = gsap.quickTo(cursor, 'x', { duration: .18, ease: 'power2.out' })
          const cursorY = gsap.quickTo(cursor, 'y', { duration: .18, ease: 'power2.out' })
          const onMove = (event: PointerEvent) => { cursorX(event.clientX); cursorY(event.clientY) }
          const onOver = (event: PointerEvent) => cursor.classList.toggle('over-target', Boolean((event.target as HTMLElement).closest('button,a,article')))
          const onDown = () => cursor.classList.add('is-down')
          const onUp = () => cursor.classList.remove('is-down')
          window.addEventListener('pointermove', onMove)
          window.addEventListener('pointerover', onOver)
          window.addEventListener('pointerdown', onDown)
          window.addEventListener('pointerup', onUp)
          cleanups.push(() => {
            window.removeEventListener('pointermove', onMove)
            window.removeEventListener('pointerover', onOver)
            window.removeEventListener('pointerdown', onDown)
            window.removeEventListener('pointerup', onUp)
          })
        }

        document.querySelectorAll<HTMLElement>('.primary-button, .community-link, .trailer-button').forEach(button => {
          const onMagnet = (event: PointerEvent) => {
            const rect = button.getBoundingClientRect()
            gsap.to(button, { x: (event.clientX - rect.left - rect.width / 2) * .12, y: (event.clientY - rect.top - rect.height / 2) * .16, duration: .35, ease: 'power2.out' })
          }
          const onRelease = () => gsap.to(button, { x: 0, y: 0, duration: .65, ease: 'elastic.out(1,.45)' })
          button.addEventListener('pointermove', onMagnet)
          button.addEventListener('pointerleave', onRelease)
          cleanups.push(() => { button.removeEventListener('pointermove', onMagnet); button.removeEventListener('pointerleave', onRelease) })
        })
      }

      document.fonts.ready.then(() => ScrollTrigger.refresh())
      cleanups.push(() => media.revert())
    })

    return () => {
      window.removeEventListener('scroll', updateProgress)
      cleanups.forEach(cleanup => cleanup())
      context.revert()
    }
  }, [onPlayChange, onSceneChange])
}
