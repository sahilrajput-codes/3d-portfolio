import React from 'react'
import { Link } from 'react-router-dom'
import Tilt from 'react-parallax-tilt'
import { motion } from 'framer-motion'

import { styles } from '../style'
import { aboutContent, services } from '../constants/constants'
import { fadeIn, textVariant } from '../utils/motion'
import { SectionWrapper } from '../hoc'

const ServiceCard = ({ index, title, description, icon }) => {
  return (
    <motion.div variants={fadeIn('up', 'spring', 0.15 * index, 0.6)} className='h-full'>
      <Tilt
        tiltMaxAngleX={15}
        tiltMaxAngleY={15}
        scale={1.03}
        transitionSpeed={400}
        className='h-full'
      >
        <div className='w-full h-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'>
          <div className='bg-tertiary hover:bg-[#1e1845] transition-colors duration-200 rounded-[20px] py-7 px-6 min-h-[240px] h-full flex justify-center items-center flex-col gap-4 text-center group'>
            <div className='w-16 h-16 rounded-2xl bg-black-100/70 group-hover:bg-[#915eff]/15 group-hover:shadow-[0_0_20px_rgba(145,94,255,0.28)] flex items-center justify-center p-3 transition-all duration-200'>
              <img src={icon} alt={title} className='w-full h-full object-contain' />
            </div>
            <div>
              <h3 className='text-white text-[19px] font-bold group-hover:text-[#915eff] transition-colors'>
                {title}
              </h3>
              {description && (
                <p className='mt-2 text-secondary text-[13px] leading-[20px]'>
                  {description}
                </p>
              )}
            </div>
          </div>
        </div>
      </Tilt>
    </motion.div>
  )
}

const About = () => {
  return (
    <React.Fragment>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText}`}>
          {aboutContent.subtitle}
        </p>
        <h2 className={`${styles.sectionHeadText}`}>
          {aboutContent.title}
        </h2>
      </motion.div>

      <div className='mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start'>
        {/* Left Column: Bio, Highlights, Beyond Coding, Quick Links */}
        <motion.div variants={fadeIn('', '', 0.15, 0.8)} className='lg:col-span-6 flex flex-col gap-6'>
          <div className='flex flex-col gap-4'>
            {aboutContent.bio.map((paragraph, idx) => (
              <p key={idx} className='text-secondary text-[16px] leading-[28px]'>
                {paragraph}
              </p>
            ))}
          </div>

          {/* Highlights / Stats Strip */}
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-3'>
            {aboutContent.highlights.map((item) => (
              <div
                key={item.label}
                className='bg-tertiary border border-white/10 hover:border-[#915eff]/50 hover:bg-[#1e1845] transition-colors duration-200 rounded-xl px-4 py-3.5'
              >
                <p className='text-white font-bold text-[17px]'>{item.value}</p>
                <p className='text-secondary text-[12px] mt-0.5'>{item.label}</p>
              </div>
            ))}
          </div>

          {/* Beyond Coding Interests */}
          <div>
            <p className='text-white text-[14px] font-semibold uppercase tracking-wider mb-3'>
              {aboutContent.interestsTitle}
            </p>
            <div className='flex flex-col gap-2.5'>
              {aboutContent.interests.map((interest) => (
                <div
                  key={interest.id}
                  className='bg-tertiary/80 border border-white/10 hover:border-[#915eff]/50 hover:bg-[#1e1845] transition-colors duration-200 rounded-xl px-4 py-3 text-[14px] leading-[22px] text-secondary'
                >
                  <span className='text-white font-semibold'>{interest.title}: </span>
                  {interest.description}
                  {interest.href && interest.linkText && (
                    <>
                      {' '}
                      <a
                        href={interest.href}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='text-[#915eff] hover:text-[#c4b5fd] font-medium underline underline-offset-4 transition-colors'
                      >
                        {interest.linkText} ↗
                      </a>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Subtle Action Links */}
          <div className='flex flex-wrap items-center gap-5 pt-1'>
            {aboutContent.ctaLinks.map((cta) => (
              <Link
                key={cta.to}
                to={cta.to}
                className='inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#c4b5fd] hover:text-[#915eff] transition-colors group'
              >
                <span>{cta.label}</span>
                <span className='group-hover:translate-x-1 transition-transform'>→</span>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Right Column: 2x2 Service Cards Grid */}
        <div className='lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6'>
          {services.map((service, index) => (
            <ServiceCard key={service.title} index={index} {...service} />
          ))}
        </div>
      </div>
    </React.Fragment>
  )
}

export default SectionWrapper(About, 'about')
