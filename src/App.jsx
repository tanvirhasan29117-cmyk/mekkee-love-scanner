import { useMemo, useState } from 'react'
import { Heart, Sparkles, ArrowLeft, QrCode } from 'lucide-react'
import { Bear, HugBears } from './Bear.jsx'
import ShareModal from './ShareModal.jsx'

const rand = (a, b) => a + Math.random() * (b - a)

function FloatingHearts() {
  const hearts = useMemo(() => Array.from({ length: 20 }, (_, i) => ({
    id: i, left: rand(0, 100), size: rand(12, 34), dur: rand(9, 18), delay: rand(-18, 0), op: rand(0.25, 0.6),
  })), [])
  return (
    <div className="hearts-bg" aria-hidden="true">
      {hearts.map((h) => (
        <Heart key={h.id} fill="currentColor" strokeWidth={0} size={h.size}
          style={{ left: `${h.left}%`, animationDuration: `${h.dur}s`, animationDelay: `${h.delay}s`, opacity: h.op }} />
      ))}
    </div>
  )
}

function Confetti() {
  const bits = useMemo(() => Array.from({ length: 46 }, (_, i) => {
    const a = rand(0, Math.PI * 2), d = rand(120, 360)
    return { id: i, dx: Math.cos(a) * d, dy: Math.sin(a) * d - 120, s: rand(14, 30), r: rand(-60, 60),
      c: ['#ff4f87', '#ff9db8', '#ffc2d6', '#e0409b', '#ffffff'][i % 5], delay: rand(0, 0.25) }
  }), [])
  return (
    <div className="confetti" aria-hidden="true">
      {bits.map((b) => (
        <Heart key={b.id} fill={b.c} strokeWidth={0} size={b.s}
          style={{ '--dx': `${b.dx}px`, '--dy': `${b.dy}px`, '--r': `${b.r}deg`, animationDelay: `${b.delay}s` }} />
      ))}
    </div>
  )
}

export default function App() {
  const [screen, setScreen] = useState('welcome') // welcome | ask | yes | no
  const [share, setShare] = useState(false)

  return (
    <main className="stage">
      <FloatingHearts />
      <div className="glow g1" /><div className="glow g2" />

      {screen === 'welcome' && (
        <section className="glass card enter" key="w">
          <div className="badge"><Sparkles size={16} /> a little surprise</div>
          <h1 className="serif">Hey Mekkee! 💗</h1>
          <p className="lead">Someone has a little surprise for you...</p>
          <button className="open-btn" onClick={() => setScreen('ask')}>
            <span className="open-heart"><Heart fill="#fff" strokeWidth={0} size={26} /></span>
            OPEN YOUR SURPRISE 💌
          </button>
        </section>
      )}

      {screen === 'ask' && (
        <section className="glass card enter" key="a">
          <h1 className="serif">Mekkee, Do you love me? 💗</h1>
          <Bear mood="heart" />
          <p className="lead">There's something I've been wanting to ask you... 🥺</p>
          <div className="row">
            <button className="btn yes" onClick={() => setScreen('yes')}>YES ❤️</button>
            <button className="btn no" onClick={() => setScreen('no')}>NO 🥺</button>
          </div>
        </section>
      )}

      {screen === 'yes' && (
        <>
          <Confetti />
          <section className="glass card enter pop" key="y">
            <HugBears />
            <h1 className="serif big">YAYYY! ❤️</h1>
            <p className="lead">That just made someone's day, Mekkee! 🥰</p>
            <p className="note">You're truly special. Never forget that! 💗</p>
            <button className="btn ghost" onClick={() => setScreen('ask')}><ArrowLeft size={18} /> Back</button>
          </section>
        </>
      )}

      {screen === 'no' && (
        <section className="glass card enter" key="n">
          <Bear mood="shy" />
          <h1 className="serif">That's okay, Mekkee! 🥺</h1>
          <p className="lead">Thanks for being honest. You deserve to choose what makes you happy. 💗</p>
          <button className="btn ghost" onClick={() => setScreen('ask')}><ArrowLeft size={18} /> Back to the question</button>
        </section>
      )}

      <button className="share-fab" onClick={() => setShare(true)} aria-label="Share with QR code">
        <QrCode size={20} />
      </button>
      {share && <ShareModal onClose={() => setShare(false)} />}
    </main>
  )
}
