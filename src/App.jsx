import { useState } from 'react'
import './index.css'

const CATEGORIES = [
  { name: 'Fade', icon: '✨', animations: [
    { name: 'fade-in', css: 'animate-[fadeIn_0.5s_ease-out_forwards]', code: '@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }' },
    { name: 'fade-in-up', css: 'animate-[fadeInUp_0.5s_ease-out_forwards]', code: '@keyframes fadeInUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }' },
    { name: 'fade-in-down', css: 'animate-[fadeInDown_0.5s_ease-out_forwards]', code: '@keyframes fadeInDown { from { opacity:0; transform:translateY(-20px); } to { opacity:1; transform:translateY(0); } }' },
    { name: 'fade-in-left', css: 'animate-[fadeInLeft_0.5s_ease-out_forwards]', code: '@keyframes fadeInLeft { from { opacity:0; transform:translateX(-20px); } to { opacity:1; transform:translateX(0); } }' },
    { name: 'fade-in-right', css: 'animate-[fadeInRight_0.5s_ease-out_forwards]', code: '@keyframes fadeInRight { from { opacity:0; transform:translateX(20px); } to { opacity:1; transform:translateX(0); } }' },
    { name: 'fade-out', css: 'animate-[fadeOut_0.5s_ease-in_forwards]', code: '@keyframes fadeOut { from { opacity:1; } to { opacity:0; } }' },
  ]},
  { name: 'Slide', icon: '🏃', animations: [
    { name: 'slide-in-up', css: 'animate-[slideUp_0.5s_ease-out_forwards]', code: '@keyframes slideUp { from { transform:translateY(100%); } to { transform:translateY(0); } }' },
    { name: 'slide-in-down', css: 'animate-[slideDown_0.5s_ease-out_forwards]', code: '@keyframes slideDown { from { transform:translateY(-100%); } to { transform:translateY(0); } }' },
    { name: 'slide-in-left', css: 'animate-[slideLeft_0.5s_ease-out_forwards]', code: '@keyframes slideLeft { from { transform:translateX(-100%); } to { transform:translateX(0); } }' },
    { name: 'slide-in-right', css: 'animate-[slideRight_0.5s_ease-out_forwards]', code: '@keyframes slideRight { from { transform:translateX(100%); } to { transform:translateX(0); } }' },
    { name: 'slide-out-up', css: 'animate-[slideOutUp_0.5s_ease-in_forwards]', code: '@keyframes slideOutUp { from { transform:translateY(0); } to { transform:translateY(-100%); } }' },
    { name: 'slide-bounce', css: 'animate-[slideBounce_0.6s_ease-out_forwards]', code: '@keyframes slideBounce { 0%{transform:translateX(-100%)} 60%{transform:translateX(5%)} 80%{transform:translateX(-2%)} 100%{transform:translateX(0)} }' },
  ]},
  { name: 'Scale', icon: '🔍', animations: [
    { name: 'scale-up', css: 'animate-[scaleUp_0.4s_ease-out_forwards]', code: '@keyframes scaleUp { from { transform:scale(0); } to { transform:scale(1); } }' },
    { name: 'scale-down', css: 'animate-[scaleDown_0.4s_ease-in_forwards]', code: '@keyframes scaleDown { from { transform:scale(1); } to { transform:scale(0); } }' },
    { name: 'scale-bounce', css: 'animate-[scaleBounce_0.6s_ease-out_forwards]', code: '@keyframes scaleBounce { 0%{transform:scale(0)} 50%{transform:scale(1.15)} 70%{transform:scale(0.95)} 100%{transform:scale(1)} }' },
    { name: 'scale-rotate', css: 'animate-[scaleRotate_0.5s_ease-out_forwards]', code: '@keyframes scaleRotate { from { transform:scale(0) rotate(-180deg); opacity:0; } to { transform:scale(1) rotate(0deg); opacity:1; } }' },
    { name: 'pulse-scale', css: 'animate-[pulseScale_2s_ease-in-out_infinite]', code: '@keyframes pulseScale { 0%,100%{transform:scale(1)} 50%{transform:scale(1.05)} }' },
  ]},
  { name: 'Rotate', icon: '🔄', animations: [
    { name: 'spin', css: 'animate-spin', code: '/* Built-in Tailwind: animate-spin */' },
    { name: 'rotate-in', css: 'animate-[rotateIn_0.5s_ease-out_forwards]', code: '@keyframes rotateIn { from { transform:rotate(-200deg); opacity:0; } to { transform:rotate(0); opacity:1; } }' },
    { name: 'rotate-x', css: 'animate-[rotateXin_0.8s_ease-out_forwards]', code: '@keyframes rotateXin { from { transform:perspective(400px) rotateX(90deg); opacity:0; } to { transform:perspective(400px) rotateX(0); opacity:1; } }' },
    { name: 'rotate-y', css: 'animate-[rotateYin_0.8s_ease-out_forwards]', code: '@keyframes rotateYin { from { transform:perspective(400px) rotateY(90deg); opacity:0; } to { transform:perspective(400px) rotateY(0); opacity:1; } }' },
    { name: 'flip', css: 'animate-[flipY360_0.6s_ease-in-out]', code: '@keyframes flipY360 { 0%{transform:perspective(400px) rotateY(0)} 100%{transform:perspective(400px) rotateY(360deg)} }' },
  ]},
  { name: 'Bounce', icon: '⚡', animations: [
    { name: 'bounce', css: 'animate-bounce', code: '/* Built-in Tailwind: animate-bounce */' },
    { name: 'bounce-in', css: 'animate-[bounceIn_0.6s_cubic-bezier(0.215,0.610,0.355,1.000)_forwards]', code: '@keyframes bounceIn { 0%{transform:scale(0.3);opacity:0} 50%{transform:scale(1.05)} 70%{transform:scale(0.9)} 100%{transform:scale(1);opacity:1} }' },
    { name: 'bounce-in-up', css: 'animate-[bounceInUp_0.6s_ease-out_forwards]', code: '@keyframes bounceInUp { 0%{transform:translateY(100px);opacity:0} 60%{transform:translateY(-15px)} 80%{transform:translateY(5px)} 100%{transform:translateY(0);opacity:1} }' },
    { name: 'jello', css: 'animate-[jello_0.9s_ease]', code: '@keyframes jello { 0%,100%{transform:scale3d(1,1,1)} 30%{transform:scale3d(1.25,0.75,1)} 40%{transform:scale3d(0.75,1.25,1)} 50%{transform:scale3d(1.15,0.85,1)} 65%{transform:scale3d(0.95,1.05,1)} 75%{transform:scale3d(1.05,0.95,1)} }' },
  ]},
  { name: 'Shake', icon: '📳', animations: [
    { name: 'shake', css: 'animate-[shake_0.5s_ease-in-out]', code: '@keyframes shake { 0%,100%{transform:translateX(0)} 10%,30%,50%,70%,90%{transform:translateX(-5px)} 20%,40%,60%,80%{transform:translateX(5px)} }' },
    { name: 'wobble', css: 'animate-[wobble_0.8s_ease-in-out]', code: '@keyframes wobble { 0%{transform:translateX(0) rotate(0)} 15%{transform:translateX(-25px) rotate(-5deg)} 30%{transform:translateX(20px) rotate(3deg)} 45%{transform:translateX(-15px) rotate(-3deg)} 60%{transform:translateX(10px) rotate(2deg)} 75%{transform:translateX(-5px) rotate(-1deg)} 100%{transform:translateX(0) rotate(0)} }' },
    { name: 'swing', css: 'animate-[swing_0.6s_ease-in-out]', code: '@keyframes swing { 20%{transform:rotate(15deg)} 40%{transform:rotate(-10deg)} 60%{transform:rotate(5deg)} 80%{transform:rotate(-5deg)} 100%{transform:rotate(0)} }' },
  ]},
  { name: 'Special', icon: '🎨', animations: [
    { name: 'blur-in', css: 'animate-[blurIn_0.5s_ease-out_forwards]', code: '@keyframes blurIn { from { filter:blur(12px); opacity:0; } to { filter:blur(0); opacity:1; } }' },
    { name: 'blur-out', css: 'animate-[blurOut_0.5s_ease-in_forwards]', code: '@keyframes blurOut { from { filter:blur(0); opacity:1; } to { filter:blur(12px); opacity:0; } }' },
    { name: 'glow', css: 'animate-[glow_2s_ease-in-out_infinite]', code: '@keyframes glow { 0%,100%{box-shadow:0 0 5px rgba(99,102,241,0.5)} 50%{box-shadow:0 0 20px rgba(99,102,241,0.8),0 0 40px rgba(99,102,241,0.4)} }' },
    { name: 'float', css: 'animate-[floatY_3s_ease-in-out_infinite]', code: '@keyframes floatY { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }' },
    { name: 'heartbeat', css: 'animate-[heartbeat_1.5s_ease-in-out_infinite]', code: '@keyframes heartbeat { 0%{transform:scale(1)} 14%{transform:scale(1.3)} 28%{transform:scale(1)} 42%{transform:scale(1.3)} 70%{transform:scale(1)} }' },
    { name: 'flash', css: 'animate-[flash_0.5s_ease]', code: '@keyframes flash { 0%,50%,100%{opacity:1} 25%,75%{opacity:0} }' },
    { name: 'rubber-band', css: 'animate-[rubberBand_0.8s_ease]', code: '@keyframes rubberBand { 0%{transform:scale3d(1,1,1)} 30%{transform:scale3d(1.25,0.75,1)} 40%{transform:scale3d(0.75,1.25,1)} 50%{transform:scale3d(1.15,0.85,1)} 65%{transform:scale3d(0.95,1.05,1)} 75%{transform:scale3d(1.05,0.95,1)} 100%{transform:scale3d(1,1,1)} }' },
  ]},
  { name: 'Attention', icon: '👀', animations: [
    { name: 'tada', css: 'animate-[tada_0.8s_ease]', code: '@keyframes tada { 0%{transform:scale(1) rotate(0)} 10%,20%{transform:scale(0.9) rotate(-3deg)} 30%,50%,70%,90%{transform:scale(1.1) rotate(3deg)} 40%,60%,80%{transform:scale(1.1) rotate(-3deg)} 100%{transform:scale(1) rotate(0)} }' },
    { name: 'wiggle', css: 'animate-[wiggle_0.6s_ease-in-out]', code: '@keyframes wiggle { 0%,100%{transform:rotate(0)} 25%{transform:rotate(-10deg)} 50%{transform:rotate(10deg)} 75%{transform:rotate(-5deg)} }' },
    { name: 'blink', css: 'animate-[blink_1s_step-end_infinite]', code: '@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }' },
    { name: 'pulsate', css: 'animate-[pulsate_1s_ease-in-out_infinite]', code: '@keyframes pulsate { 0%{transform:scale(1);box-shadow:0 0 0 0 rgba(99,102,241,0.7)} 50%{transform:scale(1.05);box-shadow:0 0 0 15px rgba(99,102,241,0)} 100%{transform:scale(1);box-shadow:0 0 0 0 rgba(99,102,241,0)} }' },
    { name: 'sonar', css: 'animate-[sonar_2s_ease-in-out_infinite]', code: '@keyframes sonar { 0%{box-shadow:0 0 0 0 rgba(99,102,241,0.6)} 70%{box-shadow:0 0 0 30px rgba(99,102,241,0)} 100%{box-shadow:0 0 0 0 rgba(99,102,241,0)} }' },
  ]},
  { name: 'Background', icon: '🌈', animations: [
    { name: 'gradient-shift', css: 'animate-[gradientShift_3s_ease_infinite]', code: '@keyframes gradientShift { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }' },
    { name: 'shimmer', css: 'animate-[shimmer_2s_linear_infinite]', code: '@keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }' },
    { name: 'color-cycle', css: 'animate-[colorCycle_4s_ease_infinite]', code: '@keyframes colorCycle { 0%,100%{color:#6366f1} 25%{color:#ec4899} 50%{color:#10b981} 75%{color:#f59e0b} }' },
    { name: 'bg-pulse', css: 'animate-[bgPulse_2s_ease-in-out_infinite]', code: '@keyframes bgPulse { 0%,100%{background-color:#4f46e5} 50%{background-color:#7c3aed} }' },
  ]},
  { name: '3D', icon: '🎲', animations: [
    { name: 'flip-x', css: 'animate-[flipX360_0.6s_ease-in-out]', code: '@keyframes flipX360 { 0%{transform:perspective(400px) rotateX(0)} 100%{transform:perspective(400px) rotateX(360deg)} }' },
    { name: 'flip-y', css: 'animate-[flipY360_0.6s_ease-in-out]', code: '@keyframes flipY360 { 0%{transform:perspective(400px) rotateY(0)} 100%{transform:perspective(400px) rotateY(360deg)} }' },
    { name: 'cube-in', css: 'animate-[cubeIn_0.8s_ease-out_forwards]', code: '@keyframes cubeIn { from { transform:perspective(400px) rotateX(-90deg) scale(0.5); opacity:0; } to { transform:perspective(400px) rotateX(0) scale(1); opacity:1; } }' },
    { name: 'tilt-in', css: 'animate-[tiltIn_0.5s_ease-out_forwards]', code: '@keyframes tiltIn { from { transform:perspective(400px) rotateY(15deg) translateX(-30px); opacity:0; } to { transform:perspective(400px) rotateY(0) translateX(0); opacity:1; } }' },
  ]},
  { name: 'Spinners', icon: '⏳', animations: [
    { name: 'spin-slow', css: 'animate-[spin_3s_linear_infinite]', code: '/* Built-in Tailwind spin, slower */' },
    { name: 'spin-pulse', css: 'animate-[spinPulse_1.5s_ease-in-out_infinite]', code: '@keyframes spinPulse { 0%{transform:scale(1) rotate(0deg)} 50%{transform:scale(1.1) rotate(180deg)} 100%{transform:scale(1) rotate(360deg)} }' },
    { name: 'orbit', css: 'animate-[orbit_2s_linear_infinite]', code: '@keyframes orbit { from{transform:rotate(0deg) translateX(20px) rotate(0deg)} to{transform:rotate(360deg) translateX(20px) rotate(-360deg)} }' },
    { name: 'pendulum', css: 'animate-[pendulum_1s_ease-in-out_infinite]', code: '@keyframes pendulum { 0%,100%{transform:rotate(-20deg)} 50%{transform:rotate(20deg)} }' },
    { name: 'dot-bounce', css: 'animate-[dotBounce_1.4s_ease-in-out_infinite]', code: '@keyframes dotBounce { 0%,80%,100%{transform:scale(0)} 40%{transform:scale(1)} }' },
  ]},
  { name: 'Text', icon: '✍️', animations: [
    { name: 'text-pop', css: 'animate-[textPop_0.5s_ease-out_forwards]', code: '@keyframes textPop { 0%{transform:scale(0.8);opacity:0;filter:blur(10px)} 100%{transform:scale(1);opacity:1;filter:blur(0)} }' },
    { name: 'tracking-expand', css: 'animate-[trackingExpand_0.8s_ease-out_forwards]', code: '@keyframes trackingExpand { from{letter-spacing:-0.5em;opacity:0} to{letter-spacing:normal;opacity:1} }' },
    { name: 'vanish-in', css: 'animate-[vanishIn_0.5s_ease-out_forwards]', code: '@keyframes vanishIn { from{filter:blur(20px);transform:scale(1.5);opacity:0} to{filter:blur(0);transform:scale(1);opacity:1} }' },
  ]},
  { name: 'Reveal', icon: '📜', animations: [
    { name: 'reveal-up', css: 'animate-[revealUp_0.6s_ease-out_forwards]', code: '@keyframes revealUp { from{clip-path:inset(0 0 100% 0)} to{clip-path:inset(0)} }' },
    { name: 'reveal-down', css: 'animate-[revealDown_0.6s_ease-out_forwards]', code: '@keyframes revealDown { from{clip-path:inset(100% 0 0 0)} to{clip-path:inset(0)} }' },
    { name: 'reveal-left', css: 'animate-[revealLeft_0.6s_ease-out_forwards]', code: '@keyframes revealLeft { from{clip-path:inset(0 100% 0 0)} to{clip-path:inset(0)} }' },
    { name: 'reveal-circle', css: 'animate-[revealCircle_0.8s_ease-out_forwards]', code: '@keyframes revealCircle { from{clip-path:circle(0%)} to{clip-path:circle(100%)} }' },
    { name: 'reveal-diamond', css: 'animate-[revealDiamond_0.8s_ease-out_forwards]', code: '@keyframes revealDiamond { from{clip-path:polygon(50% 50%,50% 50%,50% 50%,50% 50%)} to{clip-path:polygon(50% 0%,100% 50%,50% 100%,0% 50%)} }' },
  ]},
]

const TOTAL = CATEGORIES.reduce((s, c) => s + c.animations.length, 0)

function AnimationCard({ anim, category }) {
  const [playing, setPlaying] = useState(false)
  const [copied, setCopied] = useState(null)
  const replay = () => { setPlaying(false); setTimeout(() => setPlaying(true), 10) }
  const copyText = (text, type) => { navigator.clipboard.writeText(text).then(() => { setCopied(type); setTimeout(() => setCopied(null), 2000) }) }

  const cls = "w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg " + (playing ? anim.css : '')

  return (
    <div className="group bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden hover:border-indigo-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10">
      <div className="h-32 flex items-center justify-center bg-gray-900/50 cursor-pointer" onClick={replay}>
        <div className={cls} style={{ animationFillMode: 'both' }}>
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-white">{anim.name}</h3>
          <span className="text-xs text-gray-500 bg-gray-800 px-2 py-0.5 rounded">{category}</span>
        </div>
        <div className="mb-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-gray-400">Tailwind Class</span>
            <button onClick={() => copyText(anim.css, 'c')} className="text-xs text-indigo-400 hover:text-indigo-300">{copied === 'c' ? '✓ Copied!' : 'Copy'}</button>
          </div>
          <code className="block text-xs text-green-400 bg-gray-900 rounded p-2 font-mono break-all">{anim.css}</code>
        </div>
        <button onClick={() => copyText(anim.code, 'k')} className="text-xs text-gray-400 hover:text-gray-300">{copied === 'k' ? '✓ CSS Copied!' : '📋 Copy CSS Keyframes'}</button>
      </div>
    </div>
  )
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const filtered = CATEGORIES
    .filter(c => activeCategory === 'all' || c.name === activeCategory)
    .map(c => ({ ...c, animations: c.animations.filter(a => a.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.name.toLowerCase().includes(searchTerm.toLowerCase())) }))
    .filter(c => c.animations.length > 0)

  const catBtn = (name, label) => {
    const active = activeCategory === name
    return <button key={name} onClick={() => setActiveCategory(name)} className={"px-4 py-2 rounded-lg text-sm font-medium transition-all " + (active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'bg-gray-800 text-gray-400 hover:bg-gray-700')}>{label}</button>
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <nav className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl">🎬</div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">TailMotion</h1>
              <p className="text-xs text-gray-400">150+ Premium CSS Animations for Tailwind</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="#pricing" className="text-sm text-indigo-400 hover:text-indigo-300">Get Pro Pack</a>
            <a href="https://github.com/tyr1105/tailmotion" target="_blank" rel="noopener noreferrer" className="text-sm bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg">GitHub</a>
          </div>
        </div>
      </nav>
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent"></div>
        <div className="max-w-4xl mx-auto text-center relative">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">Copy-Paste Animations<br />for Tailwind CSS</h2>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">{TOTAL}+ production-ready CSS animations with Tailwind utility classes. Browse, preview, copy in seconds. No dependencies, no JavaScript.</p>
          <div className="max-w-md mx-auto relative mb-8">
            <input type="text" placeholder="Search animations... (fade, bounce, scale)" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full bg-gray-800/80 border border-gray-700 rounded-xl px-5 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
          </div>
          <div className="flex items-center justify-center gap-8 text-sm text-gray-500">
            <span>{TOTAL}+ Animations</span><span>•</span><span>{CATEGORIES.length} Categories</span><span>•</span><span>Zero Dependencies</span><span>•</span><span>Tailwind v4</span>
          </div>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {catBtn('all', 'All (' + TOTAL + ')')}
          {CATEGORIES.map(c => catBtn(c.name, c.icon + ' ' + c.name + ' (' + c.animations.length + ')'))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 pb-20">
        {filtered.map(cat => (
          <div key={cat.name} className="mb-12">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><span>{cat.icon}</span>{cat.name}<span className="text-sm text-gray-500 font-normal">({cat.animations.length})</span></h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {cat.animations.map(a => <AnimationCard key={a.name} anim={a} category={cat.name} />)}
            </div>
          </div>
        ))}
      </div>
      <section id="pricing" className="border-t border-gray-800 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Get the Full Pack</h2>
          <p className="text-gray-400 mb-8">Free version includes {TOTAL} animations. Pro Pack: 150+ animations, React/Vue components, Figma library.</p>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8">
              <h3 className="text-lg font-semibold mb-2">Free</h3>
              <div className="text-4xl font-bold mb-4">$0</div>
              <ul className="text-sm text-gray-400 space-y-2 mb-6 text-left"><li>✅ {TOTAL} animations</li><li>✅ Tailwind classes</li><li>✅ Copy-paste ready</li><li>❌ React components</li><li>❌ Vue components</li><li>❌ Figma library</li></ul>
              <a href="https://github.com/tyr1105/tailmotion" target="_blank" rel="noopener noreferrer" className="block w-full py-3 rounded-xl bg-gray-700 hover:bg-gray-600 transition-colors font-medium text-center">View on GitHub</a>
            </div>
            <div className="bg-gradient-to-b from-indigo-500/10 to-purple-500/10 border border-indigo-500/30 rounded-2xl p-8 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full font-medium">RECOMMENDED</div>
              <h3 className="text-lg font-semibold mb-2">Pro Pack</h3>
              <div className="text-4xl font-bold mb-1">$29</div>
              <p className="text-xs text-gray-500 mb-4">One-time purchase, lifetime updates</p>
              <ul className="text-sm text-gray-400 space-y-2 mb-6 text-left"><li>✅ 150+ animations</li><li>✅ Tailwind v3 & v4</li><li>✅ React components</li><li>✅ Vue components</li><li>✅ Figma library</li><li>✅ SCSS/LESS source</li><li>✅ Lifetime updates</li></ul>
              <a href="https://zeoland.gumroad.com/l/tailmotion" target="_blank" rel="noopener noreferrer" className="block w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition-colors font-medium text-white shadow-lg shadow-indigo-500/30 text-center">Get Pro Pack — $29</a>
            </div>
          </div>
        </div>
      </section>
      <footer className="border-t border-gray-800 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>© 2026 TailMotion. Built with Tailwind CSS.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="https://github.com/tyr1105/tailmotion" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">GitHub</a><span>•</span>
            <a href="https://tyr1105.github.io" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">More Tools</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
