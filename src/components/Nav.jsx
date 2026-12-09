import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const links = [
  ['Story', '#story'],
  ['Now', '#now'],
  ['Work', '#work'],
  ['Learning', '/learning/'],
  ['Connect', '#connect'],
]

export default function Nav() {
  const bar = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      gsap.set(bar.current, { scaleX: max > 0 ? window.scrollY / max : 0 })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 bg-ink/70 backdrop-blur-md">
      <a href="#top" className="font-display italic text-2xl">bk.</a>
      <nav className="hidden md:flex gap-8 font-mono text-xs uppercase tracking-widest text-mute">
        {links.map(([label, href]) => (
          <a key={href} href={href} className="hover:text-signal transition-colors">
            {label}
          </a>
        ))}
      </nav>
      <div
        ref={bar}
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-signal"
        style={{ transform: 'scaleX(0)' }}
      />
    </header>
  )
}
