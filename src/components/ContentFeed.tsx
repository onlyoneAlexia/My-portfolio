import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// Most popular posts on X (by likes), shown as plain links.
const POSTS: {
  type: 'video' | 'article'
  title: string
  date: string
  url: string
}[] = [
  {
    type: 'article',
    title: '60+ hackathons for October, in one list',
    date: 'Oct 2026',
    url: 'https://x.com/onlyonealexia/status/2106567216816603504',
  },
  {
    type: 'video',
    title: 'How to add crypto features to your app in minutes with Starkzap',
    date: 'Apr 2026',
    url: 'https://x.com/onlyonealexia/status/2041785526710145449',
  },
  {
    type: 'video',
    title: 'Building MILO, a photo vault with Starkzap',
    date: 'Apr 2026',
    url: 'https://x.com/onlyonealexia/status/2042894620183457883',
  },
  {
    type: 'video',
    title: 'Native privacy on Starknet with STRK20, explained',
    date: 'Mar 2026',
    url: 'https://x.com/onlyonealexia/status/2034541621459431589',
  },
  {
    type: 'video',
    title: 'BurstBay in about a minute, for the Arkiv Ideathon',
    date: 'Aug 2026',
    url: 'https://x.com/onlyonealexia/status/2090681110401360352',
  },
]

// Community & events, in a clean dated-list style.
const EVENTS = [
  { title: 'Devconnect Argentina Volunteer', date: 'Nov 2025' },
  { title: 'Web3 Lagos Conference Volunteer', date: '2025' },
]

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
            My most popular posts on X, building in public across Web3 and
            Starknet.
          </p>
        </motion.div>

        {/* Posts, as links */}
        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="max-w-3xl divide-y divide-ink/10"
        >
          {POSTS.map((post) => (
            <li
              key={post.url}
              className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[16px] text-ink border-b border-ink/15 pb-px self-start transition-colors hover:text-accent hover:border-accent/50"
              >
                {post.title}
              </a>
              <span
                className={`type-${post.type} shrink-0 text-[12px] text-ink-muted font-heading uppercase tracking-wider`}
              >
                {post.type === 'video' ? 'Video' : 'Article'} · {post.date}
              </span>
            </li>
          ))}
        </motion.ul>

        {/* See-all pink link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-8"
        >
          <a
            href="https://x.com/onlyonealexia"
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
