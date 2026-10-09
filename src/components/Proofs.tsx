import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { proofs } from '../data/portfolio'

export default function Proofs() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="proofs" className="py-28 px-8 sm:px-12 lg:px-20" ref={ref}>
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
            style={{ transform: 'rotate(-1deg)' }}
          >
            don&apos;t take my word for it
          </p>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl tracking-tight">
            PROOFS<span className="text-accent">.</span>
          </h2>
        </motion.div>

        {/* Proof cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {proofs.map((proof, index) => (
            <motion.div
              key={`${proof.project}-${proof.achievement}`}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
            >
              <div
                className="scrapbook-card h-full flex flex-col p-6 sm:p-8"
                style={{ transform: `rotate(${index % 2 === 0 ? -0.4 : 0.4}deg)` }}
              >
                <div className="flex items-start gap-4 sm:gap-5">
                  {/* Logo */}
                  <div className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-full border border-ink/10 bg-paper-warm flex items-center justify-center">
                    {proof.logo ? (
                      <img
                        src={proof.logo}
                        alt=""
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <span className="font-heading font-bold text-lg text-ink-muted">
                        {proof.project.charAt(0)}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-heading font-bold text-lg sm:text-xl leading-snug tracking-tight">
                      {proof.project} <span className="text-ink-muted">—</span>{' '}
                      {proof.achievement}
                    </h3>
                    <p className="mt-2 font-heading text-[14px] text-ink-muted">
                      {proof.year}
                    </p>
                  </div>
                </div>

                {/* Link */}
                {proof.proofUrl && (
                  <div className="mt-auto pt-8 flex justify-end">
                    <a
                      href={proof.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm text-ink border-b border-ink/30 pb-1 transition-colors hover:text-accent hover:border-accent"
                    >
                      view proof →
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
