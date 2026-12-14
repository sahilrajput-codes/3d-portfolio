import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { styles } from '../style'
import { contactLinks } from '../constants/constants'

const FOOTER_SOCIAL_IDS = ['github', 'linkedin', 'hashnode']

const Footer = () => {
  const { pathname } = useLocation()

  if (pathname === '/') return null

  const currentYear = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
  }).format(new Date())

  const socials = FOOTER_SOCIAL_IDS
    .map((id) => contactLinks.find((item) => item.id === id))
    .filter(Boolean)

  return (
    <footer className={`${styles.paddingX} w-full border-t border-white/10 bg-primary/80 backdrop-blur-md py-6 mt-8`}>
      <div className='max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-secondary'>
        <p className='text-center sm:text-left'>
          © {currentYear} <span className='text-white font-medium'>Sahil Rajput</span> · Java Backend Developer
        </p>

        <div className='flex flex-wrap items-center justify-center gap-5'>
          {socials.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target='_blank'
              rel='noopener noreferrer'
              className='hover:text-[#915eff] transition-colors'
            >
              {item.label}
            </a>
          ))}
          <Link to='/contact' className='hover:text-[#915eff] transition-colors'>
            Contact
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
