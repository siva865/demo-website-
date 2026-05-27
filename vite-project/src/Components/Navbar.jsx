import { useState } from 'react'
import { FaGraduationCap } from 'react-icons/fa'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = ['Home', 'Programs', 'Campus', 'Admissions', 'Contact']

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <nav className='flex items-center justify-between px-6 md:px-10 py-4 bg-white shadow-md sticky top-0 z-50'>

        {/* Logo */}
        <div className='flex items-center gap-3'>
          <FaGraduationCap className='text-blue-700 text-3xl' />
          <h2 className='text-xl font-bold text-gray-800 tracking-tight'>Sunrise College</h2>
        </div>

        {/* Desktop Nav Links */}
        <ul className='hidden md:flex items-center gap-8 list-none m-0 p-0'>
          {navItems.map((item) => (
            <li
              key={item}
              className='text-gray-600 font-medium cursor-pointer hover:text-blue-700 transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-blue-700 after:transition-all after:duration-300 hover:after:w-full'
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Desktop Button */}
        <button className='hidden md:block bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-800 active:scale-95 transition-all duration-200 shadow-sm cursor-pointer'>
          Apply Now
        </button>

        {/* Hamburger - Mobile only */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className='md:hidden flex flex-col justify-center items-center gap-[5px] w-9 h-9 cursor-pointer'
          aria-label='Toggle menu'
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
            className='block w-6 h-0.5 bg-gray-700 rounded-full origin-center'
          />
          <motion.span
            animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.2 }}
            className='block w-6 h-0.5 bg-gray-700 rounded-full'
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
            className='block w-6 h-0.5 bg-gray-700 rounded-full origin-center'
          />
        </button>

      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key='backdrop'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className='fixed inset-0 bg-black/30 z-40 md:hidden'
            />

            {/* Slide-down Menu */}
            <motion.div
              key='mobile-menu'
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className='fixed top-[68px] left-0 right-0 z-50 md:hidden bg-white shadow-xl rounded-b-2xl px-6 py-6 mx-3'
            >
              <ul className='flex flex-col gap-1 mb-6'>
                {navItems.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07, duration: 0.3 }}
                    onClick={() => setMenuOpen(false)}
                    className='text-gray-700 font-medium text-base px-3 py-3 rounded-xl hover:bg-blue-50 hover:text-blue-700 cursor-pointer transition-all duration-200'
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>

              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.3 }}
                className='w-full bg-blue-700 text-white py-3 rounded-xl font-semibold hover:bg-blue-800 active:scale-95 transition-all duration-200 cursor-pointer'
              >
                Apply Now
              </motion.button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar