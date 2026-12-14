import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { styles } from "../style"
import { navLinks } from "../constants/constants"
import { menu, close } from "../assets"

const Navbar = () => {
  const { pathname } = useLocation();
  const [toggle, setToggle] = React.useState(true);

  return (
    <nav className={`${styles.paddingX} w-full items-center py-5 fixed top-0 z-20 bg-primary`}>
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
        <Link to="/" className='flex items-center gap-2' onClick={() => {
          window.scrollTo(0, 0);
        }}>
          <p className='text-white text-[18px] font-bold cursor-pointer flex'>
            Sahil Rajput
          </p>
        </Link>

        <ul className='list-none hidden sm:flex flex-row gap-10'>
          {navLinks.map((link) => (
            <li
              className={`${pathname === link.id ? "text-white" : "text-secondary"
                } hover:text-white text-[18px] font-medium cursor-pointer transition-colors`}
              key={link.id}
            >
              <Link to={link.id}>{link.title}</Link>
            </li>
          ))}
        </ul>

        <div className='sm:hidden flex flex-1 justify-end items-center'>
          <img src={toggle ? menu : close} alt="menu" className="w-[28px] h-[28px] object-contain cursor-pointer" onClick={() => setToggle(!toggle)} />
          <div className={`${toggle ? 'hidden' : 'flex'} p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl`}>
            <ul className='list-none flex justify-end items-start flex-col gap-4'>
              {navLinks.map((link) => (
                <li
                  className={`${pathname === link.id ? "text-white" : "text-secondary"
                    } font-poppins font-medium cursor-pointer text-[15px]`}
                  key={link.id}
                  onClick={() => setToggle(true)}
                >
                  <Link to={link.id}>{link.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar