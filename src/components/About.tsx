import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { personalInfo, education, certifications } from '../data/portfolio'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-28 px-8 sm:px-12 lg:px-20" ref={ref}>
      <div className="w-full">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="annotation text-2xl mb-2" style={{ transform: 'rotate(-1deg)' }}>
            get to know me
          </p>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl tracking-tight">
            ABOUT ME<span className="text-accent">.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="scrapbook-card p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12"
        >
          {/* Who I am and what I do */}
          <div className="space-y-3">
            {personalInfo.about.map((line, i) => (
              <p
                key={i}
                className={`text-[17px] leading-[1.8] ${i === 0 ? 'text-ink font-medium' : 'text-ink-light'}`}
              >
                {line}
              </p>
            ))}
          </div>

          <div className="space-y-10 lg:border-l lg:border-ink/10 lg:pl-12">
            {/* Education */}
            <div>
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-ink-muted mb-4">
                Education
              </h3>
              {education.institution && (
                <p className="font-heading font-semibold text-ink">{education.institution}</p>
              )}
              <p
                className={
                  education.institution
                    ? 'text-[15px] text-ink-light mt-1'
                    : 'font-heading font-semibold text-ink'
                }
              >
                {education.degree}
              </p>
              {education.details.length > 0 && (
                <p className="text-sm text-ink-muted mt-1">{education.details.join(' · ')}</p>
              )}
            </div>

            {/* Certifications */}
            <div>
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-ink-muted mb-4">
                Certifications
              </h3>
              <ul className="space-y-3">
                {certifications.map((cert) => (
                  <li key={cert.name} className="group flex gap-3 text-[15px] leading-relaxed">
                    <span
                      aria-hidden
                      className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-ink/30 transition-colors group-hover:bg-accent"
                    />
                    <span>
                      <span className="font-medium text-ink">{cert.name}</span>
                      <span className="text-ink-muted">
                        {' '}
                        — {cert.issuer}
                        {cert.date && `, ${cert.date}`}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
