import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: 'ProManim',
    description: 'AI-powered code-to-video generation using Manim.',
    url: 'https://github.com/Brijesh-09/Manim',
    tags: ['Python', 'AI'],
  },
  {
    title: 'Jenkins-Ansible',
    description:
      'Jenkins listens to a Git repository through webhooks, builds on every change, and uses Ansible to update the web server.',
    url: 'https://github.com/Brijesh-09/Jenkins-Ansible',
    tags: ['Jenkins', 'Ansible', 'Git'],
  },
  {
    title: 'Monorepo on EC2',
    description:
      'A monorepo application deployed with Docker containers on EC2, with CI/CD through GitHub Actions.',
    url: 'https://brijeshkori.hashnode.dev/deploying-a-monorepo-application-via-docker-containers-on-an-ec2-server-with-cicd-using-github-actions',
    tags: ['Docker', 'EC2', 'GitHub Actions'],
  },
]

export default function Work() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.work-row', {
        opacity: 0,
        y: 50,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="work" className="px-6 md:px-12 lg:px-24 py-32 border-t border-line">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
          <h2 className="font-display text-6xl md:text-8xl leading-none">
            Selected <span className="italic">work</span>
          </h2>
          <p className="font-mono text-xs uppercase tracking-widest text-mute">03 projects</p>
        </div>

        <div className="flex flex-col">
          {projects.map((p, i) => (
            <a
              key={p.title}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="work-row group border-t border-line py-12 grid md:grid-cols-12 gap-6 items-baseline last:border-b hover:bg-line/20 transition-colors px-2 md:px-6"
            >
              <span className="md:col-span-1 font-mono text-sm text-mute">0{i + 1}</span>
              <h3 className="md:col-span-5 font-display text-5xl md:text-7xl leading-none group-hover:italic group-hover:text-signal transition-all duration-300">
                {p.title}
              </h3>
              <p className="md:col-span-4 text-bone/60 text-lg leading-relaxed">{p.description}</p>
              <div className="md:col-span-2 flex flex-wrap gap-2 md:justify-end">
                {p.tags.map((t) => (
                  <span key={t} className="font-mono text-[11px] uppercase tracking-wider border border-line rounded-full px-3 py-1 text-mute">
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>

        <a
          href="https://github.com/Brijesh-09?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="block text-right mt-16 font-display text-3xl md:text-4xl text-mute hover:text-signal transition-colors"
        >
          and more on GitHub →
        </a>
      </div>
    </section>
  )
}
