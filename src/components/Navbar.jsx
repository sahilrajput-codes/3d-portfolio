import React, { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { styles } from "../style"
import { navLinks, pageTitles } from "../constants/constants"
import { menu, close } from "../assets"

const Navbar = () => {
  const { pathname } = useLocation();
  const [toggle, setToggle] = React.useState(true);

  useEffect(() => {
    document.title = pageTitles[pathname] || pageTitles["/"];
    setToggle(true);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <nav className={`${styles.paddingX} w-full items-center py-4 fixed top-0 z-20 bg-primary/80 backdrop-blur-md border-b border-white/10 transition-colors duration-200`}>
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
        <Link to="/" aria-label="Sahil Rajput — Home" className='flex items-center gap-2.5 group' onClick={() => {
          window.scrollTo(0, 0);
        }}>
          <img src="/logo.svg" alt="SR" className='w-8 h-8 object-contain group-hover:scale-105 transition-transform' />
          <p className='hidden sm:flex text-white text-[18px] font-bold cursor-pointer tracking-tight'>
            Sahil Rajput
          </p>
        </Link>

        <ul className='list-none hidden sm:flex flex-row gap-9'>
          {navLinks.map((link) => {
            const isActive = pathname === link.id;
            return (
              <li
                className={`${isActive ? "text-white" : "text-secondary"
                  } relative hover:text-white text-[16px] font-medium cursor-pointer transition-colors`}
                key={link.id}
              >
                <Link to={link.id} className='py-1 block'>
                  {link.title}
                </Link>
                {isActive && (
                  <span className='absolute -bottom-1 left-0 w-full h-[2px] rounded-full bg-[#915eff]' />
                )}
              </li>
            );
          })}
        </ul>

        <div className='sm:hidden flex flex-1 justify-end items-center'>
          <button
            type='button'
            aria-label={toggle ? 'Open navigation menu' : 'Close navigation menu'}
            aria-expanded={!toggle}
            onClick={() => setToggle(!toggle)}
            className='p-2 rounded-xl bg-tertiary/80 border border-white/10 hover:border-[#915eff]/50 transition-colors'
          >
            <img src={toggle ? menu : close} alt='' className='w-[22px] h-[22px] object-contain' />
          </button>

          <div
            className={`${
              toggle ? 'hidden' : 'flex'
            } p-3 bg-tertiary/95 backdrop-blur-md border border-white/15 shadow-card absolute top-[72px] right-4 min-w-[180px] z-20 rounded-2xl`}
          >
            <ul className='list-none flex flex-col gap-1.5 w-full'>
              {navLinks.map((link) => {
                const isActive = pathname === link.id;
                return (
                  <li key={link.id} className='w-full'>
                    <Link
                      to={link.id}
                      onClick={() => setToggle(true)}
                      className={`block w-full px-3.5 py-2 rounded-xl font-poppins font-medium text-[15px] transition-colors ${
                        isActive
                          ? 'bg-[#915eff]/20 text-white border border-[#915eff]/40'
                          : 'text-secondary hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {link.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar