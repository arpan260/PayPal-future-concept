import { useId, useState, type ReactNode } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  Globe2,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from 'lucide-react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import './App.css'

const chapters = [
  { id: 'horizons', label: 'Horizons', number: '01' },
  { id: 'cosmic-speed', label: 'Speed', number: '02' },
  { id: 'protection', label: 'Protection', number: '03' },
  { id: 'trust', label: 'Trust', number: '04' },
  { id: 'future', label: 'The future', number: '05' },
]

function BrandMark() {
  return (
    <a className="brand inline-flex items-center" href="#horizons" aria-label="PayPal home">
      <span className="brand-symbol" aria-hidden="true">
        <span>P</span>
        <i />
      </span>
      <span className="brand-name">PayPal</span>
    </a>
  )
}

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.75, delay, ease: [0.2, 0.75, 0.25, 1] }}
    >
      {children}
    </motion.div>
  )
}

function Mascot({ pose = 'float' }: { pose?: 'float' | 'glide' | 'catch' | 'reach' | 'thumb' }) {
  const id = useId().replace(/:/g, '')
  const reducedMotion = useReducedMotion()
  return (
    <motion.svg
      className={`mascot mascot--${pose}`}
      viewBox="0 0 360 420"
      role="img"
      aria-label="A cheerful little explorer floating into the future"
      animate={reducedMotion ? undefined : { y: [0, -12, 0], rotate: [-1, 1.2, -1] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient id={`suit-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9fcff" />
          <stop offset="1" stopColor="#85cfff" />
        </linearGradient>
        <linearGradient id={`visor-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#71f2ff" stopOpacity=".92" />
          <stop offset=".48" stopColor="#4385dc" stopOpacity=".88" />
          <stop offset="1" stopColor="#142659" stopOpacity=".96" />
        </linearGradient>
        <linearGradient id={`strap-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eaffff" />
          <stop offset=".5" stopColor="#00e0d0" />
          <stop offset="1" stopColor="#0070e0" />
        </linearGradient>
        <filter id={`softGlow-${id}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <ellipse cx="180" cy="381" rx="90" ry="15" fill="#33d6f7" opacity=".15" />
      <motion.g
        animate={reducedMotion ? undefined : { rotate: pose === 'glide' ? [4, -4, 4] : [0, 1, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '180px 210px' }}
      >
        {/* Backpack and little floating boots */}
        <rect x="94" y="185" width="45" height="101" rx="21" fill="#139ce1" stroke="#a9f6ff" strokeWidth="5" />
        <path d="M111 273c-15 17-28 33-27 51 1 11 11 17 22 12l38-29" fill={`url(#suit-${id})`} stroke="#a8e8ff" strokeWidth="6" strokeLinecap="round" />
        <path d="M247 274c16 14 29 28 30 44 1 11-9 19-20 15l-38-25" fill={`url(#suit-${id})`} stroke="#a8e8ff" strokeWidth="6" strokeLinecap="round" />
        <path d="M87 332l38-20 15 13-27 25c-12 11-30-2-26-18Z" fill="#f3fcff" stroke="#8fdcff" strokeWidth="5" />
        <path d="M224 320l30-19 25 24c10 10-1 27-16 21l-35-12Z" fill="#f3fcff" stroke="#8fdcff" strokeWidth="5" />
        {/* Arms */}
        <path d="M113 195c-31 6-45 30-54 57-5 15 8 25 21 18l40-32" fill={`url(#suit-${id})`} stroke="#a8e8ff" strokeWidth="7" strokeLinecap="round" />
        <path d="M247 193c27 11 37 31 45 53 5 13-8 22-20 16l-35-23" fill={`url(#suit-${id})`} stroke="#a8e8ff" strokeWidth="7" strokeLinecap="round" />
        <circle cx="60" cy="267" r="13" fill="#ffcfb3" stroke="#fff1e8" strokeWidth="4" />
        <circle cx="274" cy="256" r="13" fill="#ffcfb3" stroke="#fff1e8" strokeWidth="4" />
        {/* Body */}
        <path d="M120 189c0-25 23-43 59-43s61 17 61 46l-4 92c-1 16-14 28-29 28h-57c-15 0-28-12-29-28Z" fill={`url(#suit-${id})`} stroke="#d4f8ff" strokeWidth="7" />
        <path d="M132 202c27 15 66 16 96-1" fill="none" stroke={`url(#strap-${id})`} strokeWidth="14" strokeLinecap="round" filter={`url(#softGlow-${id})`} />
        <path d="M174 192l12 16 12-16" fill="none" stroke="#dfffff" strokeWidth="4" strokeLinecap="round" />
        <circle cx="181" cy="251" r="18" fill="#fff" stroke="#25d9dd" strokeWidth="5" />
        <path d="M174 251l5 5 10-12" fill="none" stroke="#087bd9" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="236" cy="194" r="9" fill="#00e3c2" stroke="#e0ffff" strokeWidth="3" />
        {/* Helmet */}
        <path d="M100 131c0-51 34-88 81-88 49 0 82 37 82 88v27c0 11-9 19-20 19H121c-12 0-21-9-21-21Z" fill={`url(#suit-${id})`} stroke="#d5faff" strokeWidth="7" />
        <path d="M117 129c0-39 24-67 64-67s64 28 64 67v23H117Z" fill={`url(#visor-${id})`} stroke="#74e9ff" strokeWidth="5" />
        <path d="M136 104c12-17 31-26 53-25" fill="none" stroke="#d9ffff" strokeWidth="5" strokeLinecap="round" opacity=".8" />
        <circle cx="152" cy="125" r="7" fill="#fff" />
        <circle cx="193" cy="125" r="7" fill="#fff" />
        <circle cx="154" cy="126" r="3" fill="#102453" />
        <circle cx="195" cy="126" r="3" fill="#102453" />
        <path d="M164 140c7 9 18 10 26 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <circle cx="129" cy="137" r="10" fill="#ffacb3" opacity=".7" />
        <circle cx="218" cy="137" r="10" fill="#ffacb3" opacity=".7" />
        <rect x="87" y="148" width="21" height="28" rx="9" fill="#9ceeff" stroke="#e5ffff" strokeWidth="4" />
        <rect x="255" y="148" width="21" height="28" rx="9" fill="#9ceeff" stroke="#e5ffff" strokeWidth="4" />
        {pose === 'thumb' && (
          <g transform="translate(0 -8)">
            <path d="M262 191c-3-18 2-31 12-34 7-2 12 4 11 12l-1 9c16-2 29-1 32 7 3 8-2 14-7 16 6 8 1 16-6 18 4 9-2 16-10 17l-15 1c-10 0-18-8-20-19l-2-27Z" fill="#ffceb8" stroke="#fff0e9" strokeWidth="4" strokeLinejoin="round" />
          </g>
        )}
      </motion.g>
    </motion.svg>
  )
}

function Skyline() {
  const id = useId().replace(/:/g, '')
  return (
    <svg className="skyline" viewBox="0 0 900 440" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={`cityFade-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6778d9" stopOpacity=".06" />
          <stop offset="1" stopColor="#151b4d" stopOpacity=".82" />
        </linearGradient>
      </defs>
      <path d="M0 282h66v-91h45v-45h60v133h31v-72h36V93h59v189h27v-92h36v-45h64v137h27v-81h50v-84h56v165h35V95h53v187h42v-62h41v-54h63v116h45v-92h51v92h42v158H0Z" fill={`url(#cityFade-${id})`} />
      <path d="M0 283h900" stroke="#74e4ff" strokeOpacity=".6" strokeWidth="2" />
      {[88, 209, 250, 393, 427, 514, 538, 628, 661, 752, 841].map((x, i) => (
        <path key={x} d={`M${x} ${150 + (i % 3) * 28}v${24 + (i % 2) * 10}`} stroke="#77e9ff" strokeWidth="3" strokeLinecap="round" opacity=".5" />
      ))}
    </svg>
  )
}

function Onlookers() {
  return (
    <motion.svg
      className="onlookers"
      viewBox="0 0 190 100"
      aria-hidden="true"
      animate={{ y: [0, -2, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M3 100c1-24 11-37 29-37s29 13 30 37M62 100c1-30 12-46 31-46s31 16 32 46M124 100c1-24 12-37 29-37s28 13 30 37" fill="#6ba6dc" stroke="#bceeff" strokeWidth="2" />
      <path d="M12 41c0-15 8-25 21-25 14 0 22 10 22 25v8H12Z" fill="#392f70" />
      <ellipse cx="32" cy="43" rx="18" ry="21" fill="#ffd1b6" />
      <path d="M14 39c2-17 10-25 21-25 12 0 18 8 20 21-9-3-15-9-18-15-5 9-12 15-23 19Z" fill="#33295e" />
      <ellipse cx="26" cy="44" rx="3.5" ry="5" fill="#fff" /><ellipse cx="39" cy="44" rx="3.5" ry="5" fill="#fff" />
      <circle cx="27" cy="45" r="1.8" fill="#183259" /><circle cx="40" cy="45" r="1.8" fill="#183259" />
      <ellipse cx="33" cy="54" rx="3.5" ry="5" fill="#b84d78" />
      <ellipse cx="93" cy="36" rx="22" ry="24" fill="#f3bd9f" />
      <path d="M70 35c1-17 10-27 24-27 15 0 23 10 23 27l-7-2-7-13c-7 8-17 12-33 15Z" fill="#d58c63" />
      <ellipse cx="85" cy="37" rx="4" ry="6" fill="#fff" /><ellipse cx="101" cy="37" rx="4" ry="6" fill="#fff" />
      <circle cx="86" cy="39" r="2" fill="#183259" /><circle cx="102" cy="39" r="2" fill="#183259" />
      <ellipse cx="94" cy="51" rx="4" ry="6" fill="#bb5e79" />
      <path d="M130 42c0-14 8-23 23-23 14 0 22 9 22 23v7h-45Z" fill="#163a63" />
      <ellipse cx="153" cy="44" rx="18" ry="21" fill="#c98770" />
      <path d="M135 40c1-16 9-26 20-26 13 0 20 9 21 24-11-3-20-10-24-17-2 8-8 15-17 19Z" fill="#17365c" />
      <ellipse cx="147" cy="44" rx="3.5" ry="5" fill="#fff" /><ellipse cx="160" cy="44" rx="3.5" ry="5" fill="#fff" />
      <circle cx="148" cy="45" r="1.8" fill="#183259" /><circle cx="161" cy="45" r="1.8" fill="#183259" />
      <ellipse cx="154" cy="55" rx="3.5" ry="5" fill="#873d60" />
    </motion.svg>
  )
}

function Scene({ variant }: { variant: 'launch' | 'glide' | 'shield' | 'trust' | 'aurora' }) {
  const scroll = useScroll()
  const y = useTransform(scroll.scrollYProgress, [0, 1], [0, variant === 'launch' ? -90 : 30])
  const pose = variant === 'glide' ? 'glide' : variant === 'shield' ? 'catch' : variant === 'trust' ? 'reach' : variant === 'aurora' ? 'thumb' : 'float'
  return (
    <motion.div className={`scene scene--${variant}`} style={{ y: variant === 'launch' || variant === 'aurora' ? y : undefined }}>
      <div className="scene-sky" />
      <div className="scene-orb scene-orb--one" />
      <div className="scene-orb scene-orb--two" />
      <div className="scene-grid" />
      <Skyline />
      {variant === 'launch' && (
        <>
          <motion.div className="launch-ring" animate={{ rotate: 360 }} transition={{ duration: 36, repeat: Infinity, ease: 'linear' }} />
          <motion.div className="launch-chip glass-chip"><Sparkles size={14} /> YOUR NEXT CHAPTER</motion.div>
          <div className="platform"><span /><i /><b /></div>
          <motion.div className="orbit-card orbit-card--left" animate={{ y: [0, -10, 0], rotate: [-7, -4, -7] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}><span className="mini-paypal">P</span><strong>All set</strong><small>Ready when you are</small></motion.div>
          <motion.div className="orbit-card orbit-card--right" animate={{ y: [0, 9, 0], rotate: [5, 2, 5] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}><span className="orbit-icon"><Globe2 size={17} /></span><strong>Anywhere</strong><small>Feels like here</small></motion.div>
        </>
      )}
      {variant === 'glide' && (
        <>
          <motion.div className="streak streak--one" animate={{ x: [-30, 35, -30], opacity: [.15, .65, .15] }} transition={{ duration: 4, repeat: Infinity }} />
          <motion.div className="streak streak--two" animate={{ x: [24, -25, 24], opacity: [.1, .6, .1] }} transition={{ duration: 5, repeat: Infinity }} />
          <motion.div className="coin coin--one" animate={{ y: [-6, 8, -6], rotateY: [0, 180, 360] }} transition={{ duration: 5, repeat: Infinity }}><span>P</span></motion.div>
          <motion.div className="coin coin--two" animate={{ y: [8, -8, 8], rotateY: [0, -180, -360] }} transition={{ duration: 6, repeat: Infinity }}><span>✦</span></motion.div>
          <div className="skydeck skydeck--left"><Onlookers /></div>
          <div className="skydeck skydeck--right"><Onlookers /></div>
          <div className="speed-line"><Zap size={15} /> THERE IN A HEARTBEAT</div>
        </>
      )}
      {variant === 'shield' && (
        <>
          <motion.div className="shield-ring shield-ring--outer" animate={{ rotate: 360, scale: [1, 1.05, 1] }} transition={{ rotate: { duration: 24, repeat: Infinity, ease: 'linear' }, scale: { duration: 4, repeat: Infinity } }} />
          <motion.div className="shield-ring shield-ring--inner" animate={{ rotate: -360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }} />
          <motion.svg className="energy-tether" viewBox="0 0 600 420" preserveAspectRatio="none" aria-hidden="true">
            <motion.path d="M58 330 C164 340 190 265 277 265 S410 348 545 258" fill="none" stroke="#48f5f0" strokeWidth="4" strokeLinecap="round" animate={{ d: ['M58 330 C164 340 190 265 277 265 S410 348 545 258', 'M58 330 C164 305 190 230 277 265 S410 382 545 258', 'M58 330 C164 340 190 265 277 265 S410 348 545 258'] }} transition={{ type: 'spring', stiffness: 48, damping: 11, repeat: Infinity }} />
          </motion.svg>
          <motion.div className="shield-badge" animate={{ y: [0, -8, 0], scale: [1, 1.04, 1] }} transition={{ duration: 3, repeat: Infinity }}><ShieldCheck size={26} /><span>YOU'RE<br />COVERED</span></motion.div>
          <div className="cheer-dots"><i>✦</i><i>✧</i><i>✦</i></div>
        </>
      )}
      {variant === 'trust' && (
        <>
          <div className="spire"><span /><i /><b /><em /></div>
          <motion.div className="trust-banner" initial={{ opacity: 0, scale: .88, rotateY: -18 }} whileInView={{ opacity: 1, scale: 1, rotateY: 0 }} viewport={{ once: true, amount: .35 }} transition={{ type: 'spring', stiffness: 90, damping: 15 }}>
            <span className="banner-check"><Check size={20} strokeWidth={3} /></span>
            <span className="banner-copy">TRUST <b>PAYPAL</b></span>
            <span className="banner-sub">A little more peace of mind.</span>
          </motion.div>
          <motion.div className="trust-seal" animate={{ rotate: [0, 8, 0] }} transition={{ duration: 4, repeat: Infinity }}><Check size={17} /></motion.div>
        </>
      )}
      {variant === 'aurora' && (
        <>
          <motion.div className="aurora aurora--green" animate={{ rotate: [-6, 3, -6], scaleY: [.95, 1.05, .95] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.div className="aurora aurora--blue" animate={{ rotate: [6, -4, 6], scaleY: [1.05, .95, 1.05] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} />
          <div className="moon"><span /></div>
          <motion.div className="future-note glass-chip" animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity }}><Sparkles size={14} /> THE GOOD PART STARTS NOW</motion.div>
        </>
      )}
      <motion.div className={`mascot-wrap mascot-wrap--${variant}`} animate={variant === 'glide' ? { x: [-8, 10, -8], rotate: [2, -2, 2] } : variant === 'shield' ? { y: [0, -7, 0], rotate: [-3, 3, -3] } : undefined} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
        <Mascot pose={pose} />
      </motion.div>
      <div className="scene-caption"><span className="caption-dot" /> MADE FOR YOUR NEXT MOVE</div>
    </motion.div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [toast, setToast] = useState('')

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }

  return (
    <>
      <header className="site-header">
        <div className="nav-shell flex items-center justify-between">
          <BrandMark />
          <nav className={menuOpen ? 'main-nav main-nav--open' : 'main-nav'} aria-label="Story navigation">
            {chapters.map((chapter) => (
              <a key={chapter.id} href={`#${chapter.id}`} onClick={() => setMenuOpen(false)}>
                <span>{chapter.number}</span>{chapter.label}
              </a>
            ))}
          </nav>
          <a className="nav-cta" href="#future">Experience future pay <ArrowDownRight size={15} /></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section className="story-section hero-section" id="horizons">
          <div className="section-inner hero-layout">
            <div className="story-copy hero-copy">
              <Reveal>
                <span className="eyebrow"><span className="eyebrow-mark">✳</span> A NEW WAY FORWARD</span>
                <h1>Money moves.<br /><span>You move</span> <em>freely.</em></h1>
                <p className="lead">A little more wonder in every day. Pay, send and shop across borders—with the confidence to go wherever life takes you.</p>
                <div className="hero-actions">
                  <a className="button button--primary" href="#cosmic-speed">Meet your money's new orbit <ArrowRight size={17} /></a>
                  <a className="text-link" href="#protection"><span className="play-mark"><ArrowDown size={13} /></span> See how you're protected</a>
                </div>
                <div className="hero-proof"><span className="proof-avatars"><i>J</i><i>M</i><i>A</i></span><span>Good things travel better together.</span><span className="proof-spark">✦</span></div>
              </Reveal>
            </div>
            <div className="hero-visual">
              <Scene variant="launch" />
              <span className="visual-index">01 <i>/</i> 05</span>
            </div>
          </div>
          <a className="scroll-cue" href="#cosmic-speed"><span>SCROLL TO EXPLORE</span><ChevronDown size={14} /></a>
        </section>

        <section className="story-section story-section--speed" id="cosmic-speed">
          <div className="section-inner split-layout">
            <Reveal className="story-copy">
              <span className="eyebrow"><span className="eyebrow-mark">✳</span> 02 — IN A FLASH</span>
              <h2>Across the world.<br /><span>Before you blink.</span></h2>
              <p className="body-copy">Send money across borders without the waiting-room energy. Checkout moves at the speed of “that was easy.”</p>
              <div className="feature-note"><span className="feature-icon"><Zap size={17} /></span><span><b>Less waiting, more living.</b><small>Fast, simple ways to pay and send around the world.</small></span></div>
              <a className="inline-link" href="#trust">Keep exploring <ArrowRight size={15} /></a>
            </Reveal>
            <Reveal className="visual-column" delay={0.12}><Scene variant="glide" /><span className="visual-index">02 <i>/</i> 05</span></Reveal>
          </div>
        </section>

        <section className="story-section story-section--protection" id="protection">
          <div className="section-inner split-layout split-layout--reverse">
            <Reveal className="story-copy">
              <span className="eyebrow"><span className="eyebrow-mark">✳</span> 03 — HERE FOR THE WHAT-IFS</span>
              <h2>Go big.<br /><span>We've got you.</span></h2>
              <p className="body-copy">Explore the unknown with a little more peace of mind. Encryption, fraud monitoring and Buyer Protection help keep your account and eligible purchases safer.</p>
              <div className="protection-pills"><span><ShieldCheck size={15} /> Buyer Protection</span><span><Check size={14} /> Encrypted payments</span></div>
              <a className="inline-link" href="#trust">A safer way to pay <ArrowRight size={15} /></a>
            </Reveal>
            <Reveal className="visual-column" delay={0.12}><Scene variant="shield" /><span className="visual-index">03 <i>/</i> 05</span></Reveal>
          </div>
        </section>

        <section className="story-section story-section--trust" id="trust">
          <div className="section-inner trust-layout">
            <Reveal className="story-copy trust-copy">
              <span className="eyebrow"><span className="eyebrow-mark">✳</span> 04 — TRUST THAT TRAVELS</span>
              <h2>Known around<br /><span>the world.</span></h2>
              <p className="body-copy">A familiar checkout can make anywhere feel a little closer. Millions of people use PayPal to pay and get paid in more than 200 markets.</p>
              <div className="trust-stats">
                <div className="stat-card"><strong>200<span>+</span></strong><small>markets to move in</small></div>
                <div className="stat-card"><strong>400<span>M+</span></strong><small>active accounts worldwide</small></div>
                <div className="stat-card"><strong>1<span> tap</span></strong><small>to get on with your day</small></div>
              </div>
            </Reveal>
            <Reveal className="visual-column trust-visual" delay={0.15}><Scene variant="trust" /><span className="visual-index">04 <i>/</i> 05</span></Reveal>
          </div>
        </section>

        <section className="story-section story-section--future" id="future">
          <div className="section-inner future-layout">
            <Reveal className="future-copy">
              <span className="eyebrow"><span className="eyebrow-mark">✳</span> 05 — THE SKY ISN'T THE LIMIT</span>
              <h2>Go on.<br /><span>It's your world.</span></h2>
              <p>Wherever you're headed, take a little more possibility with you.</p>
              <div className="future-actions">
                <button className="button button--primary" onClick={() => showToast('Your demo is ready for takeoff.')}>Send money demo <ArrowRight size={16} /></button>
                <a className="button button--glass" href="#protection">Explore protection <ShieldCheck size={16} /></a>
              </div>
              <span className="future-footnote"><Sparkles size={13} /> The next move is yours.</span>
            </Reveal>
            <Reveal className="future-visual" delay={0.12}><Scene variant="aurora" /><span className="visual-index">05 <i>/</i> 05</span></Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <BrandMark />
          <p>More ways to move through your world.</p>
          <a href="#horizons" className="back-top" aria-label="Back to top">Back to top <ArrowUp size={15} /></a>
          <span className="footer-legal">© PayPal · All rights reserved</span>
        </div>
      </footer>
      {toast && <motion.div className="toast" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} role="status"><Check size={16} />{toast}</motion.div>}
    </>
  )
}

export default App
