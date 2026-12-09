import { useEffect, useMemo, useState } from 'react'

const DATA_URL = `${import.meta.env.BASE_URL}data/learning.json`
const DAY_OPTIONS = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }

function dayLabel(iso) {
  return new Date(iso).toLocaleDateString('en-IN', DAY_OPTIONS)
}

function groupByDay(items) {
  const groups = []
  for (const item of items) {
    const label = dayLabel(item.published)
    const last = groups[groups.length - 1]
    if (last && last.label === label) last.items.push(item)
    else groups.push({ label, items: [item] })
  }
  return groups
}

export default function LearningPage() {
  const [state, setState] = useState({ status: 'loading', data: null })
  const [topic, setTopic] = useState('All')

  useEffect(() => {
    const controller = new AbortController()
    fetch(DATA_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => setState({ status: 'ready', data }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ status: 'error', data: null })
      })
    return () => controller.abort()
  }, [])

  const { status, data } = state
  const topics = data?.topics ?? []

  const groups = useMemo(() => {
    const items = (data?.items ?? []).filter((item) => topic === 'All' || item.topics.includes(topic))
    return groupByDay(items)
  }, [data, topic])

  const total = data?.items?.length ?? 0
  const updated = data?.generatedAt ? dayLabel(data.generatedAt) : null

  return (
    <div className="grain min-h-screen">
      <header className="flex items-center justify-between px-6 md:px-12 lg:px-24 py-5 border-b border-line">
        <a href="/" className="font-display italic text-2xl">bk.</a>
        <a href="/#connect" className="font-mono text-xs uppercase tracking-widest text-mute hover:text-signal transition-colors">
          Connect
        </a>
      </header>

      <main className="px-6 md:px-12 lg:px-24 pt-20 pb-32">
        <div className="max-w-5xl mx-auto">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-mute">Learning feed</p>
          <h1 className="font-display text-6xl md:text-8xl leading-[0.95] mt-6">
            Keep up, <span className="italic">on purpose</span>.
          </h1>
          <p className="mt-8 text-bone/70 text-lg leading-relaxed max-w-2xl">
            Recent posts on cloud, Kubernetes, CI/CD, security and AI infrastructure, filtered for DevSecOps and SRE
            work. Every item links to the original post.
          </p>

          <p className="mt-8 font-mono text-xs text-mute">
            {status === 'ready' && total > 0 && `${total} posts${updated ? ` · updated ${updated}` : ''}`}
          </p>

          {topics.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
              {['All', ...topics].map((name) => {
                const active = topic === name
                return (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTopic(name)}
                    className={`font-mono text-[11px] uppercase tracking-wider rounded-full px-4 py-2 border transition-colors ${
                      active ? 'border-signal text-signal' : 'border-line text-mute hover:text-bone'
                    }`}
                  >
                    {name}
                  </button>
                )
              })}
            </div>
          )}

          {status === 'loading' && <p className="mt-20 font-mono text-sm text-mute">Loading feed…</p>}

          {status === 'error' && (
            <p className="mt-20 font-mono text-sm text-mute">Couldn't load the feed right now. Try again later.</p>
          )}

          {status === 'ready' && total === 0 && (
            <p className="mt-20 font-mono text-sm text-mute">No posts yet. The feed refreshes daily.</p>
          )}

          {status === 'ready' && total > 0 && groups.length === 0 && (
            <p className="mt-20 font-mono text-sm text-mute">No recent posts for this topic.</p>
          )}

          {groups.map((group) => (
            <section key={group.label} className="mt-16">
              <h2 className="font-mono text-xs uppercase tracking-widest text-mute border-b border-line pb-3">
                {group.label}
              </h2>
              <ul>
                {group.items.map((item) => (
                  <li
                    key={item.url}
                    className="grid md:grid-cols-12 gap-4 md:gap-6 items-baseline py-8 border-b border-line"
                  >
                    <span className="md:col-span-2 font-mono text-xs text-mute">{item.source}</span>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="md:col-span-7 font-display text-3xl md:text-4xl leading-tight hover:italic hover:text-signal transition-all duration-300"
                    >
                      {item.title}
                    </a>
                    <div className="md:col-span-3 flex flex-wrap gap-2 md:justify-end">
                      {item.topics.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[11px] uppercase tracking-wider border border-line rounded-full px-3 py-1 text-mute"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {data?.sources?.length > 0 && (
            <footer className="mt-24 border-t border-line pt-8">
              <p className="font-mono text-xs uppercase tracking-widest text-mute">Sources</p>
              <p className="mt-4 text-bone/60 leading-relaxed">
                {data.sources.map((s) => s.name).join(' · ')}
              </p>
            </footer>
          )}
        </div>
      </main>
    </div>
  )
}
