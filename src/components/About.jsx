const stack = [
  'AWS', 'Kubernetes', 'Terraform', 'Jenkins', 'ArgoCD', 'Docker', 'Grafana', 'Prometheus',
  'Cloudflare', 'Linux', 'GitHub Actions', 'MERN',
]

export default function About() {
  return (
    <section id="about" className="border-t border-line py-32">
      <div className="px-6 md:px-12 lg:px-24 max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-mute">About</p>
          <h2 className="font-display text-5xl md:text-7xl leading-[0.95] mt-6">
            A self-taught builder who <span className="italic">likes things that work.</span>
          </h2>
        </div>
        <div className="space-y-6 text-lg md:text-xl text-bone/70 leading-relaxed self-end">
          <p>
            I'm a DevOps engineer based in Mumbai. I started with self-study resources and built apps and
            websites before I ever worked on production infrastructure.
          </p>
          <p>
            I love to collaborate, create fun websites, and try new things. I also love to travel. When I'm not
            working, I'm usually out exploring.
          </p>
        </div>
      </div>

      <div className="mt-24 overflow-hidden border-y border-line py-6">
        <div className="marquee flex w-max gap-12 font-display text-4xl md:text-5xl text-mute whitespace-nowrap">
          {[...stack, ...stack].map((s, i) => (
            <span key={i} className="flex items-center gap-12">
              {s}
              <span className="text-mute">✳</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
