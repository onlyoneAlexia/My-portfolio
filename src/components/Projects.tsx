import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { projects } from '../data/portfolio'

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="projects" className="py-28 px-8 sm:px-12 lg:px-20" ref={ref}>
      <div className="w-full">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <p
            className="annotation text-2xl mb-2"
            style={{ transform: 'rotate(-1.5deg)' }}
          >
            the work speaks for itself
          </p>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl tracking-tight">
            PROJECTS<span className="text-accent">.</span>
          </h2>
        </motion.div>

        {/* Timeline container */}
        <div className="relative">
          {/* Vertical thread line */}
          <div className="thread-line hidden md:block" />

          <div className="space-y-14 md:space-y-24">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isLeft={index % 2 === 0}
                isInView={isInView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({
  project,
  index,
  isLeft,
  isInView,
}: {
  project: (typeof projects)[number]
  index: number
  isLeft: boolean
  isInView: boolean
}) {
  const primaryUrl = project.liveUrl ?? project.githubUrl
  const links = [
    { label: 'live', href: project.liveUrl },
    { label: 'github', href: project.githubUrl },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href))

  return (
    <div className="relative flex items-center">
      {/* Thread dot */}
      <div className="thread-dot hidden md:block" style={{ top: '50%' }} />

      {/* Connector */}
      <div
        className={`hidden md:block absolute top-1/2 h-[2px] bg-ink/10 ${
          isLeft ? 'left-[44%] w-[6%]' : 'left-[50%] w-[6%]'
        }`}
        style={{ transform: 'translateY(-50%)' }}
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50, y: 15 }}
        animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ delay: index * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full md:w-[44%] ${isLeft ? '' : 'md:ml-auto'}`}
      >
        <div
          className="scrapbook-card relative overflow-hidden"
          style={{ transform: `rotate(${isLeft ? -0.6 : 0.6}deg)` }}
        >
          {/* Project image */}
          {project.image && (
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 sm:h-56 object-cover"
                loading="lazy"
              />
            </div>
          )}

          <div className="p-6 sm:p-8">
            {/* Tape */}
            {!project.image && (
              <div
                className={`tape w-20 -top-3 ${
                  isLeft ? 'left-6 -rotate-3' : 'right-6 rotate-2'
                }`}
              />
            )}

            {/* Project number */}
            <span className="annotation text-5xl text-ink/6 absolute top-2 right-4 select-none">
              #{String(index + 1).padStart(2, '0')}
            </span>

            <h3 className="font-heading font-bold text-xl sm:text-2xl mb-3 pr-14 tracking-tight">
              {primaryUrl ? (
                <a
                  href={primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b-2 border-ink/15 pb-px transition-colors hover:text-accent hover:border-accent/50"
                >
                  {project.title}
                </a>
              ) : (
                project.title
              )}
            </h3>

            <p className="text-ink-light leading-[1.75] mb-5 text-[15px]">
              {project.description}
            </p>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-heading font-semibold uppercase tracking-wider px-3 py-1.5 bg-paper-warm border border-ink/6"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-3">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-accent border-b border-accent/20 pb-px transition-colors hover:text-ink hover:border-ink/40"
                >
                  [{link.label}]
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
