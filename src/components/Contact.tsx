import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { personalInfo, socialLinks } from '../data/portfolio'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="contact" className="py-28 px-8 sm:px-12 lg:px-20" ref={ref}>
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="scrapbook-card p-8 sm:p-12 lg:p-16 relative"
          style={{ transform: 'rotate(0.3deg)' }}
        >
          {/* Tape */}
          <div className="tape tape-green w-28 -top-3 left-8 -rotate-1" />
          <div className="pin -top-1 right-12" />

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 items-start">
            <div>
              <p
                className="annotation text-2xl mb-2"
                style={{ transform: 'rotate(-1.5deg)' }}
              >
                let&apos;s connect
              </p>
              <h2 className="font-heading font-bold text-4xl sm:text-5xl tracking-tight mb-6">
                GET IN TOUCH<span className="text-accent">.</span>
              </h2>

              <p className="text-ink-light text-[17px] leading-[1.8] mb-10">
                I&apos;m always open to new opportunities, collaborations, or just
                a friendly conversation about Web3 and development. Don&apos;t
                hesitate to reach out.
              </p>

              {/* Email */}
              <motion.a
                href={`mailto:${personalInfo.email}`}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="btn-primary inline-flex mb-10 text-lg"
              >
                {personalInfo.email}
              </motion.a>

              {/* Social links */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="flex flex-wrap items-center gap-6"
              >
                {socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-heading font-semibold text-ink-light hover:text-accent transition-colors underline underline-offset-4 decoration-ink/15 hover:decoration-accent"
                  >
                    {social.label}
                  </a>
                ))}
              </motion.div>

              {/* Handwritten note */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="annotation text-xl mt-12"
                style={{ transform: 'rotate(-1.5deg)' }}
              >
                &quot;the proof is in the work, let&apos;s build something great
                together&quot;
              </motion.p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
