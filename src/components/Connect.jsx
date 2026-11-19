import Globe from './Globe'

const links = [
  ['GitHub', 'https://github.com/Brijesh-09'],
  ['LinkedIn', 'https://www.linkedin.com/in/brijesh-kori-049a2b203/'],
  ['Blog', 'https://brijeshkori.hashnode.dev/'],
]

export default function Connect() {
  return (
    <footer id="connect" className="border-t border-line px-6 md:px-12 lg:px-24 pt-32 pb-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-mute">Connect</p>
          <h2 className="font-display text-6xl md:text-8xl leading-[0.9] mt-6">
            Let's build something <span className="italic">safe</span> together.
          </h2>
          <a
            href="mailto:brijeshkori22@gmail.com"
            className="inline-block mt-10 font-mono text-lg border-b border-signal pb-1 hover:text-signal transition-colors"
          >
            brijeshkori22@gmail.com
          </a>
          <div className="mt-12 flex flex-wrap gap-8 font-mono text-sm uppercase tracking-widest text-mute">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-signal transition-colors"
              >
                {label} ↗
              </a>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <Globe />
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 flex flex-col md:flex-row justify-between gap-4 font-mono text-xs text-mute">
        <span>© {new Date().getFullYear()} Brijesh Kori. All rights reserved.</span>
        <span>Built with React, GSAP and too much coffee.</span>
      </div>
    </footer>
  )
}
