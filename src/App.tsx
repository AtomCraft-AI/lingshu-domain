import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, BrainCircuit, Code2, Headphones, Menu, MousePointer2, Play, Sparkles, Volume2, VolumeX, X } from 'lucide-react'
import { chapters, characters, DOC_ROOT, gameplay, scenes } from './data'
import { SignalField } from './components/SignalField'
import { scrollToGameplayFrame, scrollToSceneFrame, useCinematicMotion } from './hooks/useCinematicMotion'
import './styles/App.css'
import './styles/redesign.css'
import './styles/motion.css'

const nav = [
  ['世界观', 'world'], ['游戏玩法', 'gameplay'], ['角色档案', 'characters'], ['场景档案', 'scenes'], ['故事篇章', 'story'],
]

function Mark({ small = false }: { small?: boolean }) {
  return <div className={`brand-mark ${small ? 'small' : ''}`} aria-label="灵数奇缘">
    <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3 43 14v20L24 45 5 34V14Z"/><path d="m15 15 9-5 9 5v11l-9 5-9-5Z"/><path d="m24 31 9 5M15 20l-7-4m25 0 7-4M24 10V4"/></svg>
    <div><strong>灵数奇缘</strong><span>LUV SENSE DIGITAL</span></div>
  </div>
}

function App() {
  const [booting, setBooting] = useState(true)
  const [menu, setMenu] = useState(false)
  const [sound, setSound] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('top')
  const [world, setWorld] = useState<'surface' | 'reality'>('surface')
  const [activeChar, setActiveChar] = useState(0)
  const [activeScene, setActiveScene] = useState(0)
  const [activePlay, setActivePlay] = useState(0)
  const [activeChapter, setActiveChapter] = useState(0)
  const [training, setTraining] = useState(0)
  const [trainingState, setTrainingState] = useState('等待示范数据')
  const [trailer, setTrailer] = useState(false)
  const [trailerStep, setTrailerStep] = useState(0)
  const audioRef = useRef<AudioContext | null>(null)
  const swipeRef = useRef({ x: 0, y: 0 })

  useCinematicMotion({ onPlayChange: setActivePlay, onSceneChange: setActiveScene })

  useEffect(() => {
    const t = window.setTimeout(() => setBooting(false), 1500)
    const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }), { threshold: .12 })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => { clearTimeout(t); observer.disconnect() }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) setActiveSection(entry.target.id)
    }), { rootMargin: '-32% 0px -58% 0px' })
    document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section))
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect() }
  }, [])

  useEffect(() => {
    document.body.style.overflow = menu || trailer ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menu, trailer])

  useEffect(() => {
    if (!trailer) return
    const timer = window.setInterval(() => setTrailerStep(v => (v + 1) % 4), 3200)
    return () => clearInterval(timer)
  }, [trailer])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenu(false)
  }

  const selectGameplay = (index: number) => {
    setActivePlay(index)
    scrollToGameplayFrame(index)
  }

  const selectScene = (index: number) => {
    setActiveScene(index)
    scrollToSceneFrame(index)
  }

  const onNativeSceneScroll = (event: React.UIEvent<HTMLDivElement>) => {
    if (window.innerWidth > 900 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const viewport = event.currentTarget
    const frames = Array.from(viewport.querySelectorAll<HTMLElement>('.expedition-main'))
    const nearest = frames.reduce((best, frame, index) => {
      const distance = Math.abs(frame.offsetLeft - viewport.offsetLeft - viewport.scrollLeft)
      return distance < best.distance ? { index, distance } : best
    }, { index: 0, distance: Number.POSITIVE_INFINITY })
    setActiveScene(nearest.index)
  }

  const onCharacterKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') setActiveChar((activeChar + 1) % characters.length)
    if (event.key === 'ArrowLeft') setActiveChar((activeChar + characters.length - 1) % characters.length)
  }

  const toggleSound = async () => {
    if (sound) { await audioRef.current?.suspend(); setSound(false); return }
    if (!audioRef.current) {
      const ctx = new AudioContext(); audioRef.current = ctx
      const master = ctx.createGain(); master.gain.value = .025; master.connect(ctx.destination)
      ;[55, 82.41, 110].forEach((f, i) => { const o = ctx.createOscillator(); const g = ctx.createGain(); o.type = i === 1 ? 'triangle' : 'sine'; o.frequency.value = f; g.gain.value = i === 0 ? .7 : .25; o.connect(g); g.connect(master); o.start() })
    }
    await audioRef.current.resume(); setSound(true)
  }

  const runTraining = () => {
    if (trainingState === '正在采集操作样本…') return
    setTrainingState('正在采集操作样本…')
    window.setTimeout(() => { setTraining(v => Math.min(100, v + 25)); setTrainingState('决策分支已更新') }, 900)
  }

  const char = characters[activeChar]
  const play = gameplay[activePlay]

  return <div className="site-shell">
    <SignalField />
    <div className="scroll-progress" aria-hidden="true"><i /></div>
    <div className="cursor-reticle" aria-hidden="true" />
    <div className={`boot ${booting ? '' : 'boot-done'}`} aria-hidden={!booting}>
      <div className="boot-symbol">灵</div><div className="boot-line"><i /></div><span>LING SHU DOMAIN / CONNECTING</span>
    </div>

    <header className={`topbar ${scrolled ? 'scrolled' : ''}`}>
      <button className="brand-button" onClick={() => scrollTo('top')}><Mark /></button>
      <nav className="desktop-nav" aria-label="主导航">{nav.map(([label, id], i) => <button key={id} className={activeSection === id ? 'active' : ''} onClick={() => scrollTo(id)}><span>0{i + 1}</span>{label}</button>)}</nav>
      <div className="header-actions"><button className="icon-button sound-button" onClick={toggleSound} aria-label={sound ? '关闭环境音' : '开启环境音'}>{sound ? <Volume2 size={17}/> : <VolumeX size={17}/>}<span>{sound ? 'SOUND ON' : 'SOUND OFF'}</span></button><button className="community-link" onClick={() => scrollTo('community')}>加入共创 <ArrowUpRight size={15}/></button><button className="menu-button" onClick={() => setMenu(true)} aria-label="打开菜单"><Menu /></button></div>
    </header>

    <div className={`full-menu ${menu ? 'open' : ''}`}>
      <div className="menu-top"><Mark/><button className="icon-button" onClick={() => setMenu(false)} aria-label="关闭菜单"><X/></button></div>
      <div className="menu-body"><div className="menu-meta">NAVIGATION / 灵数之域</div>{nav.map(([label, id], i) => <button key={id} onClick={() => scrollTo(id)}><span>0{i + 1}</span>{label}<ArrowUpRight/></button>)}<button onClick={() => scrollTo('community')}><span>06</span>参与共创<ArrowUpRight/></button></div>
      <div className="menu-foot">灵魂 · 数据 · 感情连接 <span>L·S·D / GAME 0</span></div>
    </div>

    <main>
      <section className="hero" id="top">
        <div className="hero-bg"/><div className="hero-grid"/><div className="hero-depth-lines"/><div className="hero-vignette"/>
        <div className="hero-coordinates">26° 51′ N / 100° 13′ E<br/>SIGNAL STRENGTH 89.4%</div>
        <div className="hero-character"><img src="/assets/ninilite.png" alt="妮妮莉特角色立绘"/></div>
        <div className="hero-content">
          <div className="hero-kicker"><span className="live-dot"/> GAME 0 · 世界连接已开启</div>
          <h1><span>灵数</span><span>奇缘<i>。</i></span></h1>
          <div className="hero-en">LUV SENSE DIGITAL</div>
          <p>一个教 AI 玩游戏的游戏<br/><span>当你的每个选择，都成为另一个灵魂的养分。</span></p>
          <div className="hero-cta"><button className="primary-button" onClick={() => scrollTo('world')}>进入灵数幻境 <ArrowRight size={18}/></button><button className="trailer-button" onClick={() => { setTrailerStep(0); setTrailer(true) }}><span><Play size={15} fill="currentColor"/></span>观看世界预告</button></div>
        </div>
        <div className="hero-side-text">SOUL / DATA / CONNECTION</div>
        <div className="hero-bottom"><div className="hero-tags"><span>2D 动作</span><span>AI 养成</span><span>即时战术</span></div><button className="scroll-cue" onClick={() => scrollTo('world')}><span>SCROLL TO EXPLORE</span><ArrowDown size={16}/></button><div className="build-tag">DORA SSR ENGINE<br/>OPEN SOURCE PROJECT</div></div>
      </section>

      <section className={`world-section world-split ${world}`} id="world">
        <div className="world-panel surface-panel">
          <img src="/assets/outerheaven.jpg" alt="表世界的地表秘境"/><div className="world-panel-wash"/>
          <button onClick={() => setWorld('surface')} aria-label="进入表世界"><span>表世界</span><small>THE SURFACE</small></button>
          <div className="world-panel-copy"><div className="eyebrow">YEAR 05 / AFTER THE FALL</div><h2>为人类而战，<br/>或者为系统工作。</h2><p>异常辐射让生命变异，人类退守地下。你是幽兰草军事学院的教官，也是灵数幻境最普通的一名玩家。</p></div>
        </div>
        <div className="world-panel reality-panel">
          <img src="/assets/frozencity.jpg" alt="里世界的地下城市"/><div className="world-panel-wash"/>
          <button onClick={() => setWorld('reality')} aria-label="进入里世界"><span>里世界</span><small>THE REALITY</small></button>
          <div className="world-panel-copy"><div className="eyebrow">LOW ENTROPY SOCIETY</div><h2>身体沉睡。<br/>大脑尽情玩乐。</h2><p>低温维生装置保存身体，记忆交由运营商保管。所谓拯救世界，也许只是源源不断地产出智力数据。</p></div>
        </div>
        <div className="world-fracture"><span>REALITY CHECK</span><i/><b>你所以为的真实，是哪一层？</b><i/><a href={`${DOC_ROOT}gamedoc/story.html`} target="_blank" rel="noreferrer">完整世界设定 <ArrowUpRight size={14}/></a></div>
        <div className="world-scan" key={world} />
      </section>

      <section className="gameplay-section gameplay-reel" id="gameplay">
        <div className="reel-image" key={activePlay}><img src={play.image} alt={play.subtitle}/></div><div className="reel-wash"/><div className="reel-scan" key={`scan-${activePlay}`} />
        <div className="reel-top"><span>02 / HOW TO PLAY</span><b>不是操纵 AI。<br/>是教会它。</b></div>
        <div className="reel-copy" key={play.n}><div className="reel-number">{play.n}</div><span>{play.en} / {play.subtitle}</span><h2>{play.title}</h2><p>{play.desc}</p></div>
        <div className="reel-nav">{gameplay.map((g,i) => <button key={g.n} className={i === activePlay ? 'active' : ''} onClick={() => selectGameplay(i)} aria-pressed={i === activePlay}><span>{g.n}</span><b>{g.title}</b><i/></button>)}</div>
        <div className="reel-training">
          <div className="reel-training-title"><BrainCircuit size={19}/><span>你的操作，正在生成思维</span></div>
          <div className="reel-tree"><span>感知威胁</span><i/><span>距离判断</span><i/><span className={training >= 50 ? 'learned' : ''}>{training >= 50 ? '绕侧瞄准' : '未知分支'}</span></div>
          <div className="reel-progress"><b>{String(training).padStart(3,'0')}%</b><div><i style={{width:`${training}%`}}/></div><button onClick={runTraining}>{training >= 100 ? '训练完成' : trainingState === '正在采集操作样本…' ? '采集中…' : '记录一次示范'}<MousePointer2 size={13}/></button></div>
        </div>
      </section>

      <section
        className="characters-section character-cinema"
        id="characters"
        style={{'--char-color': char.color} as React.CSSProperties}
        tabIndex={0}
        aria-label={`${char.name}角色档案，使用左右方向键切换`}
        onKeyDown={onCharacterKeyDown}
        onPointerDown={event => { swipeRef.current = { x: event.clientX, y: event.clientY } }}
        onPointerUp={event => {
          const dx = event.clientX - swipeRef.current.x
          const dy = event.clientY - swipeRef.current.y
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) setActiveChar((activeChar + (dx < 0 ? 1 : characters.length - 1)) % characters.length)
        }}
      >
        <div className="cinema-bg">{characters.map((c,i) => <img key={c.id} className={i === activeChar ? 'active' : ''} src={c.image} alt={i === activeChar ? `${c.name}角色立绘` : ''}/>)}</div>
        <div className="character-slices" key={`slices-${char.id}`} aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <span key={i} style={{ '--slice': i, backgroundImage: `url(${char.image})` } as React.CSSProperties} />)}</div>
        <div className="character-cut" key={`cut-${char.id}`} aria-hidden="true" />
        <div className="cinema-head"><span>03 / PERSONNEL ARCHIVE</span><p>他们不只是等待被训练的数据。</p></div>
        <div className="cinema-name" key={char.id}><span>{char.en}</span><h2>{char.name}</h2><div>{char.role}</div></div>
        <div className="cinema-quote" key={char.quote}><span>“</span><blockquote>{char.quote}</blockquote><p>{char.description}</p><div>{char.tags.map(t => <span key={t}>{t}</span>)}</div></div>
        <div className="cinema-index"><b>{char.id}</b><span>/ 05</span></div>
        <div className="cinema-roster">{characters.map((c,i) => <button key={c.id} className={i === activeChar ? 'active' : ''} onClick={() => setActiveChar(i)} aria-pressed={i === activeChar}><span>{c.id}</span><b>{c.name}</b><i/></button>)}</div>
        <div className="char-mobile-nav"><button onClick={() => setActiveChar((activeChar + 4) % 5)} aria-label="上一名角色"><ArrowLeft/></button><span>{activeChar + 1} / 5</span><button onClick={() => setActiveChar((activeChar + 1) % 5)} aria-label="下一名角色"><ArrowRight/></button></div>
      </section>

      <section className="scenes-section scene-expedition" id="scenes">
        <div className="scene-topline"><span>04 / FIELD ARCHIVE</span><div><span>EXPEDITION {String(activeScene + 1).padStart(2, '0')}—05</span><i><b style={{ width: `${(activeScene + 1) * 20}%` }} /></i></div></div>
        <div className="expedition-viewport" onScroll={onNativeSceneScroll}>
          <div className="scene-track">{scenes.map((s, i) => <article className={`expedition-main ${i === activeScene ? 'active' : ''}`} key={s.id}>
            <img src={s.image} alt={s.name}/><div className="expedition-wash"/><div className="expedition-counter">FIELD RECORD<br/><b>{s.id}</b></div><div className="expedition-title"><span>{s.en}</span><h2>{s.name}</h2></div><div className="expedition-caption"><span>0{i + 1} / 05</span><p>{s.desc}</p><b>{s.tag}</b></div>
          </article>)}</div>
        </div>
        <div className="expedition-film">{scenes.map((s,i) => <button key={s.id} onClick={() => selectScene(i)} className={i === activeScene ? 'active' : ''} aria-pressed={i === activeScene}><div><img src={s.image} alt=""/><span>{s.id}</span></div><b>{s.name}</b></button>)}</div>
      </section>

      <section className="bestiary-section mutation-ledger">
        <div className="mutation-intro"><span>FIELD NOTES / 变异观察记录</span><h2>太阳没有杀死所有生命。<br/>它只是改变了答案。</h2></div>
        <div className="mutation-line"><b>α</b><div><span>物质变化型</span><h3>山海异兽，长出机械骨骼。</h3></div><p>硅基与金属化合物构成细胞。血肉、机械与古老想象在同一具躯体里苏醒。</p></div>
        <div className="mutation-line"><b>β</b><div><span>低智增殖型</span><h3>一个无知，三个成众。</h3></div><p>个体几乎无害，群体却能共享神经元。数量，就是它们的智慧。</p></div>
        <div className="mutation-line"><b>γ</b><div><span>机械变异型</span><h3>它们坚信，自己才是未来。</h3></div><p>拥有人格的机械体定期飞向宇宙光浴。善意与恶意，都不再服从最初程序。</p></div>
      </section>

      <section className="story-section story-film" id="story">
        <div className="film-heading"><span>05 / GAME 0</span><h2>当世界静止，<br/>你会记得谁？</h2><a href={`${DOC_ROOT}gamedoc/story-scripting/game0/game-summary.html`} target="_blank" rel="noreferrer">完整剧情梗概 <ArrowUpRight size={15}/></a></div>
        <div className="story-progress"><span>CHAPTER {String(activeChapter + 1).padStart(2, '0')}</span><div><i style={{ width: `${(activeChapter + 1) / 3 * 100}%` }} /></div><span>03 / GAME 0</span></div>
        <div className="film-chapters">{chapters.map((c,i) => <article key={c.n} className={i === activeChapter ? 'active' : ''} onClick={() => setActiveChapter(i)}>
          <img className="film-scene" src={['/assets/base-hq.jpg','/assets/metro-dark.jpg','/assets/abandoncity.jpg'][i]} alt=""/><img className="film-person" src={['/assets/ninilite.png','/assets/wuyun.png','/assets/yu.png'][i]} alt={`${c.title}角色`}/><div className="film-shade"/>
          <button aria-label={`查看${c.n}${c.title}`} onClick={() => setActiveChapter(i)}><span>0{i+1}</span><b>{c.n}</b></button><div className="film-copy"><span>{c.code}</span><h3>{c.title}</h3><p>{c.text}</p><small>{c.status}</small></div>
        </article>)}</div>
      </section>

      <section className="community-section" id="community">
        <div className="community-lines"/>
        <div className="section-wrap">
          <div className="community-main reveal"><div className="eyebrow">OPEN CREATION / 社区共创</div><h2>世界尚未完成。<br/><span>下一行代码，下一个灵魂，由你写下。</span></h2><p>《灵数奇缘》是由社区驱动的开源文创与技术项目。故事、设计、音乐与代码，都欢迎新的创作者参与。</p><div className="community-actions"><a className="primary-button" href={`${DOC_ROOT}community/activity.html`} target="_blank" rel="noreferrer">加入社区共创 <ArrowUpRight/></a><a className="doc-button" href={DOC_ROOT} target="_blank" rel="noreferrer"><BookOpen/> 阅读项目白皮书</a></div></div>
          <div className="contribution-list reveal"><div><Code2/><span>技术开发</span><small>DORA SSR / ECS / AI</small></div><div><Sparkles/><span>美术创作</span><small>角色 / 场景 / SPINE</small></div><div><Headphones/><span>配乐音效</span><small>OST / AMBIENCE / SFX</small></div><div><BookOpen/><span>文案策划</span><small>故事 / 角色 / 玩法</small></div></div>
        </div>
      </section>
    </main>

    <footer><div className="footer-top"><Mark/><div className="footer-status"><span className="live-dot"/> OPEN SOURCE · COMMUNITY DRIVEN</div><button onClick={() => scrollTo('top')}>返回顶部 <ArrowUpRight/></button></div><div className="footer-logo">L·S·D<span>LING SHU DOMAIN</span></div><div className="footer-bottom"><span>灵魂 + 数据 + 感情连接</span><span>© 灵数奇缘社区 · 本站为项目概念官网</span><div><a href={DOC_ROOT} target="_blank" rel="noreferrer">白皮书</a><a href={`${DOC_ROOT}community/copyright.html`} target="_blank" rel="noreferrer">版权说明</a></div></div></footer>

    {trailer && <div className="trailer-modal" role="dialog" aria-modal="true" aria-label="世界预告"><button className="trailer-close" onClick={() => setTrailer(false)} aria-label="关闭预告"><X/></button><div className="trailer-scenes">{['/assets/hero-world.png','/assets/abandoncity.jpg','/assets/base-hq.jpg','/assets/outerheaven.jpg'].map((img,i) => <img key={img} className={trailerStep === i ? 'active' : ''} src={img} alt="世界预告场景"/>)}</div><div className="trailer-shade"/><div className="trailer-caption" key={trailerStep}><span>0{trailerStep + 1} / 04</span><h2>{['当地表成为遗迹','当灵魂成为数据','当你教会他们思考','你还会选择醒来吗？'][trailerStep]}</h2><p>{['太阳异变后的第五年，人类退守地下。','灵数幻境承诺：玩游戏，也能拯救世界。','你的每个选择，都在塑造另一个灵魂。','灵数奇缘 · GAME 0'][trailerStep]}</p></div><div className="trailer-progress">{[0,1,2,3].map(i => <button key={i} onClick={() => setTrailerStep(i)} className={trailerStep === i ? 'active' : ''}><i/></button>)}</div></div>}
  </div>
}

export default App
