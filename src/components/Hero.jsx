import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const stages = ['Plan', 'Code', 'Scan', 'Build', 'Test', 'Deploy', 'Monitor']

export default function Hero() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.12 })
      gsap.from('.hero-fade', { opacity: 0, y: 20, duration: 1, delay: 0.6, stagger: 0.1 })

      // A pipeline run that loops: each stage lights up in turn, then the run resets
      const run = gsap.timeline({ repeat: -1, repeatDelay: 1.4, delay: 1.2 })
      stages.forEach((_, i) => {
        run.to(`.stage-${i}`, { backgroundColor: '#ecebe6', borderColor: '#ecebe6', duration: 0.3 }, i * 0.4)
      })
      run.set('.stage', { clearProps: 'backgroundColor,borderColor' })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="top" className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-32 pb-20">
      <p className="hero-fade font-mono text-xs uppercase tracking-[0.3em] text-mute">
        DevOps SRE · DevSecOps · Mumbai
      </p>

      <h1 className="font-display text-[19vw] md:text-[12vw] leading-[0.85] tracking-tight mt-8">
        <span className="block overflow-hidden pb-2">
          <span className="hero-line block">Brijesh</span>
        </span>
        <span className="block overflow-hidden pb-2">
          <span className="hero-line block italic">Kori</span>
        </span>
      </h1>

      <p className="hero-fade mt-10 max-w-xl text-xl md:text-2xl text-bone/80 leading-relaxed">
        I build the pipelines that ship software safely, so teams can move fast without breaking trust.
      </p>

      <div className="hero-fade mt-16">
        <p className="font-mono text-xs text-mute mb-5">$ pipeline run --env production</p>
        <div className="flex items-center overflow-x-auto pb-2">
          {stages.map((s, i) => (
            <div key={s} className="flex items-center shrink-0">
              <div className="flex flex-col items-center gap-3">
                <span className={`stage stage-${i} size-4 rounded-full border border-mute`} />
                <span className="font-mono text-[11px] uppercase tracking-wider text-mute">{s}</span>
              </div>
              {i < stages.length - 1 && <span className="w-10 md:w-20 h-px bg-line mx-2 mb-6" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
