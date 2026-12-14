import React, { useState } from 'react'
import Tilt from 'react-parallax-tilt'
import { motion } from 'framer-motion'
import { technologies, techStatuses } from '../constants/constants'
import { SectionWrapper } from '../hoc'
import { styles } from '../style'
import { textVariant } from '../utils/motion'

const CATEGORIES = ['All', 'Backend', 'Databases', 'Cloud & DevOps', 'Tools & Design', 'Frontend & Mobile']
const STATUS_FILTERS = ['All', ...techStatuses.map((s) => s.name)]
const DEFAULT_BADGE_CLASS = 'text-secondary bg-white/5 border-white/15'
const STATUS_STYLE_MAP = Object.fromEntries(
  techStatuses.map((s) => [s.name, s.badgeClass])
)

const TechCard = ({ tech, index }) => {
  const badgeClass = STATUS_STYLE_MAP[tech.status] || DEFAULT_BADGE_CLASS

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.03 }}
    >
      <Tilt
        tiltMaxAngleX={15}
        tiltMaxAngleY={15}
        scale={1.03}
        transitionSpeed={400}
        className="h-full"
      >
        <div className="h-full bg-tertiary border border-white/10 hover:border-[#915eff]/60 rounded-2xl p-5 flex flex-col items-center justify-between gap-4 shadow-card hover:bg-[#1e1845] transition-all duration-200 group">
          <div className="w-full flex justify-end">
            <span
              className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${badgeClass}`}
            >
              {tech.status}
            </span>
          </div>

          <div className="w-16 h-16 rounded-xl bg-black-100/70 group-hover:bg-[#915eff]/10 group-hover:shadow-[0_0_20px_rgba(145,94,255,0.28)] flex items-center justify-center p-3 group-hover:scale-110 transition-all duration-200">
            <img
              src={tech.icon}
              alt={tech.name}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="text-center">
            <h3 className="text-white font-semibold text-[16px] group-hover:text-[#915eff] transition-colors">
              {tech.name}
            </h3>
            <p className="text-secondary text-[12px] mt-0.5">
              {tech.category}
            </p>
          </div>
        </div>
      </Tilt>
    </motion.div>
  )
}

const Tech = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeStatus, setActiveStatus] = useState('All')

  const statusFiltered =
    activeStatus === 'All'
      ? technologies
      : technologies.filter((tech) => tech.status === activeStatus)

  const getCategoryCount = (category) =>
    category === 'All'
      ? statusFiltered.length
      : statusFiltered.filter((tech) => tech.category === category).length

  const categoryFiltered =
    activeCategory === 'All'
      ? technologies
      : technologies.filter((tech) => tech.category === activeCategory)

  const getStatusCount = (status) =>
    status === 'All'
      ? categoryFiltered.length
      : categoryFiltered.filter((tech) => tech.status === status).length

  const handleStatusChange = (nextStatus) => {
    setActiveStatus(nextStatus)
    if (activeCategory !== 'All') {
      const nextList =
        nextStatus === 'All'
          ? technologies
          : technologies.filter((tech) => tech.status === nextStatus)
      const hasMatches = nextList.some((tech) => tech.category === activeCategory)
      if (!hasMatches) {
        setActiveCategory('All')
      }
    }
  }

  const filteredTechnologies =
    activeCategory === 'All'
      ? statusFiltered
      : statusFiltered.filter((tech) => tech.category === activeCategory)

  return (
    <React.Fragment>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText}`}>
          What I Know
        </p>
        <h2 className={`${styles.sectionHeadText}`}>
          Technologies I Use & Learn.
        </h2>
        <p className="mt-3 text-secondary text-[16px] max-w-2xl leading-[26px]">
          Backend-focused with Java, Spring Boot, and cloud tooling, while actively exploring frontend and mobile technologies.
        </p>
      </motion.div>

      <div className="mt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap gap-2.5">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category
            const count = getCategoryCount(category)
            const isEmpty = count === 0
            return (
              <button
                key={category}
                type="button"
                disabled={isEmpty}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl text-[14px] font-medium transition-all duration-200 border flex items-center gap-2 ${
                  isEmpty
                    ? 'bg-tertiary/40 text-secondary/50 border-white/5 opacity-45 cursor-not-allowed'
                    : isActive
                      ? 'bg-[#915eff] text-white border-[#915eff] shadow-md shadow-[#915eff]/25'
                      : 'bg-tertiary text-secondary border-white/10 hover:text-white hover:border-[#915eff]/50'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[12px] px-1.5 py-0.5 rounded-md ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-black-100/80 text-secondary'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <div className="inline-flex flex-wrap self-start bg-tertiary border border-white/10 rounded-xl p-1 gap-1 shrink-0">
          {STATUS_FILTERS.map((status) => {
            const isActive = activeStatus === status
            const isEmpty = getStatusCount(status) === 0
            return (
              <button
                key={status}
                type="button"
                disabled={isEmpty}
                onClick={() => handleStatusChange(status)}
                className={`px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-200 ${
                  isEmpty
                    ? 'text-secondary/40 opacity-45 cursor-not-allowed'
                    : isActive
                      ? 'bg-[#915eff] text-white shadow-sm'
                      : 'text-secondary hover:text-white'
                }`}
              >
                {status}
              </button>
            )
          })}
        </div>
      </div>

      {filteredTechnologies.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {filteredTechnologies.map((tech, index) => (
            <TechCard key={tech.name} tech={tech} index={index} />
          ))}
        </div>
      ) : (
        <div className="mt-10 bg-tertiary/60 border border-white/10 rounded-2xl p-8 text-center">
          <p className="text-secondary text-[15px]">
            No <span className="text-white font-medium">{activeStatus}</span> technologies in{' '}
            <span className="text-white font-medium">{activeCategory}</span>.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All')
              setActiveStatus('All')
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-[#915eff] text-white text-[14px] font-medium hover:bg-[#7c4dff] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}
    </React.Fragment>
  )
}

export default SectionWrapper(Tech, "tech")
