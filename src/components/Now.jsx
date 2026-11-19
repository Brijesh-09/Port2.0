import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Each stage lights up as it scrolls into the middle of the screen
const stages = [
  { name: 'Plan', detail: 'Review security requirements before code is written.' },
  { name: 'Code', detail: 'Pre-commit checks and secret detection catch problems early.' },
  { name: 'Scan', detail: 'Static analysis and dependency checks run on every pull request.' },
  { name: 'Build', detail: 'Reproducible builds with container image scanning.' },
  { name: 'Test', detail: 'Security tests run against the built application.' },
  { name: 'Deploy', detail: 'Policy gates decide what is allowed to reach production.' },
  { name: 'Monitor', detail: 'Runtime alerts loop back to the team that owns the service.' },
]

export default function Now() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.now-row').forEach((row) => {
        const dot = row.querySelector('.now-dot')
        const name = row.querySelector('.now-name')
        ScrollTrigger.create({
          trigger: row,
          start: 'top 60%',
          end: 'bottom 40%',
          onToggle: (self) => {
            gsap.to(dot, { backgroundColor: self.isActive ? '#ecebe6' : 'rgba(0,0,0,0)', duration: 0.4 })
            gsap.to(name, { color: self.isActive ? '#ecebe6' : '#8a8780', duration: 0.4 })
          },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="now" className="px-6 md:px-12 lg:px-24 py-32 border-t border-line">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-16">
        <div className="lg:col-span-2 lg:sticky lg:top-32 lg:self-start">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-mute">Now</p>
          <h2 className="font-display text-5xl md:text-7xl leading-[0.95] mt-6">
            Security is a <span className="italic">stage</span>, not a gate.
          </h2>
          <p className="mt-8 text-bone/70 text-lg leading-relaxed max-w-md">
            Since July 2026 I've been at Amrut Software, building DevSecOps pipelines where security
            runs alongside delivery instead of at the end of it.
          </p>
          <p className="mt-6 font-mono text-xs text-mute">Role: DevOps SRE · Amrut Software</p>
        </div>

        <ol className="lg:col-span-3 divide-y divide-line border-y border-line">
          {stages.map((s, i) => (
            <li key={s.name} className="now-row py-10 grid grid-cols-[auto_1fr] gap-6 md:gap-10 items-start">
              <div className="flex flex-col items-center gap-3 pt-2">
                <span className="font-mono text-xs text-mute">0{i + 1}</span>
                <span className="now-dot size-3 rounded-full border border-mute" />
              </div>
              <div>
                <h3 className="now-name font-display text-4xl md:text-6xl text-mute transition-colors">
                  {s.name}
                </h3>
                <p className="mt-3 text-bone/60 text-base md:text-lg max-w-lg leading-relaxed">{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
