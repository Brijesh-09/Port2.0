import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const chapters = [
  {
    no: '01',
    when: '2022',
    role: 'Jr. DevOps Engineer',
    org: 'Travstack',
    body: 'First real pipelines: Jenkins CI/CD, Terraform provisioning, and Prometheus and Grafana alerts for production services.',
  },
  {
    no: '02',
    when: '2024',
    role: 'Cloud Infra Associate',
    org: 'Dronapay',
    body: 'GitOps with Jenkins and ArgoCD, infrastructure as code across multi-cloud, and log-driven troubleshooting.',
  },
  {
    no: '03',
    when: 'Earlier role',
    role: 'Associate DevOps',
    org: 'Everymedia',
    body: 'Deployed and maintained MERN and WordPress sites with auto-scaling setups, Cloudflare security, and zero-downtime delivery.',
  },
  {
    no: '04',
    when: 'Jul 2026 — now',
    role: 'DevOps SRE',
    org: 'Amrut Software',
    body: 'Building DevSecOps pipelines, so security checks run inside every build and deploy instead of after them.',
    now: true,
  },
]

export default function Story() {
  const wrap = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()

    // Desktop: pin the section and cross-fade chapters as you scroll.
    // Mobile: chapters stack normally, so nothing is pinned.
    mm.add('(min-width: 768px)', () => {
      const items = gsap.utils.toArray('.chapter')
      gsap.set(items.slice(1), { autoAlpha: 0, y: 60 })
      gsap.set('.chapter-progress', { scaleX: 0 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap.current,
          start: 'top top',
          end: `+=${items.length * 100}%`,
          scrub: true,
          pin: true,
        },
      })

      items.slice(1).forEach((next, i) => {
        tl.to(items[i], { autoAlpha: 0, y: -60, duration: 1 }, i)
        tl.fromTo(next, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1 }, i)
      })
      tl.to('.chapter-progress', { scaleX: 1, duration: items.length - 1, ease: 'none' }, 0)
    })

    return () => mm.revert()
  }, [])

  return (
    <section id="story" className="relative">
      <div
        ref={wrap}
        className="md:h-screen md:flex md:items-center px-6 md:px-12 lg:px-24 py-28 md:py-0"
      >
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 w-full max-w-7xl mx-auto">
          <div className="flex flex-col justify-center">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-mute">The story</p>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] mt-6">
              Four chapters, <span className="italic">one direction.</span>
            </h2>
            <p className="mt-8 max-w-md text-bone/70 text-lg leading-relaxed">
              From writing my first pipelines to securing them end to end. Scroll to follow the path.
            </p>
            <div className="mt-10 h-px w-full bg-line relative overflow-hidden">
              <div className="chapter-progress absolute inset-0 bg-signal origin-left" />
            </div>
          </div>

          <div className="relative md:min-h-[460px]">
            {chapters.map((c) => (
              <article
                key={c.no}
                className="chapter mb-6 md:mb-0 md:absolute md:inset-0 border border-line rounded-2xl p-8 md:p-12 bg-ink flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest">
                    <span className="text-mute">Chapter {c.no}</span>
                    <span className={c.now ? 'text-signal' : 'text-mute'}>{c.when}</span>
                  </div>
                  <h3 className="font-display text-4xl md:text-5xl mt-10 leading-tight">{c.role}</h3>
                  <p className="font-mono text-sm text-bone/80 mt-3 uppercase tracking-wider">{c.org}</p>
                </div>
                <p className="text-bone/70 text-lg leading-relaxed mt-10">{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
