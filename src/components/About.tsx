import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { personalInfo } from '../data/portfolio'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-28 px-8 sm:px-12 lg:px-20" ref={ref}>
      <div className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 items-start">
          {/* Main content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="scrapbook-card p-8 sm:p-12 relative"
            style={{ transform: 'rotate(-0.5deg)' }}
          >
            {/* Tape decorations */}
            <div className="tape w-28 -top-3 left-8 -rotate-3" />
            <div className="tape tape-pink w-20 -top-3 right-12 rotate-2" />
            <div className="pin -top-1 left-1/2 -translate-x-1/2" />

            <p className="annotation text-2xl mb-2" style={{ transform: 'rotate(-1deg)' }}>
              get to know me
            </p>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl tracking-tight mb-10">
              ABOUT ME<span className="text-accent">.</span>
            </h2>

            <div className="space-y-6">
              {personalInfo.about.map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                  className="text-[17px] leading-[1.8] text-ink-light"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </motion.div>

          {/* Education sticky note - side element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="lg:w-72"
          >
            <div
              className="bg-highlight p-6 shadow-sm relative"
              style={{ transform: 'rotate(1.5deg)' }}
            >
              <div className="pin -top-1 left-6" />
              <p className="font-heading font-bold text-sm uppercase tracking-wider text-ink-muted mb-4">
                Education
              </p>
              <div className="space-y-3">
                <div>
                  <p className="annotation text-xl">🎓 Web3Bridge Bootcamp</p>
                  <p className="text-xs text-ink-muted font-heading mt-0.5">Graduate</p>
                </div>
                <div>
                  <p className="annotation text-xl">👩‍💻 SheFi</p>
                  <p className="text-xs text-ink-muted font-heading mt-0.5">Cohort 13 Alumni</p>
                </div>
                <div>
                  <p className="annotation text-xl">📐 BSc Surveying</p>
                  <p className="text-xs text-ink-muted font-heading mt-0.5">Geoinformatics</p>
                </div>
              </div>
            </div>

            {/* Avatar photo */}
            <div
              className="mt-6 relative avatar-frame"
              style={{ transform: 'rotate(-1.5deg)' }}
            >
              <div className="tape w-20 -top-3 left-6 -rotate-2" />
              <div className="pin -top-1 right-6" />
              <img
                src="/avatar-casual.png"
                alt="Miracle, casual"
                className="w-full rounded-sm"
              />
              <p className="annotation text-lg text-center mt-2">
                &quot;Starknet Arctic Wolf 🐺&quot;
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
