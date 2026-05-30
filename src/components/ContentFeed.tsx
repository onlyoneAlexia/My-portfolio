import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

// Technical build/tutorial posts, embedded as native X (Twitter) widgets so the
// video plays inline. Direct video.twimg.com URLs are NOT used because X blocks
// hot-linking them from other sites (they render empty).
const VIDEOS = [
  {
    title: 'Add crypto features to your app in minutes',
    views: 'Starkzap tutorial',
    url: 'https://x.com/Moon_strk/status/2041785526710145449',
  },
  {
    title: 'Building MILO, a photo vault with Starkzap',
    views: 'Build demo',
    url: 'https://x.com/Moon_strk/status/2042894620183457883',
  },
  {
    title: 'strkBTC Faucet, how it works',
    views: 'Walkthrough',
    url: 'https://x.com/Moon_strk/status/2054273572244472309',
  },
]

// Community & events, in a clean dated-list style.
const EVENTS = [
  { title: 'Devconnect Argentina Volunteer', date: 'Nov 2025' },
  { title: 'Web3 Lagos Conference Volunteer', date: '2025' },
]

function TweetEmbed({ url }: { url: string }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    el.innerHTML = ''

    const blockquote = document.createElement('blockquote')
    blockquote.className = 'twitter-tweet'
    blockquote.setAttribute('data-theme', 'light')
    blockquote.setAttribute('data-width', '100%')
    blockquote.setAttribute('data-dnt', 'true')

    const anchor = document.createElement('a')
    anchor.href = url
    blockquote.appendChild(anchor)
    el.appendChild(blockquote)

    // If the widgets script is already loaded, ask it to render; otherwise inject it.
    const w = window as unknown as {
      twttr?: { widgets: { load: (el?: HTMLElement) => void } }
    }
    if (w.twttr?.widgets) {
      w.twttr.widgets.load(el)
    } else {
      const script = document.createElement('script')
      script.src = 'https://platform.twitter.com/widgets.js'
      script.async = true
      script.charset = 'utf-8'
      el.appendChild(script)
    }

    return () => {
      el.innerHTML = ''
    }
  }, [url])

  return <div ref={containerRef} className="w-full [&>iframe]:!max-w-full" />
}

export default function ContentFeed() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="content" className="py-28 px-8 sm:px-12 lg:px-20" ref={ref}>
      <div className="w-full">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p
            className="annotation text-2xl mb-2"
            style={{ transform: 'rotate(1deg)' }}
          >
            what i share
          </p>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl tracking-tight">
            CONTENT &amp; VIDEOS<span className="text-accent">.</span>
          </h2>
          <p className="mt-4 text-ink-muted max-w-xl text-[15px] leading-relaxed">
            A few of my favourite posts, building in public across Web3 and
            Starknet.
          </p>
        </motion.div>

        {/* Videos grid (native X embeds) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-start">
          {VIDEOS.map((video, i) => (
            <motion.article
              key={video.url}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: i * 0.1,
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="scrapbook-card p-4 sm:p-5 relative"
              style={{ transform: `rotate(${i % 2 === 0 ? -0.6 : 0.6}deg)` }}
            >
              <div
                className={`tape w-14 -top-3 left-5 ${
                  i % 3 === 0
                    ? 'tape-blue'
                    : i % 3 === 1
                      ? 'tape-green'
                      : 'tape-pink'
                } ${i % 2 === 0 ? '-rotate-2' : 'rotate-2'}`}
              />

              <div className="flex items-center justify-between mb-3 pt-2">
                <span className="badge-x font-heading font-bold px-2.5 py-1 rounded-sm">
                  𝕏
                </span>
                <span className="type-video text-[11px] text-ink-muted font-heading uppercase tracking-wider">
                  Video
                </span>
              </div>

              <h3 className="font-heading font-bold text-base mb-1 leading-snug tracking-tight">
                {video.title}
              </h3>
              <p className="text-[12px] text-ink-muted font-heading uppercase tracking-wider mb-3">
                {video.views}
              </p>

              <TweetEmbed url={video.url} />
            </motion.article>
          ))}
        </div>

        {/* See-all pink link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-14"
        >
          <a
            href="https://x.com/Moon_strk"
            target="_blank"
            rel="noopener noreferrer"
            className="font-heading font-semibold text-lg hover:underline"
            style={{ color: '#E6488C' }}
          >
            See all my content &amp; videos on X →
          </a>
        </motion.div>

        {/* Community & Events, clean dated list */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-24 max-w-2xl"
        >
          <h3 className="font-heading font-bold text-2xl tracking-tight mb-6">
            Community &amp; Events
          </h3>
          <ul className="divide-y divide-ink/10">
            {EVENTS.map((event) => (
              <li
                key={event.title}
                className="flex items-baseline justify-between gap-4 py-3"
              >
                <span className="text-ink-light text-[15px]">{event.title}</span>
                <span className="shrink-0 text-[12px] text-ink-muted font-heading uppercase tracking-wider">
                  {event.date}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
