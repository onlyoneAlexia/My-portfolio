import { motion } from 'framer-motion'
import { heroSocialLinks, personalInfo } from '../data/portfolio'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden pt-24 pb-16 px-8 sm:px-12 lg:px-20">
      {/* Subtle decorative tapes */}
      <div className="tape w-28 top-32 right-12 -rotate-6 hidden xl:block" />
      <div className="tape tape-pink w-20 bottom-40 right-24 rotate-3 hidden xl:block" />

      <div className="w-full">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12 lg:gap-20">
          {/* Left: Text content */}
          <div className="flex-1 max-w-3xl">
            {/* Handwritten intro */}
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="annotation text-2xl sm:text-3xl mb-4"
              style={{ transform: 'rotate(-1.5deg)' }}
            >
              welcome to my corner of the internet
            </motion.p>

            {/* PROOF OF WORK */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading font-bold text-6xl sm:text-8xl lg:text-[9rem] xl:text-[10rem] tracking-[-0.06em] leading-[0.82] mb-8"
            >
              PROOF
              <br />
              OF WORK<span className="text-accent">.</span>
            </motion.h1>

            {/* Name & title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <p className="text-xl sm:text-2xl font-heading font-semibold tracking-tight mb-1">
                {personalInfo.name}
              </p>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-lg">
                {personalInfo.title}
              </p>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mt-6 text-lg text-ink-light max-w-xl leading-relaxed"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              {heroSocialLinks.map((link, index) => (
                <a
                  key={link.platform}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={index === 0 ? 'btn-primary' : 'btn-outline'}
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right: Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex-shrink-0"
          >
            <div className="avatar-frame relative">
              {/* Tape on the photo */}
              <div className="tape w-24 -top-3 left-6 -rotate-3" />
              <div className="tape tape-blue w-20 -top-3 right-8 rotate-2" />

              <img
                src="/avatar-starknet.png"
                alt="Chukwuma Miracle"
                className="w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-sm object-cover object-top"
              />

              {/* Pin */}
              <div className="pin -top-1 left-1/2 -translate-x-1/2" />

              {/* Handwritten label */}
              <p
                className="annotation text-xl mt-3 text-center"
                style={{ transform: 'rotate(-2deg)' }}
              >
                that&apos;s me ^
              </p>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mt-20"
        >
          <motion.p
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            className="annotation text-xl text-ink-muted"
          >
            scroll down to see the work ↓
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
