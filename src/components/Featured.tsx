import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

const TWEET_URL = 'https://x.com/Moon_strk/status/2034541621459431589'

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

    const anchor = document.createElement('a')
    anchor.href = url
    blockquote.appendChild(anchor)
    el.appendChild(blockquote)

    const script = document.createElement('script')
    script.src = 'https://platform.twitter.com/widgets.js'
    script.async = true
    script.charset = 'utf-8'
    el.appendChild(script)

    return () => {
      el.innerHTML = ''
    }
  }, [url])

  return <div ref={containerRef} className="w-full [&>iframe]:!max-w-full" />
}

export default function Featured() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="py-24 px-8 sm:px-12 lg:px-20" ref={ref}>
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="scrapbook-card p-8 sm:p-12 relative overflow-hidden"
          style={{ transform: 'rotate(0.4deg)' }}
        >
          {/* Tape decorations */}
          <div className="tape tape-green w-32 -top-3 left-8 -rotate-2" />
          <div className="tape tape-pink w-24 -top-3 right-12 rotate-3" />

          {/* Pin */}
          <div className="pin -top-1.5 left-1/2 -translate-x-1/2" />

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block bg-accent text-white font-heading font-bold text-xs uppercase tracking-widest px-4 py-2 mb-6"
          >
            Starknet Hackathon Winner
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Left: Text */}
            <div>
              <p
                className="annotation text-2xl mb-2"
                style={{ transform: 'rotate(-1deg)' }}
              >
                this actually happened
              </p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-6 leading-tight">
                I BUILT THE FIRST PREDICTION MARKET ON STARKNET<span className="text-accent">.</span>
              </h2>

              <p className="text-ink-light text-lg leading-relaxed mb-6">
                MarketZap, a prediction market with gasless transactions,
                social logins, and privacy-preserving markets using Poseidon
                hash commitment. Built it, shipped it, won a Starknet
                hackathon.
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                <a
                  href="https://marketzap.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-ink text-paper font-heading font-medium text-sm hover:bg-ink/85 transition-colors"
                >
                  Try MarketZap →
                </a>
                <a
                  href="https://github.com/onlyoneAlexia/market-zap"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border-2 border-ink text-ink font-heading font-medium text-sm hover:bg-ink hover:text-paper transition-colors"
                >
                  View Code
                </a>
              </div>

              {/* Sticky note */}
              <div
                className="inline-block bg-highlight p-4 shadow-sm"
                style={{ transform: 'rotate(-1.5deg)' }}
              >
                <p className="annotation text-lg">
                  &quot;Omg I can&apos;t believe this.. I won.. so excited&quot;, me, on X
                </p>
              </div>
            </div>

            {/* Right: Tweet embed + avatar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="space-y-6"
            >
              <TweetEmbed url={TWEET_URL} />

              {/* Duo avatar */}
              <div className="avatar-frame relative" style={{ transform: 'rotate(1deg)' }}>
                <div className="tape tape-pink w-20 -top-3 left-8 -rotate-2" />
                <img
                  src="/avatar-duo.png"
                  alt="Miracle avatar illustrations"
                  className="w-full rounded-sm"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
