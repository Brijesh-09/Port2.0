#!/usr/bin/env node
// Learning feed agent.
// Reads RSS/Atom feeds listed in scripts/learning-sources.json, keeps recent posts,
// tags them by topic and writes public/data/learning.json for the /learning page.
// Stores titles and links only (plus source and date), so every item points back to the original post.

import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const SOURCES_FILE = path.join(here, 'learning-sources.json')
const OUT_FILE = path.join(root, 'public', 'data', 'learning.json')

const WINDOW_DAYS = 14
const MAX_ITEMS = 40
const TIMEOUT_MS = 15000
const USER_AGENT = 'brijeshkori-learning-feed/1.0 (+https://brijeshkori.in)'

const NAMED_ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', hellip: '…',
}

export function decode(s = '') {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity) => {
    if (entity[0] === '#') {
      const code = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10)
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : match
    }
    return NAMED_ENTITIES[entity.toLowerCase()] ?? match
  })
}

function clean(s = '') {
  return decode(s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()
}

function tag(block, name) {
  const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${name}>`, 'i'))
  return m ? m[1] : ''
}

function link(block) {
  // RSS: <link>https://...</link>
  const text = clean(tag(block, 'link'))
  if (/^https?:\/\//i.test(text)) return text
  // Atom: <link rel="alternate" href="..."/>
  for (const t of block.match(/<link\b[^>]*>/gi) || []) {
    const rel = (t.match(/rel="([^"]+)"/i) || [])[1] || 'alternate'
    const href = (t.match(/href="([^"]+)"/i) || [])[1]
    if (href && rel === 'alternate') return decode(href)
  }
  return null
}

function parseEntry(block) {
  const title = clean(tag(block, 'title'))
  const url = link(block)
  const rawDate = clean(tag(block, 'pubDate') || tag(block, 'dc:date') || tag(block, 'published') || tag(block, 'updated'))
  const date = new Date(rawDate)
  if (!title || !url || Number.isNaN(date.getTime())) return null
  return { title, url, published: date.toISOString() }
}

// Accepts RSS 2.0 (<item>) and Atom (<entry>) and returns [{ title, url, published }]
export function parseFeed(xml) {
  const blocks = [
    ...(xml.match(/<item\b[\s\S]*?<\/item>/gi) || []),
    ...(xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || []),
  ]
  return blocks.map(parseEntry).filter(Boolean)
}

function keywordHit(title, keyword) {
  const k = keyword.toLowerCase()
  const escaped = k.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')
  // Short keywords (ai, sre, eks) must match whole words; longer ones match as word prefixes (vulnerab -> vulnerability)
  const pattern = k.length <= 4 ? `\\b${escaped}\\b` : `\\b${escaped}`
  return new RegExp(pattern, 'i').test(title)
}

function canonical(url) {
  try {
    const u = new URL(url)
    return `${u.hostname.replace(/^www\./, '')}${u.pathname.replace(/\/$/, '')}`
  } catch {
    return url
  }
}

async function fetchSource(source) {
  const res = await fetch(source.url, {
    headers: { 'User-Agent': USER_AGENT, Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    redirect: 'follow',
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const entries = parseFeed(await res.text())
  if (entries.length === 0) throw new Error('no entries parsed')
  return entries
}

async function main() {
  const config = JSON.parse(await readFile(SOURCES_FILE, 'utf8'))
  const topicDefs = config.topics
  const since = Date.now() - WINDOW_DAYS * 24 * 60 * 60 * 1000

  const results = await Promise.allSettled(config.sources.map(fetchSource))

  const failedSources = []
  const seen = new Map()
  let feedsOk = 0

  results.forEach((result, i) => {
    const source = config.sources[i]
    if (result.status === 'rejected') {
      failedSources.push(source.name)
      console.warn(`skip ${source.name}: ${result.reason.message}`)
      return
    }
    feedsOk++
    for (const entry of result.value) {
      if (Date.parse(entry.published) < since) continue
      const topics = Object.keys(topicDefs).filter((name) => topicDefs[name].some((k) => keywordHit(entry.title, k)))
      if (source.keywordFilter && topics.length === 0) continue
      const key = canonical(entry.url)
      if (seen.has(key)) continue
      seen.set(key, {
        title: entry.title,
        url: entry.url,
        source: source.name,
        category: source.category,
        published: entry.published,
        topics,
      })
    }
  })

  if (feedsOk === 0) {
    console.error('Every feed failed; leaving the existing learning.json untouched.')
    process.exit(1)
  }

  const items = [...seen.values()]
    .sort((a, b) => b.published.localeCompare(a.published))
    .slice(0, MAX_ITEMS)

  const output = {
    generatedAt: new Date().toISOString(),
    windowDays: WINDOW_DAYS,
    topics: Object.keys(topicDefs),
    sources: config.sources.map(({ name, category }) => ({ name, category })),
    failedSources,
    items,
  }

  await mkdir(path.dirname(OUT_FILE), { recursive: true })
  await writeFile(OUT_FILE, JSON.stringify(output, null, 2) + '\n')
  console.log(`Wrote ${items.length} items from ${feedsOk}/${config.sources.length} feeds to ${path.relative(root, OUT_FILE)}`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err)
    process.exit(1)
  })
}
