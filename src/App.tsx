import { useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Icosahedron, MeshDistortMaterial, Stars } from '@react-three/drei'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, ShieldCheck,
  Crosshair, Activity, Terminal, Cpu, Network, ScanEye, ChevronDown, Sparkles,
  ExternalLink, Code2, Radar, LockKeyhole, Fingerprint, Zap, BookOpen, BriefcaseBusiness, ChevronLeft, ChevronRight
} from 'lucide-react'

type Project = { title: string; type: string; description: string; stack: string[]; outcome: string }
type Dossier = 'threxia' | 'shinzo' | null

const GITHUB = 'https://github.com/PrinceJacob0812'
const LINKEDIN = 'https://www.linkedin.com/in/prince-jacob-m'
const EMAIL = 'princejacob454@gmail.com'
const asset = (name: string) => `/Personal-Cybersecurity-Portfolio-Prince-Jacob-M/assets/${name}`
const portraitSrc = asset('prince-jacob.webp')

const projects: Project[] = [
  {
    title: 'SecureFlow — CNAPP Security Dashboard',
    type: 'ZAALIMA INTERNSHIP / DEVSECOPS',
    description: 'A centralized security dashboard covering pipeline monitoring, vulnerability management, SBOM exploration and AI-assisted vulnerability triage.',
    stack: ['React', 'Vite', 'Semgrep', 'Syft', 'Grype', 'Cosign', 'OPA', 'JSONL'],
    outcome: 'Contributed to SAST integration, pipeline log standardization, triage dataset preparation and a supply-chain security exercise.'
  },
  {
    title: 'eBPF Autonomous Threat Hunting SOC',
    type: 'THREAT HUNTING / SOAR INTEGRATION',
    description: 'An automated Linux threat detection and response workflow connecting normalized telemetry with response orchestration.',
    stack: ['Python', 'REST API', 'eBPF', 'Tetragon', 'Falco', 'Kafka', 'n8n', 'Docker Compose'],
    outcome: 'Developed the SOAR Response Status API with token authentication, schema validation, duplicate/conflict handling and JSONL persistence.'
  },
  {
    title: 'Real-Time Phishing Detection Browser Extension',
    type: 'MACHINE LEARNING / BROWSER SECURITY',
    description: 'A browser extension that classifies suspicious URLs and uses threat-intelligence services to enrich analysis.',
    stack: ['Python', 'Random Forest', 'Threat Intelligence APIs'],
    outcome: 'Built URL analysis and alerting workflow for identifying potentially malicious links.'
  },
  {
    title: 'Network Vulnerability Scanner',
    type: 'NETWORK SECURITY / PYTHON',
    description: 'A Python assessment tool for identifying potential weaknesses in network devices and web applications.',
    stack: ['Python', 'Networking', 'Security Assessment'],
    outcome: 'Organizes findings by severity and produces remediation-focused reports.'
  },
  {
    title: 'AI-Powered Job Application Copilot',
    type: 'LLM / FULL-STACK ENGINEERING',
    description: 'A multi-agent LLM application with specialized agents and a coordinator that routes user requests.',
    stack: ['Python', 'FastAPI', 'LangChain', 'React', 'MongoDB'],
    outcome: 'Added guardrails, output validation, retry handling and test cases to improve reliability.'
  },
  {
    title: 'Web Application Security Labs',
    type: 'APPLICATION SECURITY / CONTROLLED LABS',
    description: 'Hands-on vulnerability assessment practice across intentionally vulnerable training applications.',
    stack: ['DVWA', 'Mutillidae II', 'OWASP WebGoat', 'Burp Suite', 'OWASP ZAP', 'SQLmap'],
    outcome: 'Practiced identifying, validating and documenting web application weaknesses in authorized lab environments.'
  },
  {
    title: 'Image Encryption & Decryption System',
    type: 'CRYPTOGRAPHY / PYTHON',
    description: 'A GUI-based application exploring image confidentiality through cryptographic techniques.',
    stack: ['Python', 'Cryptography', 'GUI'],
    outcome: 'Implemented image encryption and decryption workflows for learning secure data handling.'
  }
]

const skillGroups = [
  { icon: Crosshair, title: 'Offensive security', desc: 'Assess, validate and report application and network weaknesses.', tags: ['VAPT', 'Penetration Testing', 'OWASP Top 10', 'Red Team Simulation', 'Risk Classification'] },
  { icon: ShieldCheck, title: 'Security tooling', desc: 'Practical familiarity with industry-standard assessment and analysis tools.', tags: ['Nmap', 'Burp Suite', 'Metasploit', 'Nessus', 'Wireshark', 'OWASP ZAP', 'WMAP', 'SQLmap', 'Shodan', 'Censys', 'Scapy', 'Splunk'] },
  { icon: Activity, title: 'DevSecOps & supply chain', desc: 'Shift security checks into build, artifact and delivery workflows.', tags: ['SAST', 'Semgrep', 'SBOM', 'Syft', 'Grype', 'Trivy', 'Cosign', 'OPA', 'CI/CD', 'Container Security'] },
  { icon: Network, title: 'SOC & threat hunting', desc: 'Connect endpoint telemetry, event pipelines and response automation.', tags: ['eBPF', 'Kafka', 'n8n SOAR', 'Tetragon', 'Falco', 'Log Centralization', 'Incident Response'] },
  { icon: Code2, title: 'Programming & APIs', desc: 'Build interfaces, services and automation that support security operations.', tags: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'FastAPI', 'Flask', 'Node.js', 'REST APIs'] },
  { icon: Cpu, title: 'Platforms & engineering', desc: 'Work across Linux environments, containers, version control and data stores.', tags: ['Kali Linux', 'Linux', 'Docker', 'Docker Compose', 'Git', 'GitHub', 'React', 'MySQL', 'MongoDB'] },
]

function OrbitalCore() {
  const mesh = useRef<any>(null)
  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta * 0.14
      mesh.current.rotation.y += delta * 0.22
      mesh.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.13
    }
  })
  return <Float speed={1.25} rotationIntensity={0.25} floatIntensity={0.35}>
    <group ref={mesh}>
      <Icosahedron args={[1.18, 2]}>
        <MeshDistortMaterial color="#73ffab" emissive="#0d6936" emissiveIntensity={0.7} roughness={0.22} metalness={0.72} distort={0.28} speed={1.7} />
      </Icosahedron>
      <mesh rotation={[Math.PI / 2.7, 0.3, 0.2]}>
        <torusGeometry args={[1.7, 0.008, 8, 180]} />
        <meshBasicMaterial color="#73ffab" transparent opacity={0.72} />
      </mesh>
      <mesh rotation={[0.4, Math.PI / 2.2, 0.7]}>
        <torusGeometry args={[2.05, 0.006, 8, 180]} />
        <meshBasicMaterial color="#b77cff" transparent opacity={0.5} />
      </mesh>
    </group>
  </Float>
}

function HeroScene() {
  return <div className="hero-canvas" aria-hidden="true">
    <Canvas camera={{ position: [0, 0, 5.5], fov: 43 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 2, 4]} intensity={2.1} color="#7bffb0" />
      <pointLight position={[-3, -2, -1]} intensity={1.5} color="#a75cff" />
      <Stars radius={80} depth={35} count={1200} factor={2.2} saturation={0} fade speed={0.3} />
      <OrbitalCore />
    </Canvas>
  </div>
}

function MagneticButton({ children, href, primary = false }: { children: ReactNode; href: string; primary?: boolean }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 180, damping: 16 }), sy = useSpring(y, { stiffness: 180, damping: 16 })
  return <motion.a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
    className={`button ${primary ? 'button-primary' : ''}`} style={{ x: sx, y: sy }}
    onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX-r.left-r.width/2)*0.12); y.set((e.clientY-r.top-r.height/2)*0.12) }}
    onPointerLeave={() => { x.set(0); y.set(0) }}>
    {children}<ArrowUpRight size={15} />
  </motion.a>
}

function Header({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [open, setOpen] = useState(false)
  const links = [['About','about'],['Capabilities','capabilities'],['Realms','realms'],['Work','work'],['Journey','journey']]
  return <header className="site-header">
    <a className="wordmark" href="#home" onClick={e=>{e.preventDefault();onNavigate('home')}}>
      <span className="wordmark-symbol">PJ<span>✳</span></span><span>PRINCE JACOB<small>CYBERSECURITY / 001</small></span>
    </a>
    <button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
    <nav className={open?'nav-open':''}>{links.map(([label,id])=><a key={id} href={`#${id}`} onClick={e=>{e.preventDefault();onNavigate(id);setOpen(false)}}>{label}</a>)}<a className="nav-contact" href="#contact" onClick={e=>{e.preventDefault();onNavigate('contact');setOpen(false)}}>CONTACT ↗</a></nav>
  </header>
}

function SectionLabel({ n, children, tone='green' }: { n: string; children: ReactNode; tone?: string }) {
  return <div className={`section-label ${tone}`}><span>{n}</span><i />{children}</div>
}

function DossierModal({ dossier, close }: { dossier: Dossier; close: () => void }) {
  if (!dossier) return null
  const isGreen = dossier === 'threxia'
  const title = isGreen ? 'THREXIA' : 'SHINZO'
  const subtitle = isGreen ? 'PHOENIX PROTOCOL / DEFENSIVE INTELLIGENCE' : 'DRAGON PROTOCOL / OFFENSIVE INTELLIGENCE'
  const body = isGreen
    ? 'An AI-powered defensive security platform concept focused on unifying security telemetry, detection engineering, AI-assisted investigation, threat-intelligence enrichment and governed response workflows. The Phoenix represents resilience, protection and recovery. This is an evolving personal initiative.'
    : 'An AI-assisted offensive security platform concept for authorized reconnaissance, tool orchestration, vulnerability analysis, evidence capture and report generation. The Dragon represents precision, power and controlled execution. Any active testing is intended to remain within explicitly authorized scope and human approval.'
  const tools = isGreen
    ? ['Python','FastAPI','React','TypeScript','Kafka','PostgreSQL','Sigma','LangGraph','LangChain','Gemini','ChromaDB','Sentence Transformers','MCP','MITRE ATT&CK','Docker','Pytest']
    : ['Python','Linux','Nmap','Burp Suite','Reconnaissance','Vulnerability Analysis','AI-assisted Reporting','Human Approval']
  return <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close}>
    <motion.div className={`dossier-modal ${isGreen?'green-modal':'purple-modal'}`} initial={{y:35,scale:.96}} animate={{y:0,scale:1}} exit={{y:25,scale:.97}} onClick={e=>e.stopPropagation()}>
      <button className="modal-x" onClick={close} aria-label="Close dossier"><X/></button>
      <SectionLabel n={isGreen?'DEFENCE / 001':'OFFENCE / 002'} tone={isGreen?'green':'purple'}>{subtitle}</SectionLabel>
      <h2>{title}</h2><p>{body}</p>
      <h4>TECHNOLOGY & CAPABILITY MAP</h4><div className="modal-tags">{tools.map(t=><span key={t}>{t}</span>)}</div>
      <div className="modal-note"><LockKeyhole size={16}/> PROJECT STATUS: CONCEPT / ACTIVE DEVELOPMENT · HUMAN-APPROVED SCOPE</div>
      <button className="button" onClick={close}>CLOSE DOSSIER <X size={15}/></button>
    </motion.div>
  </motion.div>
}

function ProjectModal({ project, close }: { project: Project | null; close: () => void }) {
  if (!project) return null
  return <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close}>
    <motion.div className="dossier-modal project-modal" initial={{y:35,scale:.96}} animate={{y:0,scale:1}} exit={{y:25,scale:.97}} onClick={e=>e.stopPropagation()}>
      <button className="modal-x" onClick={close} aria-label="Close project"><X/></button>
      <SectionLabel n="PROJECT FILE / OPEN">{project.type}</SectionLabel><h2>{project.title}</h2><p>{project.description}</p><h4>CONTRIBUTION / OUTCOME</h4><p>{project.outcome}</p>
      <h4>TECH STACK</h4><div className="modal-tags">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
      <a className="button" href={GITHUB} target="_blank" rel="noreferrer">EXPLORE GITHUB <ExternalLink size={15}/></a>
    </motion.div>
  </motion.div>
}

function App() {
  const [dossier,setDossier] = useState<Dossier>(null)
  const [project,setProject] = useState<Project|null>(null)
  const [repos,setRepos] = useState<any[]>([])
  const [repoStatus,setRepoStatus] = useState('CONNECTING TO GITHUB')
  const [menuSignal,setMenuSignal] = useState('SYSTEM ONLINE')
  const [scrollProgress,setScrollProgress] = useState(0)
  const [terminalOpen,setTerminalOpen] = useState(false)
  const [mobileHint,setMobileHint] = useState(true)
  const [activeIndex,setActiveIndex] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const touchStart = useRef<{x:number;y:number;time:number}|null>(null)
  const sectionIds = useMemo(()=>['home','about','capabilities','realms','work','journey','contact'],[])

  const navigate = (id: string) => {
    document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'})
    setActiveIndex(Math.max(0,sectionIds.indexOf(id)))
    setMenuSignal(`NAVIGATION / ${id.toUpperCase()}`)
  }

  useEffect(()=>{
    const ctx = gsap.context(()=>{
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach(el=>{
        gsap.fromTo(el,{y:36,opacity:0},{y:0,opacity:1,duration:.85,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',toggleActions:'play none none reverse'}})
      })
    },rootRef)
    return ()=>ctx.revert()
  },[])

  useEffect(()=>{
    ScrollTrigger.refresh()
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 350)
    return () => window.clearTimeout(timer)
  },[])

  useEffect(()=>{
    const onScroll=()=>{
      const max=document.documentElement.scrollHeight-window.innerHeight
      setScrollProgress(max>0?window.scrollY/max:0)
    }
    window.addEventListener('scroll',onScroll,{passive:true})
    onScroll()
    return ()=>window.removeEventListener('scroll',onScroll)
  },[])

  useEffect(()=>{
    const timer=setTimeout(()=>setMobileHint(false),6500)
    return ()=>clearTimeout(timer)
  },[])

  useEffect(()=>{
    let cancelled=false
    fetch('https://api.github.com/users/PrinceJacob0812/repos?sort=updated&per_page=8')
      .then(r=>{if(!r.ok)throw new Error('GitHub API unavailable');return r.json()})
      .then(data=>{if(cancelled)return;setRepos(Array.isArray(data)?data:[]);setRepoStatus('LIVE PUBLIC REPOSITORIES')})
      .catch(()=>{if(!cancelled)setRepoStatus('GITHUB PROFILE LINKED')})
    return ()=>{cancelled=true}
  },[])

  useEffect(()=>{
    const onKey=(e:KeyboardEvent)=>{
      if(e.key==='Escape'){setDossier(null);setProject(null);setTerminalOpen(false)}
      if(e.key==='ArrowDown' && !dossier && !project){e.preventDefault();const i=sectionIds.findIndex(id=>id===getCurrentSection());navigate(sectionIds[Math.min(i+1,sectionIds.length-1)])}
      if(e.key==='ArrowUp' && !dossier && !project){e.preventDefault();const i=sectionIds.findIndex(id=>id===getCurrentSection());navigate(sectionIds[Math.max(i-1,0)])}
    }
    const getCurrentSection=()=>{let current='home';for(const id of sectionIds){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<window.innerHeight*.45)current=id}return current}
    window.addEventListener('keydown',onKey)
    return ()=>window.removeEventListener('keydown',onKey)
  },[sectionIds,dossier,project])

  const onPointerDown=(e:React.PointerEvent)=>{
    if(e.pointerType!=='touch')return
    const target=e.target as HTMLElement
    if(target.closest('a,button,input,textarea,select,[role="button"],.modal-backdrop')){touchStart.current=null;return}
    touchStart.current={x:e.clientX,y:e.clientY,time:Date.now()}
  }
  const onPointerUp=(e:React.PointerEvent)=>{
    const start=touchStart.current
    touchStart.current=null
    if(!start||e.pointerType!=='touch')return
    const dx=e.clientX-start.x,dy=e.clientY-start.y,duration=Date.now()-start.time
    if(Math.abs(dx)<64||Math.abs(dx)<Math.abs(dy)*1.25||duration>1200)return
    const active=sectionIds.reduce((best,id,i)=>{
      const rect=document.getElementById(id)?.getBoundingClientRect()
      const distance=rect?Math.abs(rect.top+rect.height/2-window.innerHeight/2):Infinity
      const bestRect=document.getElementById(sectionIds[best])?.getBoundingClientRect()
      const bestDistance=bestRect?Math.abs(bestRect.top+bestRect.height/2-window.innerHeight/2):Infinity
      return distance<bestDistance?i:best
    },0)
    const next=Math.max(0,Math.min(sectionIds.length-1,active+(dx<0?1:-1)))
    if(next!==active){navigate(sectionIds[next]);setMenuSignal(`SWIPE / ${dx<0?'NEXT':'PREVIOUS'} SECTION`)}
  }

  return <div ref={rootRef} className="app-shell" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={()=>{touchStart.current=null}}>
    <div className="signal-backdrop" aria-hidden="true"/><div className="ambient ambient-green"/><div className="ambient ambient-purple"/><div className="noise-layer"/>
    <div className="scroll-progress" style={{transform:`scaleX(${scrollProgress})`}}/>
    <Header onNavigate={navigate}/>
    <main>
      <section className="hero-section" id="home">
        <HeroScene/>
        <div className="hero-grid"/>
        <div className="hero-content page-width">
          <div className="eyebrow"><span className="live-dot"/> AVAILABLE FOR CYBERSECURITY OPPORTUNITIES <span className="eyebrow-code">IND / 2026</span></div>
          <div className="hero-copy-grid">
            <div>
              <div className="mono muted intro-line">CYBERSECURITY ENGINEER / OFFENSIVE SECURITY / DEVSECOPS</div>
              <h1>THINK LIKE<br/><span className="stroke-text">AN ATTACKER.</span><br/><span className="green-text">BUILD TO DEFEND.</span></h1>
              <p className="hero-intro">I'm <strong>Prince Jacob M</strong> — a Cyber Security graduate who builds at the intersection of offensive security, DevSecOps, threat hunting and intelligent automation. I explore how systems fail, then turn that understanding into stronger systems.</p>
              <div className="hero-actions"><MagneticButton href="#realms" primary>ENTER THE REALMS</MagneticButton><MagneticButton href={`mailto:${EMAIL}`}>CONTACT ME</MagneticButton><MagneticButton href={GITHUB}>GITHUB</MagneticButton></div>
              <div className="hero-metrics"><div><b>07</b><span>PROJECTS & BUILDS</span></div><div><b>01</b><span>RESEARCH PAPER</span></div><div><b>∞</b><span>QUESTIONS TO EXPLORE</span></div></div>
            </div>
            <div className="portrait-stage">
              <div className="portrait-orbit orbit-a"/><div className="portrait-orbit orbit-b"/>
              <div className="portrait-frame"><img src={portraitSrc} alt="Prince Jacob M wearing a black suit"/></div>
              <div className="portrait-badge badge-left"><Fingerprint size={14}/> IDENTITY VERIFIED<strong>PRINCE JACOB M</strong></div>
              <div className="portrait-badge badge-right"><Radar size={14}/> CURRENT DIRECTIVE<strong>BUILD / BREAK / SECURE</strong></div>
              <div className="portrait-side-label">OFFENSIVE MINDSET · DEFENSIVE ENGINEERING</div>
            </div>
          </div>
          <div className="scroll-hint"><span>SCROLL TO EXPLORE</span><ChevronDown size={16}/><span>01 / 07</span></div>
        </div>
      </section>

      <section className="intro-section section-pad" id="about">
        <div className="page-width">
          <SectionLabel n="01">THE HUMAN BEHIND THE TERMINAL</SectionLabel>
          <div className="about-layout">
            <h2 className="display-heading gsap-reveal">Curiosity is the<br/><em>first line of defence.</em></h2>
            <div className="about-text gsap-reveal"><p>I'm a <strong>Computer Science and Engineering graduate specialising in Cyber Security</strong> from SRM Institute of Science and Technology. My practical experience spans vulnerability assessment, web application security testing, DevSecOps, software supply-chain security and SOC automation.</p><p>I enjoy moving between the attacker mindset and the builder mindset — from reconnaissance and vulnerability analysis to detection logic, API design and response automation. I value practical learning, responsible testing and tools that solve real problems.</p><div className="about-links"><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={15}/> LINKEDIN</a><a href={GITHUB} target="_blank" rel="noreferrer"><Github size={15}/> GITHUB</a><a href={`mailto:${EMAIL}`}><Mail size={15}/> EMAIL</a></div></div>
          </div>
          <div className="identity-strip"><span>01 / ATTACKER MINDSET</span><span>02 / BUILDER DISCIPLINE</span><span>03 / DEFENDER INSTINCT</span><span>04 / CONTINUOUS LEARNING</span></div>
        </div>
      </section>

      <section className="skills-section section-pad" id="capabilities">
        <div className="page-width"><SectionLabel n="02">CAPABILITY MATRIX</SectionLabel><div className="section-heading-row"><h2 className="display-heading gsap-reveal">Skills with <em>purpose.</em></h2><p>Practical security knowledge, engineering foundations and the tools I use to keep learning.</p></div>
          <div className="skills-grid">{skillGroups.map((group,i)=>{const Icon=group.icon;return <motion.article className="skill-card" key={group.title} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{delay:i*.07,duration:.55}} whileHover={{y:-7,rotateX:2}}><div className="skill-card-top"><span>0{i+1} / CAPABILITY</span><Icon size={22}/></div><h3>{group.title}</h3><p>{group.desc}</p><div className="tag-cloud">{group.tags.map(t=><span key={t}>{t}</span>)}</div></motion.article>})}</div>
        </div>
      </section>

      <section className="realms-section section-pad" id="realms">
        <div className="page-width"><div className="realms-intro"><SectionLabel n="03">TWO MINDS. TWO MISSIONS.</SectionLabel><h2 className="display-heading">Choose your <em>side of the signal.</em></h2><p>Two independent project identities. One is built to protect. The other is designed to test resilience. Both are personal initiatives in development.</p></div>
          <div className="realms-grid">
            <motion.article className="realm-card threxia-card" whileHover={{y:-9}} onClick={()=>setDossier('threxia')} onKeyDown={e=>e.key==='Enter'&&setDossier('threxia')} tabIndex={0} role="button" aria-label="Open THREXIA dossier">
              <div className="realm-top"><span>DEFENSIVE INTELLIGENCE / 001</span><span className="status-pill">IN DEVELOPMENT</span></div><div className="realm-art"><div className="art-orbit"/><img src={asset("threxia-phoenix.webp")} alt="THREXIA phoenix guardian"/></div>
              <div className="realm-bottom"><span className="realm-code">THREXIA // PHOENIX PROTOCOL</span><h3>THREXIA</h3><p>AI-powered defensive security concept for telemetry, detection engineering, AI-assisted investigation and governed response.</p><div className="realm-stack">PYTHON · FASTAPI · KAFKA · SIGMA · MITRE ATT&CK · LANGGRAPH</div><div className="realm-cta">OPEN DEFENSIVE DOSSIER <ArrowUpRight/></div></div>
            </motion.article>
            <motion.article className="realm-card shinzo-card" whileHover={{y:-9}} onClick={()=>setDossier('shinzo')} onKeyDown={e=>e.key==='Enter'&&setDossier('shinzo')} tabIndex={0} role="button" aria-label="Open SHINZO dossier">
              <div className="realm-top"><span>OFFENSIVE INTELLIGENCE / 002</span><span className="status-pill">IN DEVELOPMENT</span></div><div className="realm-art"><div className="art-orbit"/><img src={asset("shinzo-dragon.webp")} alt="SHINZO purple dragon"/></div>
              <div className="realm-bottom"><span className="realm-code">SHINZO // DRAGON PROTOCOL</span><h3>SHINZO</h3><p>AI-assisted offensive security concept for authorized reconnaissance, tool orchestration, vulnerability analysis and reporting.</p><div className="realm-stack">PYTHON · LINUX · NMAP · BURP SUITE · RECON · AI REPORTING</div><div className="realm-cta">OPEN OFFENSIVE DOSSIER <ArrowUpRight/></div></div>
            </motion.article>
          </div>
        </div>
      </section>

      <section className="work-section section-pad" id="work"><div className="page-width">
        <SectionLabel n="04">SELECTED WORK / ENGINEERING LOG</SectionLabel><div className="section-heading-row"><h2 className="display-heading">Proof of <em>practice.</em></h2><a className="text-link" href={`${GITHUB}?tab=repositories`} target="_blank" rel="noreferrer">ALL REPOSITORIES <ArrowUpRight size={15}/></a></div>
        <div className="projects-grid">{projects.map((p,i)=><motion.button key={p.title} className="project-card" onClick={()=>setProject(p)} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{delay:(i%3)*.07}} whileHover={{y:-5}}><span className="project-index">PROJECT / {String(i+1).padStart(2,'0')}</span><span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.description}</p><div className="project-foot"><span>{p.stack.slice(0,3).join(' · ')}</span><ArrowUpRight size={17}/></div></motion.button>)}</div>
        <div className="github-live"><div><span className="live-dot"/><span>{repoStatus}</span></div><div className="repo-list">{repos.slice(0,6).map(repo=><a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer"><span>{repo.name}</span><small>{repo.language||'SOURCE'}</small><ArrowUpRight size={13}/></a>)}</div><a className="github-profile-link" href={GITHUB} target="_blank" rel="noreferrer"><Github size={16}/> VIEW GITHUB PROFILE <ArrowUpRight size={14}/></a></div>
      </div></section>

      <section className="journey-section section-pad" id="journey"><div className="page-width">
        <SectionLabel n="05">THE JOURNEY / EDUCATION & EXPERIENCE</SectionLabel><h2 className="display-heading gsap-reveal">Built on <em>curiosity.</em></h2>
        <div className="timeline">
          <article><div className="timeline-date">OCT — DEC 2026</div><div className="timeline-marker"/><div className="timeline-copy"><span>PROFESSIONAL EXPERIENCE</span><h3>Cybersecurity Intern — Security Platform & Red Team Engineering</h3><h4>Zaalima Development Pvt. Ltd. · Bengaluru, India (Remote)</h4><p>Contributed to a CNAPP security dashboard and an eBPF-based autonomous threat hunting SOC, spanning DevSecOps, supply-chain security, API integration and SOAR response workflows.</p></div></article>
          <article><div className="timeline-date">2022 — 2026</div><div className="timeline-marker"/><div className="timeline-copy"><span>EDUCATION</span><h3>B.Tech — Computer Science & Engineering (Cyber Security)</h3><h4>SRM Institute of Science and Technology, Ramapuram · CGPA 8.02 / 10</h4><p>Graduated in 2026 with a focus on cybersecurity, software engineering and applied security projects.</p></div></article>
          <article><div className="timeline-date">MAY 2025</div><div className="timeline-marker"/><div className="timeline-copy"><span>RESEARCH PUBLICATION / ICSIE 2025</span><h3>Real-Time Phishing Detection Browser Extension Using Random Forest and Integrations for Enhanced Security</h3><h4>Published research paper</h4><p>Explored machine-learning-based phishing URL detection supported by threat-intelligence integrations.</p></div></article>
        </div>
        <div className="cert-section"><h3>CONTINUOUS DEVELOPMENT</h3><div className="cert-list">{['CEH — Pencap Institute of Excellence (In Progress)','Information & Security Management — (ISC)² course','Full-Stack Web Development — Pantech','Node.js & JWT Backend API — Cybrary','Java Certification — Learners Tube','Database Management System — Great Learning'].map(x=><span key={x}><BookOpen size={13}/>{x}</span>)}</div></div>
      </div></section>

      <section className="contact-section section-pad" id="contact"><div className="page-width"><div className="contact-panel"><SectionLabel n="06">OPEN CHANNEL / CONTACT</SectionLabel><h2>Let's make systems<br/><em>harder to break.</em></h2><p>Open to opportunities in penetration testing, VAPT, security engineering, DevSecOps and security automation. If you're building something meaningful, let's talk.</p><div className="contact-actions"><a className="button button-primary" href={`mailto:${EMAIL}`}>START A CONVERSATION <Mail size={15}/></a><a className="button" href={LINKEDIN} target="_blank" rel="noreferrer">LINKEDIN <Linkedin size={15}/></a><a className="button" href={GITHUB} target="_blank" rel="noreferrer">GITHUB <Github size={15}/></a></div><div className="contact-details"><span><Mail size={14}/>{EMAIL}</span><span><BriefcaseBusiness size={14}/>CHENNAI, INDIA · OPEN TO RELOCATION</span></div></div><footer><span>© {new Date().getFullYear()} PRINCE JACOB M · BUILT WITH INTENTION.</span><span>SECURE BY DESIGN ✳</span><a href="#home" onClick={e=>{e.preventDefault();navigate('home')}}>BACK TO TOP ↑</a></footer></div></section>
    </main>

    <nav className="gesture-nav" aria-label="Section navigation"><button aria-label="Previous section" onClick={()=>navigate(sectionIds[Math.max(0,activeIndex-1)])} disabled={activeIndex===0}><ChevronLeft/></button><span>{String(activeIndex+1).padStart(2,"0")} / 07 · SWIPE OR TAP</span><button aria-label="Next section" onClick={()=>navigate(sectionIds[Math.min(sectionIds.length-1,activeIndex+1)])} disabled={activeIndex===sectionIds.length-1}><ChevronRight/></button></nav>
    <div className="system-hud"><span className="live-dot"/><span>{menuSignal}</span><span className="hud-divider"/> <span>TOUCH / SWIPE ENABLED</span></div>
    <button className="terminal-trigger" onClick={()=>setTerminalOpen(!terminalOpen)} aria-label="Open interaction console"><Terminal size={18}/></button>
    <AnimatePresence>{terminalOpen&&<motion.div className="terminal-panel" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}}><button onClick={()=>setTerminalOpen(false)}><X size={14}/></button><b>PRINCE@SECURITY-REALM:~$ help</b><p>SWIPE LEFT / RIGHT — NAVIGATE SCENES</p><p>TAP PHOENIX / DRAGON — OPEN PROJECT DOSSIER</p><p>TAP PROJECT CARD — INSPECT WORK</p><p>ARROW UP / DOWN — MOVE BETWEEN SECTIONS</p><p>ESC — CLOSE ACTIVE PANEL</p></motion.div>}</AnimatePresence>
    <AnimatePresence>{dossier&&<DossierModal dossier={dossier} close={()=>setDossier(null)}/>}</AnimatePresence>
    <AnimatePresence>{project&&<ProjectModal project={project} close={()=>setProject(null)}/>}</AnimatePresence>
    <AnimatePresence>{mobileHint&&<motion.div className="gesture-hint" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}}><Sparkles size={13}/> TRY SWIPING LEFT / RIGHT TO NAVIGATE</motion.div>}</AnimatePresence>
  </div>
}

export default App
