import { useState, useEffect, useRef, useCallback } from 'react'

const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Syne+Mono&family=Outfit:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

   :root {
    --bg:       #f8f7ff;
    --bg1:      #f2f0ff;
    --bg2:      #ede9ff;
    --surface:  #ffffff;
    --surfaceHi:#f5f3ff;
    --border:   rgba(108,92,231,0.12);
    --borderHi: rgba(108,92,231,0.25);
    --text:     #1a1035;
    --textMid:  rgba(26,16,53,0.65);
    --textLow:  rgba(26,16,53,0.38);
    --accent:   #6c5ce7;
    --accentLt: #a29bfe;
    --accentGl: rgba(108,92,231,0.12);
    --gold:     #f0c060;
    --goldGl:   rgba(240,192,96,0.12);
    --green:    #00b894;
    --greenGl:  rgba(0,184,148,0.12);
    --r:        18px;
    --rLg:      28px;
    --pill:     999px;
    --ff:       'Outfit', sans-serif;
    --ffd:      'Syne', sans-serif;
    --ffm:      'Syne Mono', monospace;
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: var(--ff);
    background: var(--bg);
    color: var(--text);
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
    cursor: none;
  }

  ::selection { background: var(--accent); color: #fff; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 2px; }
  a { color: inherit; text-decoration: none; }

  .cur {
    position: fixed; z-index: 9999; pointer-events: none;
    width: 10px; height: 10px; border-radius: 50%;
    background: var(--accent);
    transform: translate(-50%,-50%);
    transition: width .25s, height .25s, opacity .25s;
    mix-blend-mode: multiply;
  }
  .cur.big { width: 44px; height: 44px; opacity: .25; }
  .cur-ring {
    position: fixed; z-index: 9998; pointer-events: none;
    width: 36px; height: 36px; border-radius: 50%;
    border: 1.5px solid rgba(108,92,231,0.4);
    transform: translate(-50%,-50%);
    transition: all .12s ease;
  }

  body::before {
    content: '';
    position: fixed; inset: 0; z-index: 9997; pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
    opacity: .022;
  }

  @keyframes fadeUp   { from { opacity:0; transform:translateY(40px) } to { opacity:1; transform:translateY(0) } }
  @keyframes float    { 0%,100% { transform:translateY(0) } 50% { transform:translateY(-12px) } }
  @keyframes pulse    { 0%,100% { opacity:1 } 50% { opacity:.4 } }
  @keyframes marquee  { from { transform:translateX(0) } to { transform:translateX(-50%) } }
  @keyframes borderGlow {
    0%,100% { box-shadow: 0 0 0 1px rgba(108,92,231,.2), 0 0 30px rgba(108,92,231,.08) }
    50%     { box-shadow: 0 0 0 1px rgba(108,92,231,.5), 0 0 60px rgba(108,92,231,.2) }
  }
  @keyframes gradShift {
    0%   { background-position: 0% 50% }
    50%  { background-position: 100% 50% }
    100% { background-position: 0% 50% }
  }
  @keyframes glossShimmer {
    0%   { transform: translateX(-100%) skewX(-15deg); }
    100% { transform: translateX(300%) skewX(-15deg); }
  }

  .reveal { opacity:0; transform:translateY(32px); transition: opacity .8s cubic-bezier(.22,1,.36,1), transform .8s cubic-bezier(.22,1,.36,1); }
  .reveal.in { opacity:1; transform:translateY(0); }

  /* Glossy tab button */
  .gloss-tab {
    position: relative;
    overflow: hidden;
    cursor: pointer;
    transition: all .25s;
  }
  .gloss-tab::before {
    content: '';
    position: absolute;
    top: 0; left: -100%;
    width: 60%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent);
    transform: skewX(-15deg);
    transition: none;
  }
  .gloss-tab.active::before {
    animation: glossShimmer 1.2s ease forwards;
  }
  .gloss-tab::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(255,255,255,0.55) 0%, transparent 55%);
    pointer-events: none;
    border-radius: inherit;
  }
`

const PROJECTS = [
  {
    id: 1, num: '01',
    title: 'Voice-Controlled Automated Wheelchair',
    type: 'College Project · Accessibility Tech',
    tags: ['Arduino UNO', 'Voice Recognition', 'Ultrasonic Sensors'],
    color: ['#003d2e', '#005a42'],
    accent: '#00e5b0',
    icon: '🦽',
    metric: { val: '100%', label: 'Hands-free mobility' },
    desc: 'Designed and developed an assistive mobility device using voice recognition technology with Arduino UNO and integrated ultrasonic sensors for obstacle detection, enabling movement via spoken commands for differently-abled individuals.',
  },
  {
    id: 2, num: '02',
    title: 'NeuroBindi — Multi-Modal Neuro-Regulation System',
    type: 'Patented Innovation · HealthTech',
    tags: ['Wearable', 'Thermal Therapy', 'Vibrational', 'Patent Filed'],
    color: ['#1a0e3d', '#2d1a6e'],
    accent: '#a29bfe',
    icon: '🧠',
    metric: { val: 'IP Filed', label: 'Indian Patent Office' },
    desc: 'Patent-pending wearable device for headache relief combining thermal, vibrational, and pressure therapies for multi-sensory neuro-modulation. Designed for portability and non-invasive application.',
  },
  {
    id: 3, num: '03',
    title: "EFRICKS'25 — Eco-Friendly Brick Innovation",
    type: 'Patented Innovation · Green Tech',
    tags: ['Industrial Waste', 'Thermal Insulation', 'Patent Filed', 'Sustainable'],
    color: ['#3d1408', '#6b2210'],
    accent: '#ff8a6e',
    icon: '🧱',
    metric: { val: '↓40%', label: 'Carbon footprint' },
    desc: 'Patent-pending sustainable brick from industrial waste and natural additives offering improved thermal insulation, cost efficiency, and reduced carbon footprint for green construction and affordable housing.',
  },
  {
    id: 4, num: '04',
    title: 'Remote Nichrome Lamp Ignition System',
    type: 'Patented Innovation · Smart Automation',
    tags: ['RF Modules', 'Nichrome Wire', 'Patent Filed', 'IoT'],
    color: ['#3d2100', '#6b3a00'],
    accent: '#ffb347',
    icon: '💡',
    metric: { val: 'RF Range', label: 'Remote safe ignition' },
    desc: 'Patent-pending system for safe remote ignition using nichrome wire and RF modules. Enables remote activation of heating elements with enhanced safety for controlled environments and smart automation.',
  },
  {
    id: 5, num: '05',
    title: 'National E-Kart Design & Racing',
    type: 'College Project · Electric Vehicle',
    tags: ['Chassis Design', 'Motor Integration', 'Battery Systems', 'National Level'],
    color: ['#001f40', '#003066'],
    accent: '#4db8ff',
    icon: '⚡',
    metric: { val: 'National', label: 'Competition level' },
    desc: 'Represented institution in national-level electric kart competition. Contributed to chassis design, motor integration, battery selection, and driver safety mechanisms with focus on energy efficiency.',
  },
]

const EXPERIENCE = [
  {
    role: 'Patent Drafter',
    org: 'K. Ramakrishnan College of Technology',
    dept: 'Innovation & Intellectual Property Cell',
    period: '2025 – Present',
    current: true,
    color: '#6c5ce7',
    points: [
      'Drafted detailed patent specifications, claims, and technical descriptions for student-led innovations',
      'Collaborated with inventors to convert conceptual ideas into patentable inventions',
      'Ensured compliance with Indian Patent Office guidelines and conducted prior art searches',
    ],
  },
  {
    role: 'Research & Development Intern',
    org: 'Indian Rubber Manufacturers Research Association',
    dept: 'IRMRA · Thane, Maharashtra',
    period: 'Jul – Aug 2023',
    current: false,
    color: '#00b894',
    points: [
      'Assisted in R&D related to rubber manufacturing industry',
      'Technical support in testing, evaluation and analysis of polymer and rubber-based materials',
      'Hands-on experience with lab equipment and material characterization techniques',
      'Assisted in technical documentation, equipment calibration, and report generation',
    ],
  },
]

const CERTS = [
  { title: 'Microsoft Certified: Azure Fundamentals', issuer: 'Microsoft', year: '2024', icon: '☁️', accent: '#0984e3' },
  { title: 'PLC SCADA Training — Intermediate', issuer: 'Infosys', year: 'Mar 2024', icon: '⚙️', accent: '#00b894', stat: '98% Performance Rating' },
  { title: '24-Hour Hackathon', issuer: 'M Kumarasamy College of Engineering', year: '2024', icon: '🏆', accent: '#e17055' },
  { title: 'Design Thinking Workshop', issuer: 'K. Ramakrishnan College', year: 'Jan 2024', icon: '💡', accent: '#6c5ce7' },
]

const SKILLS = ['Arduino', 'RF Modules', 'PLC SCADA', 'Microsoft Azure', 'AutoCAD', 'Technical Documentation', 'Patent Drafting', 'Circuit Design', 'Python Basics', 'MS Office', 'Critical Thinking', 'Leadership', 'Digital Marketing', 'Problem Solving']

function useInView(threshold = 0.12) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView]
}

function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })
  const raf = useRef(null)
  useEffect(() => {
    const move = e => { pos.current = { x: e.clientX, y: e.clientY } }
    const onEnter = () => dot.current?.classList.add('big')
    const onLeave = () => dot.current?.classList.remove('big')
    document.addEventListener('mousemove', move)
    document.querySelectorAll('a,button,[data-hover]').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })
    const animate = () => {
      if (dot.current) { dot.current.style.left = pos.current.x + 'px'; dot.current.style.top = pos.current.y + 'px' }
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.1
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.1
      if (ring.current) { ring.current.style.left = ringPos.current.x + 'px'; ring.current.style.top = ringPos.current.y + 'px' }
      raf.current = requestAnimationFrame(animate)
    }
    raf.current = requestAnimationFrame(animate)
    return () => { document.removeEventListener('mousemove', move); cancelAnimationFrame(raf.current) }
  }, [])
  return (<><div ref={dot} className="cur" /><div ref={ring} className="cur-ring" /></>)
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 3rem', height: 68,
      background: scrolled ? 'rgba(255,255,255,0.88)' : 'transparent',
      backdropFilter: scrolled ? 'blur(24px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(108,92,231,0.12)' : '1px solid transparent',
      transition: 'all .4s ease',
      boxShadow: scrolled ? '0 4px 24px rgba(108,92,231,0.08)' : 'none',
    }}>
      <div data-hover style={{ fontFamily: 'var(--ffd)', fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.02em', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: 9, background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 800, color: '#fff', fontFamily: 'var(--ffm)', boxShadow: '0 4px 12px rgba(108,92,231,0.35)' }}>DV</div>
        Dharshan Vijay
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
        {['About', 'Projects', 'Experience', 'Education', 'Contact'].map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} data-hover style={{ fontFamily: 'var(--ff)', fontSize: '0.82rem', fontWeight: 500, color: 'var(--textMid)', letterSpacing: '0.04em', textTransform: 'uppercase', transition: 'color .2s' }}
            onMouseEnter={e => e.target.style.color = 'var(--accent)'}
            onMouseLeave={e => e.target.style.color = 'var(--textMid)'}
          >{l}</a>
        ))}
        <a href="https://drive.google.com/file/d/1zgoWL0Jpw1IWcEcbXfyGtgmvz9srIIkn/view?usp=drive_link" target="_blank" rel="noreferrer" data-hover style={{ padding: '0.5rem 1.3rem', borderRadius: 'var(--pill)', background: 'transparent', color: 'var(--accent)', fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.04em', border: '1.5px solid rgba(108,92,231,0.35)', transition: 'transform .2s, box-shadow .2s, background .2s, border-color .2s' }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = 'rgba(108,92,231,0.08)'; e.currentTarget.style.borderColor = 'rgba(108,92,231,0.6)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(108,92,231,0.35)' }}
        >Resume ↓</a>
        <a href="mailto:dharshanvj23@gmail.com" data-hover style={{ padding: '0.5rem 1.3rem', borderRadius: 'var(--pill)', background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)', color: '#fff', fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.04em', boxShadow: '0 4px 20px rgba(108,92,231,0.35)', transition: 'transform .2s, box-shadow .2s' }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(108,92,231,0.55)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(108,92,231,0.35)' }}
        >Hire Me ↗</a>
      </div>
    </nav>
  )
}

function Hero() {
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 })
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { setTimeout(() => setLoaded(true), 100) }, [])
  const onMove = useCallback(e => { setMouse({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight }) }, [])
  useEffect(() => { window.addEventListener('mousemove', onMove); return () => window.removeEventListener('mousemove', onMove) }, [onMove])
  const px = (mouse.x - 0.5) * 40
  const py = (mouse.y - 0.5) * 25
  return (
    <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '7rem 3rem 5rem', background: 'linear-gradient(145deg, #f8f7ff 0%, #f0edff 50%, #fdf0ff 100%)' }}>
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(108,92,231,0.13) 0%, transparent 65%)', top: '5%', left: '-10%', transform: `translate(${px * 0.6}px, ${py * 0.6}px)`, transition: 'transform .8s ease' }} />
        <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,184,148,0.1) 0%, transparent 65%)', bottom: '10%', right: '5%', transform: `translate(${-px * 0.4}px, ${-py * 0.4}px)`, transition: 'transform .8s ease' }} />
        <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(253,121,168,0.1) 0%, transparent 65%)', top: '40%', right: '20%', transform: `translate(${px * 0.3}px, ${py * 0.3}px)`, transition: 'transform .8s ease' }} />
        {/* Extra colorful blobs */}
        <div style={{ position: 'absolute', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(9,132,227,0.08) 0%, transparent 65%)', top: '20%', right: '35%', transform: `translate(${px * 0.2}px, ${py * 0.2}px)`, transition: 'transform .8s ease' }} />
        <div style={{ position: 'absolute', width: 250, height: 250, borderRadius: '50%', background: 'radial-gradient(circle, rgba(240,192,96,0.1) 0%, transparent 65%)', bottom: '25%', left: '30%', transform: `translate(${px * 0.15}px, ${py * 0.15}px)`, transition: 'transform .8s ease' }} />
      </div>
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: `linear-gradient(rgba(108,92,231,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(108,92,231,0.05) 1px, transparent 1px)`, backgroundSize: '80px 80px' }} />
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: '2.5rem', alignSelf: 'flex-start', padding: '0.45rem 1rem', borderRadius: 'var(--pill)', border: '1px solid rgba(0,184,148,0.35)', background: 'rgba(0,184,148,0.1)', opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(16px)', transition: 'all .6s ease .1s' }}>
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#00b894', animation: 'pulse 2s infinite', display: 'block' }} />
        <span style={{ fontFamily: 'var(--ffm)', fontSize: '0.72rem', color: '#00b894', letterSpacing: '0.08em' }}>AVAILABLE FOR OPPORTUNITIES</span>
      </div>
      <div style={{ marginBottom: '1.5rem', overflow: 'hidden' }}>
        <h1 style={{ fontFamily: 'var(--ffd)', fontWeight: 800, fontSize: 'clamp(3.2rem, 9vw, 8.5rem)', lineHeight: 0.95, letterSpacing: '-0.04em', color: 'var(--text)', opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(60px)', transition: 'all .9s cubic-bezier(.22,1,.36,1) .2s' }}>
          DHARSHAN<br />
          <span style={{ background: 'linear-gradient(135deg, #6c5ce7, #a29bfe, #fd79a8)', backgroundSize: '200% 200%', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', animation: 'gradShift 4s ease infinite' }}>VIJAY D</span>
        </h1>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '3rem', opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(30px)', transition: 'all .8s ease .45s' }}>
        <div style={{ height: 1, width: 60, background: 'rgba(108,92,231,0.25)' }} />
        <span style={{ fontFamily: 'var(--ffm)', fontSize: '0.82rem', letterSpacing: '0.18em', color: 'var(--textMid)', textTransform: 'uppercase' }}>Electrical Engineer · Innovator · Patent Drafter</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '4rem', alignItems: 'end', maxWidth: 1100, opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(30px)', transition: 'all .8s ease .6s' }}>
        <p style={{ fontFamily: 'var(--ff)', fontWeight: 300, fontSize: 'clamp(1rem, 1.6vw, 1.25rem)', lineHeight: 1.75, color: 'var(--textMid)', maxWidth: 600 }}>
          B.Tech Electrical & Electronics Engineer building{' '}
          <span style={{ color: 'var(--accent)', fontWeight: 500 }}>assistive technologies, green innovations, and patented systems</span>{' '}
          that solve real problems. IEEE Member. 3 Patents Filed.
        </p>
        <div style={{ display: 'flex', gap: '2.5rem' }}>
          {[['3', 'Patents Filed'], ['4+', 'Projects'], ['98%', 'SCADA Score']].map(([val, lbl]) => (
            <div key={lbl} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--ffd)', fontWeight: 800, fontSize: '2.2rem', lineHeight: 1, background: 'linear-gradient(135deg, var(--accent), var(--accentLt))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', letterSpacing: '-0.03em' }}>{val}</div>
              <div style={{ fontFamily: 'var(--ffm)', fontSize: '0.65rem', color: 'var(--textLow)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 6 }}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', gap: '1rem', marginTop: '3rem', flexWrap: 'wrap', opacity: loaded ? 1 : 0, transition: 'all .8s ease .75s' }}>
        <a href="#projects" data-hover style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '0.85rem 2rem', borderRadius: 'var(--pill)', background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)', color: '#fff', fontFamily: 'var(--ff)', fontWeight: 600, fontSize: '0.9rem', boxShadow: '0 4px 32px rgba(108,92,231,0.35)', transition: 'transform .25s, box-shadow .25s' }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 48px rgba(108,92,231,0.5)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 32px rgba(108,92,231,0.35)' }}
        >View Projects <span style={{ fontSize: '1.1rem' }}>↓</span></a>
        <a href="#about" data-hover style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '0.85rem 2rem', borderRadius: 'var(--pill)', background: 'white', color: 'var(--accent)', fontFamily: 'var(--ff)', fontWeight: 500, fontSize: '0.9rem', border: '1.5px solid rgba(108,92,231,0.2)', boxShadow: '0 2px 16px rgba(108,92,231,0.12)', transition: 'transform .25s, box-shadow .25s' }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(108,92,231,0.22)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 16px rgba(108,92,231,0.12)' }}
        >About Me 👋</a>
      </div>
      <div style={{ position: 'absolute', bottom: '3rem', right: '3rem', padding: '0.7rem 1.2rem', borderRadius: 'var(--r)', background: 'white', border: '1px solid rgba(108,92,231,0.15)', display: 'flex', alignItems: 'center', gap: 8, animation: 'float 4s ease-in-out infinite', boxShadow: '0 4px 24px rgba(108,92,231,0.14)' }}>
        <span>📍</span>
        <div>
          <div style={{ fontFamily: 'var(--ffm)', fontSize: '0.7rem', color: 'var(--textLow)', letterSpacing: '0.06em' }}>BASED IN</div>
          <div style={{ fontFamily: 'var(--ff)', fontSize: '0.85rem', fontWeight: 500, color: 'var(--text)' }}>Trichy, Tamil Nadu</div>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: '3rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: loaded ? 0.5 : 0, transition: 'opacity .8s ease 1.2s' }}>
        <span style={{ fontFamily: 'var(--ffm)', fontSize: '0.62rem', letterSpacing: '0.15em', color: 'var(--textLow)', textTransform: 'uppercase' }}>Scroll</span>
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--accent), transparent)' }} />
      </div>
    </section>
  )
}

function About() {
  const [ref, inView] = useInView()

  const traits = [
    { icon: '⚡', label: 'Electrical Engineer', desc: 'B.Tech EEE, K. Ramakrishnan College of Technology. Expected Jan 2026.' },
    { icon: '🔬', label: 'R&D Enthusiast', desc: 'Hands-on research at IRMRA — polymer testing, material analysis, and lab instrumentation.' },
    { icon: '📜', label: 'Patent Drafter', desc: 'Active IP Cell member. 3 patents filed with the Indian Patent Office across health, green tech & automation.' },
    { icon: '🏆', label: 'IEEE Member', desc: 'Active participant in university clubs, hackathons, and national-level engineering competitions.' },
  ]

  const softSkills = ['Leadership', 'Critical Thinking', 'Problem Solving', 'Quick Learner', 'Digital Marketing', 'Negotiation', 'Teamwork', 'Communication']

  return (
    <section id="about" style={{ padding: '8rem 3rem', background: 'linear-gradient(145deg, #ede9ff 0%, #f5f3ff 35%, #e8f8f3 80%, #f0f8ff 100%)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div ref={ref} className="reveal" style={inView ? { opacity: 1, transform: 'none' } : {}}>
          <div style={{ fontFamily: 'var(--ffm)', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>◆ About Me</div>
          <h2 style={{ fontFamily: 'var(--ffd)', fontWeight: 800, fontSize: 'clamp(2.2rem, 5vw, 4rem)', lineHeight: 1.05, letterSpacing: '-0.03em', marginBottom: '4rem', color: 'var(--text)' }}>
            The person behind<br />
            <span style={{ background: 'linear-gradient(135deg, #6c5ce7, #a29bfe, #fd79a8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>the innovations</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
          <div className="reveal" style={{ transitionDelay: '0.1s', ...(inView ? { opacity: 1, transform: 'none' } : {}) }}>
            <div style={{
              background: 'linear-gradient(145deg, #faf9ff 0%, #f3f0ff 100%)',
              borderRadius: 'var(--rLg)',
              border: '1.5px solid rgba(108,92,231,0.22)',
              padding: '2.5rem',
              boxShadow: '0 16px 64px rgba(108,92,231,0.18), 0 2px 8px rgba(108,92,231,0.08), inset 0 1px 0 rgba(255,255,255,0.95)',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg, #6c5ce7, #a29bfe, #fd79a8, #00b894)' }} />
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '45%', background: 'linear-gradient(180deg, rgba(255,255,255,0.7) 0%, transparent 100%)', pointerEvents: 'none', borderRadius: 'var(--rLg)' }} />

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '1.8rem' }}>
                <div style={{
                  width: 72, height: 72, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.8rem', flexShrink: 0,
                  boxShadow: '0 4px 20px rgba(108,92,231,0.35)',
                }}>👨‍💻</div>
                <div>
                  <div style={{ fontFamily: 'var(--ffd)', fontWeight: 800, fontSize: '1.2rem', color: 'var(--text)' }}>Dharshan Vijay D</div>
                  <div style={{ fontFamily: 'var(--ffm)', fontSize: '0.7rem', color: 'var(--accent)', letterSpacing: '0.08em', marginTop: 4 }}>ELECTRICAL ENGINEER · PATENT DRAFTER</div>
                </div>
              </div>

              <p style={{ fontFamily: 'var(--ff)', fontWeight: 300, fontSize: '0.97rem', lineHeight: 1.85, color: 'var(--textMid)', marginBottom: '1.5rem' }}>
                I'm a highly motivated and results-driven engineering student from <strong style={{ color: 'var(--text)', fontWeight: 500 }}>Trichy, Tamil Nadu</strong>, with a background in Electrical & Electronics Engineering and a passion for innovation.
              </p>
              <p style={{ fontFamily: 'var(--ff)', fontWeight: 300, fontSize: '0.97rem', lineHeight: 1.85, color: 'var(--textMid)', marginBottom: '1.5rem' }}>
                I specialize in building <strong style={{ color: 'var(--accent)', fontWeight: 500 }}>assistive technology, smart automation, and sustainable engineering solutions</strong> — with 3 patents filed at the Indian Patent Office and hands-on experience from national competitions and industry internships.
              </p>
              <p style={{ fontFamily: 'var(--ff)', fontWeight: 300, fontSize: '0.97rem', lineHeight: 1.85, color: 'var(--textMid)' }}>
                Quick learner with strong communication skills and a <strong style={{ color: 'var(--text)', fontWeight: 500 }}>customer-first, problem-solving attitude</strong>. Eager to contribute, grow, and build things that matter.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '2rem' }}>
                {[
                  { icon: '✉️', text: 'dharshanvj23@gmail.com' },
                  { icon: '📞', text: '+91 7871566737' },
                  { icon: '📍', text: 'Trichy, Tamil Nadu' },
                ].map(item => (
                  <span key={item.text} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '0.35rem 0.85rem', borderRadius: 'var(--pill)', background: 'var(--bg1)', border: '1px solid var(--border)', fontFamily: 'var(--ff)', fontSize: '0.75rem', color: 'var(--textMid)' }}>
                    <span>{item.icon}</span>{item.text}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {traits.map((t, i) => (
              <div key={i} className="reveal gloss-tab" style={{
                transitionDelay: `${i * 0.1 + 0.2}s`,
                ...(inView ? { opacity: 1, transform: 'none' } : {}),
                display: 'flex', gap: '1.2rem', alignItems: 'flex-start',
                padding: '1.4rem 1.6rem',
                background: 'white',
                borderRadius: 'var(--r)',
                border: '1px solid rgba(108,92,231,0.12)',
                boxShadow: '0 2px 16px rgba(108,92,231,0.07)',
                transition: 'transform .25s, box-shadow .25s, border-color .25s',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(6px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(108,92,231,0.16)'; e.currentTarget.style.borderColor = 'rgba(108,92,231,0.3)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.boxShadow = '0 2px 16px rgba(108,92,231,0.07)'; e.currentTarget.style.borderColor = 'rgba(108,92,231,0.12)' }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(135deg, #f0edff, #e4dfff)', border: '1px solid rgba(108,92,231,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>{t.icon}</div>
                <div>
                  <div style={{ fontFamily: 'var(--ffd)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)', marginBottom: '0.3rem' }}>{t.label}</div>
                  <div style={{ fontFamily: 'var(--ff)', fontWeight: 300, fontSize: '0.82rem', color: 'var(--textMid)', lineHeight: 1.6 }}>{t.desc}</div>
                </div>
              </div>
            ))}

            <div className="reveal" style={{ transitionDelay: '0.6s', ...(inView ? { opacity: 1, transform: 'none' } : {}), padding: '1.6rem', background: 'white', borderRadius: 'var(--r)', border: '1px solid rgba(108,92,231,0.12)', boxShadow: '0 2px 16px rgba(108,92,231,0.07)' }}>
              <div style={{ fontFamily: 'var(--ffm)', fontSize: '0.68rem', letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>Soft Skills</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {softSkills.map((s, i) => {
                  const colors = ['#6c5ce7', '#00b894', '#e17055', '#0984e3', '#fd9644', '#a29bfe', '#fd79a8', '#00cec9']
                  return (
                    <span key={s} style={{
                      padding: '0.38rem 0.9rem', borderRadius: 'var(--pill)',
                      background: colors[i % colors.length] + '12',
                      border: `1px solid ${colors[i % colors.length]}30`,
                      fontFamily: 'var(--ffm)', fontSize: '0.7rem',
                      color: colors[i % colors.length],
                      letterSpacing: '0.04em', fontWeight: 500,
                    }}>{s}</span>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillsMarquee() {
  return (
    <div style={{ overflow: 'hidden', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '1.1rem 0', background: 'white' }}>
      <div style={{ display: 'flex', width: 'max-content', animation: 'marquee 22s linear infinite' }}>
        {[...SKILLS, ...SKILLS].map((s, i) => (
          <span key={i} style={{ padding: '0 2rem', whiteSpace: 'nowrap', fontFamily: 'var(--ffm)', fontSize: '0.75rem', color: 'var(--textMid)', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            {s}<span style={{ color: 'var(--accent)', fontSize: '0.5rem' }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function ProjectCard({ p, index }) {
  const [ref, inView] = useInView()
  const [hov, setHov] = useState(false)
  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${index * 0.1}s`, ...(inView ? { opacity: 1, transform: 'translateY(0)' } : {}) }}>
      <div data-hover onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
        borderRadius: 'var(--rLg)', overflow: 'hidden',
        background: `linear-gradient(145deg, ${p.color[0]}, ${p.color[1]})`,
        border: `1.5px solid ${hov ? p.accent + '50' : p.accent + '20'}`,
        padding: '2.2rem', height: '100%', display: 'flex', flexDirection: 'column', gap: '1.4rem',
        cursor: 'pointer', position: 'relative',
        transition: 'border-color .3s, transform .4s cubic-bezier(.22,1,.36,1), box-shadow .4s',
        transform: hov ? 'translateY(-6px) scale(1.01)' : 'translateY(0) scale(1)',
        boxShadow: hov ? `0 24px 64px ${p.accent}28` : `0 4px 24px ${p.accent}12`,
      }}>
        {/* Glossy top sheen — subtle on dark */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '45%', background: 'linear-gradient(180deg, rgba(255,255,255,0.10) 0%, transparent 100%)', pointerEvents: 'none', borderRadius: 'var(--rLg)' }} />
        <div style={{ position: 'absolute', top: -80, right: -80, width: 240, height: 240, borderRadius: '50%', background: `radial-gradient(circle, ${p.accent}18, transparent 70%)`, opacity: hov ? 1 : 0, transition: 'opacity .4s', pointerEvents: 'none' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <span style={{ fontFamily: 'var(--ffm)', fontSize: '0.68rem', color: p.accent, letterSpacing: '0.12em', opacity: 0.8 }}>{p.num}</span>
          <span style={{ fontSize: '2rem', filter: `drop-shadow(0 0 12px ${p.accent}60)`, transform: hov ? 'scale(1.15) rotate(8deg)' : 'scale(1)', transition: 'transform .4s', display: 'block' }}>{p.icon}</span>
        </div>
        <span style={{ fontFamily: 'var(--ffm)', fontSize: '0.65rem', color: p.accent, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{p.type}</span>
        <h3 style={{ fontFamily: 'var(--ffd)', fontWeight: 700, fontSize: 'clamp(1rem, 1.6vw, 1.3rem)', lineHeight: 1.3, color: '#ffffff', flex: 1 }}>{p.title}</h3>
        <p style={{ fontFamily: 'var(--ff)', fontWeight: 300, fontSize: '0.82rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.72)', opacity: hov ? 1 : 0.8, transition: 'opacity .3s' }}>{p.desc}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {p.tags.map(t => (
            <span key={t} style={{ padding: '0.28rem 0.75rem', borderRadius: 'var(--pill)', border: `1px solid ${p.accent}70`, background: `${p.accent}25`, fontFamily: 'var(--ffm)', fontSize: '0.65rem', color: p.accent, letterSpacing: '0.06em' }}>{t}</span>
          ))}
        </div>
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1.2rem', borderTop: `1px solid ${p.accent}20` }}>
          <div>
            <div style={{ fontFamily: 'var(--ffd)', fontWeight: 800, fontSize: '1.6rem', color: p.accent, lineHeight: 1 }}>{p.metric.val}</div>
            <div style={{ fontFamily: 'var(--ffm)', fontSize: '0.62rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 4 }}>{p.metric.label}</div>
          </div>
          <div style={{ width: 40, height: 40, borderRadius: '50%', border: `1.5px solid ${p.accent}40`, background: `${p.accent}10`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: p.accent, fontSize: '1rem', transform: hov ? 'rotate(-45deg)' : 'rotate(0)', transition: 'transform .3s' }}>↗</div>
        </div>
      </div>
    </div>
  )
}

function Projects() {
  const [ref, inView] = useInView()
  return (
    <section id="projects" style={{ padding: '8rem 3rem', background: 'linear-gradient(160deg, #f0edff 0%, #f8f7ff 45%, #e8f8f2 100%)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div ref={ref} className="reveal" style={inView ? { opacity: 1, transform: 'none' } : {}}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '4rem', flexWrap: 'wrap', gap: '2rem' }}>
            <div>
              <div style={{ fontFamily: 'var(--ffm)', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>◆ Selected Work</div>
              <h2 style={{ fontFamily: 'var(--ffd)', fontWeight: 800, fontSize: 'clamp(2.2rem, 5vw, 4rem)', lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--text)' }}>
                Projects &<br /><span style={{ color: 'var(--textMid)', fontWeight: 400, fontStyle: 'italic' }}>Innovations</span>
              </h2>
            </div>
            <p style={{ fontFamily: 'var(--ff)', fontWeight: 300, fontSize: '0.95rem', color: 'var(--textMid)', maxWidth: 380, lineHeight: 1.75 }}>From assistive devices to patented green technology — engineering solutions that create real-world impact.</p>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.25rem' }}>
          <div style={{ gridColumn: 'span 7' }}><ProjectCard p={PROJECTS[0]} index={0} /></div>
          <div style={{ gridColumn: 'span 5' }}><ProjectCard p={PROJECTS[1]} index={1} /></div>
          <div style={{ gridColumn: 'span 4' }}><ProjectCard p={PROJECTS[2]} index={2} /></div>
          <div style={{ gridColumn: 'span 4' }}><ProjectCard p={PROJECTS[3]} index={3} /></div>
          <div style={{ gridColumn: 'span 4' }}><ProjectCard p={PROJECTS[4]} index={4} /></div>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  const [active, setActive] = useState(0)
  const [ref, inView] = useInView()
  return (
    <section id="experience" style={{ padding: '8rem 3rem', background: 'linear-gradient(180deg, #f8f7ff 0%, #f0edff 100%)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div ref={ref} className="reveal" style={inView ? { opacity: 1, transform: 'none' } : {}}>
          <div style={{ fontFamily: 'var(--ffm)', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>◆ Experience</div>
          <h2 style={{ fontFamily: 'var(--ffd)', fontWeight: 800, fontSize: 'clamp(2.2rem, 5vw, 4rem)', lineHeight: 1.05, letterSpacing: '-0.03em', marginBottom: '4rem', color: 'var(--text)' }}>
            Where I've<br /><span style={{ color: 'var(--textMid)', fontWeight: 400, fontStyle: 'italic' }}>Made Impact</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {EXPERIENCE.map((exp, i) => (
              <button key={i} data-hover onClick={() => setActive(i)}
                className={`gloss-tab ${active === i ? 'active' : ''}`}
                style={{
                  textAlign: 'left', cursor: 'pointer', border: 'none',
                  padding: '1.4rem 1.6rem', borderRadius: 'var(--r)',
                  background: active === i
                    ? `linear-gradient(135deg, ${exp.color}18, ${exp.color}06)`
                    : 'white',
                  border: `1.5px solid ${active === i ? exp.color + '40' : 'rgba(108,92,231,0.12)'}`,
                  transition: 'all .25s',
                  boxShadow: active === i ? `0 8px 32px ${exp.color}18, inset 3px 0 0 ${exp.color}` : '0 2px 8px rgba(108,92,231,0.06)',
                }}>
                <div style={{ fontFamily: 'var(--ffd)', fontWeight: 700, fontSize: '1rem', color: active === i ? 'var(--text)' : 'var(--textMid)', marginBottom: 4, transition: 'color .25s' }}>
                  {exp.org.split(' ').slice(0, 3).join(' ')}…
                </div>
                <div style={{ fontFamily: 'var(--ffm)', fontSize: '0.68rem', color: active === i ? exp.color : 'var(--textLow)', letterSpacing: '0.06em', transition: 'color .25s' }}>{exp.period}</div>
              </button>
            ))}
          </div>
          <div style={{ background: 'white', borderRadius: 'var(--rLg)', border: '1.5px solid rgba(108,92,231,0.14)', padding: '2.5rem', position: 'relative', overflow: 'hidden', boxShadow: '0 4px 32px rgba(108,92,231,0.1), inset 0 1px 0 rgba(255,255,255,0.9)' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${EXPERIENCE[active].color}, transparent)` }} />
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '30%', background: 'linear-gradient(180deg, rgba(255,255,255,0.9) 0%, transparent 100%)', pointerEvents: 'none' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <div style={{ fontFamily: 'var(--ffm)', fontSize: '0.68rem', letterSpacing: '0.12em', color: EXPERIENCE[active].color, textTransform: 'uppercase', marginBottom: '0.5rem' }}>{EXPERIENCE[active].period}</div>
                <h3 style={{ fontFamily: 'var(--ffd)', fontWeight: 700, fontSize: '1.5rem', color: 'var(--text)', lineHeight: 1.2, marginBottom: '0.3rem' }}>{EXPERIENCE[active].role}</h3>
                <p style={{ fontFamily: 'var(--ff)', fontSize: '0.88rem', color: 'var(--textMid)' }}>{EXPERIENCE[active].org} — {EXPERIENCE[active].dept}</p>
              </div>
              {EXPERIENCE[active].current && (
                <span style={{ padding: '0.35rem 0.9rem', borderRadius: 'var(--pill)', background: 'rgba(0,184,148,0.1)', border: '1px solid rgba(0,184,148,0.28)', fontFamily: 'var(--ffm)', fontSize: '0.65rem', color: '#00b894', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00b894', animation: 'pulse 2s infinite', display: 'block' }} />CURRENT
                </span>
              )}
            </div>
            <div style={{ height: 1, background: 'var(--border)', margin: '1.8rem 0' }} />
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {EXPERIENCE[active].points.map((pt, i) => (
                <li key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <span style={{ color: EXPERIENCE[active].color, fontSize: '0.7rem', marginTop: 5, flexShrink: 0 }}>◆</span>
                  <span style={{ fontFamily: 'var(--ff)', fontSize: '0.9rem', lineHeight: 1.65, color: 'var(--textMid)', fontWeight: 300 }}>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Education() {
  const [ref, inView] = useInView()
  const edu = [
    { deg: 'B.Tech — Electrical & Electronics Engineering', school: 'K. Ramakrishnan College of Technology', loc: 'Trichy, Tamil Nadu', period: 'Sep 2022 – Jan 2026', gpa: '7.1 / 10', color: '#6c5ce7' },
    { deg: 'Higher Secondary Certificate (HSC)', school: 'Alpha Plus Matriculation School', loc: '', period: '2020 – 2022', gpa: null, color: '#00b894' },
    { deg: 'Secondary School Leaving Certificate (SSLC)', school: 'Alpha Plus Matriculation School', loc: '', period: '2019 – 2020', gpa: null, color: '#e17055' },
  ]
  return (
    <section id="education" style={{ padding: '8rem 3rem', background: 'linear-gradient(155deg, #f8f7ff 0%, #f2f0ff 50%, #fff5f0 100%)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div ref={ref} className="reveal" style={inView ? { opacity: 1, transform: 'none' } : {}}>
          <div style={{ fontFamily: 'var(--ffm)', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>◆ Education</div>
          <h2 style={{ fontFamily: 'var(--ffd)', fontWeight: 800, fontSize: 'clamp(2.2rem, 5vw, 4rem)', letterSpacing: '-0.03em', marginBottom: '4rem', color: 'var(--text)', lineHeight: 1.05 }}>
            Academic<br /><span style={{ color: 'var(--textMid)', fontWeight: 400, fontStyle: 'italic' }}>Foundation</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {edu.map((e, i) => (
              <div key={i} className="reveal gloss-tab" style={{ transitionDelay: `${i * 0.1}s`, ...(inView ? { opacity: 1, transform: 'none' } : {}), padding: '1.8rem', borderRadius: 'var(--r)', background: 'white', border: '1px solid rgba(108,92,231,0.12)', borderLeft: `3px solid ${e.color}`, boxShadow: '0 2px 16px rgba(108,92,231,0.07)', transition: 'box-shadow .3s, transform .3s' }}
                onMouseEnter={ev => { ev.currentTarget.style.boxShadow = `0 8px 32px ${e.color}22`; ev.currentTarget.style.transform = 'translateX(4px)' }}
                onMouseLeave={ev => { ev.currentTarget.style.boxShadow = '0 2px 16px rgba(108,92,231,0.07)'; ev.currentTarget.style.transform = 'translateX(0)' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                  <div>
                    <h4 style={{ fontFamily: 'var(--ffd)', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '0.3rem', lineHeight: 1.3 }}>{e.deg}</h4>
                    <p style={{ fontFamily: 'var(--ff)', fontSize: '0.82rem', color: 'var(--textMid)' }}>{e.school}</p>
                    {e.loc && <p style={{ fontFamily: 'var(--ffm)', fontSize: '0.68rem', color: 'var(--textLow)', marginTop: 4, letterSpacing: '0.06em' }}>📍 {e.loc}</p>}
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontFamily: 'var(--ffm)', fontSize: '0.7rem', color: 'var(--textLow)', letterSpacing: '0.06em' }}>{e.period}</div>
                    {e.gpa && <div style={{ fontFamily: 'var(--ffd)', fontWeight: 700, fontSize: '1.1rem', color: e.color, marginTop: 6 }}>{e.gpa}</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div>
            <h3 style={{ fontFamily: 'var(--ffd)', fontWeight: 700, fontSize: '1.4rem', color: 'var(--text)', marginBottom: '1.5rem' }}>Certifications & Achievements</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {CERTS.map((c, i) => (
                <div key={i} className="reveal gloss-tab" style={{ transitionDelay: `${i * 0.1 + 0.2}s`, ...(inView ? { opacity: 1, transform: 'none' } : {}), display: 'flex', gap: '1.2rem', alignItems: 'flex-start', padding: '1.4rem', borderRadius: 'var(--r)', background: 'white', border: '1px solid rgba(108,92,231,0.12)', boxShadow: '0 2px 12px rgba(108,92,231,0.07)', transition: 'border-color .25s, box-shadow .25s, transform .25s' }}
                  onMouseEnter={ev => { ev.currentTarget.style.borderColor = c.accent + '45'; ev.currentTarget.style.boxShadow = `0 8px 32px ${c.accent}18`; ev.currentTarget.style.transform = 'translateY(-3px)' }}
                  onMouseLeave={ev => { ev.currentTarget.style.borderColor = 'rgba(108,92,231,0.12)'; ev.currentTarget.style.boxShadow = '0 2px 12px rgba(108,92,231,0.07)'; ev.currentTarget.style.transform = 'translateY(0)' }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0, background: `${c.accent}12`, border: `1.5px solid ${c.accent}28`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>{c.icon}</div>
                  <div>
                    <div style={{ fontFamily: 'var(--ff)', fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)', marginBottom: 3 }}>{c.title}</div>
                    <div style={{ fontFamily: 'var(--ff)', fontSize: '0.78rem', color: 'var(--textMid)' }}>{c.issuer} · {c.year}</div>
                    {c.stat && <div style={{ fontFamily: 'var(--ffm)', fontSize: '0.68rem', color: c.accent, marginTop: 5, letterSpacing: '0.06em' }}>✦ {c.stat}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [ref, inView] = useInView()
  const [copied, setCopied] = useState(false)
  const copy = () => { navigator.clipboard.writeText('dharshanvj23@gmail.com'); setCopied(true); setTimeout(() => setCopied(false), 2000) }
  const links = [
    { label: 'Email', val: 'dharshanvj23@gmail.com', href: 'mailto:dharshanvj23@gmail.com', icon: '✉️', accent: '#6c5ce7' },
    { label: 'LinkedIn', val: 'Dharshan Vijay D', href: 'https://www.linkedin.com/in/vijaydharshan/', icon: '💼', accent: '#00b894' },
    { label: 'GitHub', val: 'dharshanvj', href: 'https://github.com/dharshanvj', icon: '🐙', accent: '#e17055' },
    { label: 'Phone', val: '+91 7871566737', href: 'tel:+917871566737', icon: '📞', accent: '#fd9644' },
  ]
  return (
    <section id="contact" style={{ padding: '8rem 3rem', background: 'linear-gradient(180deg, #f2f0ff 0%, #fdf0ff 100%)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div ref={ref} className="reveal" style={inView ? { opacity: 1, transform: 'none' } : {}}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ fontFamily: 'var(--ffm)', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>◆ Let's Connect</div>
            <h2 style={{ fontFamily: 'var(--ffd)', fontWeight: 800, fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1, letterSpacing: '-0.04em', color: 'var(--text)', marginBottom: '1.5rem' }}>
              Got a role or idea<br />
              <span style={{ background: 'linear-gradient(135deg, #6c5ce7, #a29bfe, #fd79a8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>in mind?</span>
            </h2>
            <p style={{ fontFamily: 'var(--ff)', fontWeight: 300, fontSize: '1.05rem', color: 'var(--textMid)', maxWidth: 480, margin: '0 auto' }}>Open to full-time roles, internships, and meaningful collaborations. Let's build something together.</p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '3.5rem' }}>
            <button data-hover onClick={copy} style={{ background: 'white', border: '1.5px solid rgba(108,92,231,0.2)', borderRadius: 'var(--pill)', padding: '1.1rem 2.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', transition: 'all .3s', animation: 'borderGlow 3s ease-in-out infinite', boxShadow: '0 4px 24px rgba(108,92,231,0.14)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg1)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              <span style={{ fontSize: '1.2rem' }}>{copied ? '✅' : '✉️'}</span>
              <span style={{ fontFamily: 'var(--ffd)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text)' }}>dharshanvj23@gmail.com</span>
              <span style={{ fontFamily: 'var(--ffm)', fontSize: '0.7rem', color: copied ? '#00b894' : 'var(--textLow)', letterSpacing: '0.08em' }}>{copied ? 'COPIED!' : 'CLICK TO COPY'}</span>
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
            {links.map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" data-hover className="gloss-tab" style={{ padding: '1.6rem 1.2rem', borderRadius: 'var(--r)', background: 'white', border: '1.5px solid rgba(108,92,231,0.12)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', textAlign: 'center', transition: 'all .3s', boxShadow: '0 2px 12px rgba(108,92,231,0.07)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = l.accent + '50'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.background = l.accent + '08'; e.currentTarget.style.boxShadow = `0 12px 40px ${l.accent}22` }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(108,92,231,0.12)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = 'white'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(108,92,231,0.07)' }}
              >
                <span style={{ fontSize: '1.8rem' }}>{l.icon}</span>
                <div>
                  <div style={{ fontFamily: 'var(--ffm)', fontSize: '0.65rem', letterSpacing: '0.1em', color: l.accent, textTransform: 'uppercase', marginBottom: 4 }}>{l.label}</div>
                  <div style={{ fontFamily: 'var(--ff)', fontSize: '0.78rem', color: 'var(--textMid)', wordBreak: 'break-all' }}>{l.val}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{ padding: '2rem 3rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', flexWrap: 'wrap', gap: '1rem', boxShadow: '0 -4px 24px rgba(108,92,231,0.07)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ width: 26, height: 26, borderRadius: 7, background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--ffm)', fontSize: '0.65rem', color: '#fff', fontWeight: 800, boxShadow: '0 2px 8px rgba(108,92,231,0.3)' }}>DV</div>
        <span style={{ fontFamily: 'var(--ffm)', fontSize: '0.72rem', color: 'var(--textLow)', letterSpacing: '0.06em' }}>DHARSHAN VIJAY D · BUILT WITH REACT + VITE</span>
      </div>
      <span style={{ fontFamily: 'var(--ffm)', fontSize: '0.68rem', color: 'var(--textLow)', letterSpacing: '0.06em' }}>© 2026 · TRICHY, TAMIL NADU</span>
    </footer>
  )
}

export default function App() {
  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = GLOBAL_CSS
    document.head.appendChild(style)
    return () => document.head.removeChild(style)
  }, [])
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in') })
    }, { threshold: 0.1 })
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <SkillsMarquee />
        <About />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
