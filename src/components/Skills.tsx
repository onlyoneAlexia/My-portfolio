import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { skills } from '../data/portfolio'

const categoryColors: Record<string, string> = {
  Frontend: 'border-tape-blue/60 bg-tape-blue/15',
  Blockchain: 'border-tape-green/60 bg-tape-green/15',
  Design: 'border-tape-pink/60 bg-tape-pink/15',
  Tools: 'border-tape-yellow/60 bg-tape-yellow/20',
}

const categoryLabels: Record<string, string> = {
  Frontend: '01 Frontend',
  Blockchain: '02 Blockchain',
  Design: '03 Design',
  Tools: '04 Tools & Content',
}

const rotations = [-1.5, 1, -0.8, 2, -1.2, 0.5, -0.3, 1.5, -1.8, 0.8, 0.3, -1, 1.8, -0.5, 1.2, -1.2, 0.6, -0.8]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  const categories = [...new Set(skills.map((s) => s.category))]

  return (
    <section id="skills" className="py-28 px-8 sm:px-12 lg:px-20" ref={ref}>
      <div className="w-full">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="annotation text-2xl mb-2" style={{ transform: 'rotate(1deg)' }}>
            what i work with
          </p>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl tracking-tight">
            MY SKILLS<span className="text-accent">.</span>
          </h2>
        </motion.div>

        {/* Skill categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {categories.map((category, catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: catIdx * 0.1, duration: 0.5 }}
            >
              <h3 className="font-heading font-semibold text-xs uppercase tracking-[0.2em] text-ink-muted mb-5">
                {categoryLabels[category] ?? category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {skills
                  .filter((s) => s.category === category)
                  .map((skill, i) => {
                    const rotation = rotations[(catIdx * 5 + i) % rotations.length]
                    return (
                      <motion.span
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{
                          delay: catIdx * 0.1 + i * 0.04,
                          duration: 0.35,
                          type: 'spring',
                          stiffness: 200,
                        }}
                        className={`skill-sticker ${categoryColors[category] ?? 'bg-white border-gray-200'}`}
                        style={{ transform: `rotate(${rotation}deg)` }}
                      >
                        {skill.name}
                      </motion.span>
                    )
                  })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
