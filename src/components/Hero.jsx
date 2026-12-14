import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { styles } from '../style'
import { ComputersCanvas } from './canvas'
import { contactLinks, getYearsOfExperience } from '../constants/constants'

const SOCIAL_IDS = ['github', 'linkedin', 'hashnode']
const ROLES = ['Java Backend Developer', 'Spring Boot & APIs', 'Cloud & DevOps']

const SocialIcon = ({ id }) => {
  switch (id) {
    case 'github':
      return (
        <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
          <path d='M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z' />
        </svg>
      )
    case 'linkedin':
      return (
        <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
          <path d='M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z' />
        </svg>
      )
    case 'hashnode':
      return (
        <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
          <path d='M22.351 8.019l-6.37-6.37a5.63 5.63 0 0 0-7.962 0l-6.37 6.37a5.63 5.63 0 0 0 0 7.962l6.37 6.37a5.63 5.63 0 0 0 7.962 0l6.37-6.37a5.63 5.63 0 0 0 0-7.962zM12 15.953a3.953 3.953 0 1 1 0-7.906 3.953 3.953 0 0 1 0 7.906z' />
        </svg>
      )
    default:
      return null
  }
}

const Hero = () => {
  const experienceYears = getYearsOfExperience()
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const socialLinks = SOCIAL_IDS
    .map((id) => contactLinks.find((item) => item.id === id))
    .filter(Boolean)

  return (
    <section className='relative w-full h-screen mx-auto overflow-hidden'>
      <div
        aria-hidden='true'
        className='pointer-events-none absolute bottom-14 left-1/2 -translate-x-1/2 w-[560px] h-[280px] rounded-full bg-[#915eff]/20 blur-[95px] z-0'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/3 w-[320px] h-[180px] rounded-full bg-[#38bdf8]/10 blur-[90px] z-0'
      />

      <div
        className={`${styles.paddingX} absolute inset-0 top-[105px] sm:top-[115px] max-w-7xl mx-auto flex flex-row items-start gap-5 pointer-events-none z-10`}
      >
        <div className='flex flex-col justify-center items-center mt-5'>
          <div className='w-5 h-5 rounded-full bg-[#915eff]' />
          <div className='w-1 sm:h-80 h-40 violet-gradient' />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className='inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] font-medium tracking-wider uppercase text-[#c4b5fd] bg-[#915eff]/15 border border-[#915eff]/30 px-3 py-1 rounded-full mb-3 overflow-hidden'>
            <span>{experienceYears} Years ·</span>
            <AnimatePresence mode='wait'>
              <motion.span
                key={ROLES[roleIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className='inline-block text-white'
              >
                {ROLES[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className='text-[#915eff]'>Sahil Rajput</span>
          </h1>

          <p className={`${styles.heroSubText} mt-2 text-white-100 max-w-2xl`}>
            Building scalable enterprise APIs with Java, Spring Boot, Hibernate, and cloud tooling.
          </p>

          <div className='mt-6 flex flex-wrap items-center gap-4 pointer-events-auto'>
            <Link
              to='/work'
              className='px-6 py-3 rounded-xl bg-[#915eff] hover:bg-[#7c4dff] text-white font-semibold text-[15px] shadow-md shadow-[#915eff]/30 transition-all duration-200'
            >
              View Experience
            </Link>
            <Link
              to='/contact'
              className='px-6 py-3 rounded-xl bg-tertiary/90 hover:bg-[#1e1845] text-white font-semibold text-[15px] border border-white/15 hover:border-[#915eff]/60 transition-all duration-200'
            >
              Contact Me
            </Link>

            <div className='flex items-center gap-2.5 sm:ml-2'>
              {socialLinks.map((social) =>
                social.id === 'hashnode' ? (
                  <Link
                    key={social.id}
                    to='/blogs'
                    aria-label='Blogs'
                    title='Read My Blogs'
                    className='w-11 h-11 rounded-xl bg-tertiary/90 hover:bg-[#1e1845] border border-white/15 hover:border-[#915eff]/60 text-secondary hover:text-white flex items-center justify-center transition-all duration-200'
                  >
                    <SocialIcon id={social.id} />
                  </Link>
                ) : (
                  <a
                    key={social.id}
                    href={social.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={social.label}
                    title={social.label}
                    className='w-11 h-11 rounded-xl bg-tertiary/90 hover:bg-[#1e1845] border border-white/15 hover:border-[#915eff]/60 text-secondary hover:text-white flex items-center justify-center transition-all duration-200'
                  >
                    <SocialIcon id={social.id} />
                  </a>
                )
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <ComputersCanvas />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className='absolute bottom-6 w-full flex justify-center items-center pointer-events-none select-none z-10'
      >
        <div className='flex items-center gap-2 px-4 py-1.5 rounded-full bg-black-100/70 border border-white/10 text-secondary text-[12px] backdrop-blur-sm'>
          <svg className='w-3.5 h-3.5 text-[#915eff]' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
            <path strokeLinecap='round' strokeLinejoin='round' d='M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5' />
          </svg>
          <span>Drag to rotate 3D desk</span>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
