import { FaGraduationCap, FaInstagram, FaTwitter, FaYoutube, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

const navLinks = ['Home', 'Programs', 'Campus', 'Admissions', 'Contact']
const socials = [
  { icon: <FaInstagram />, href: '#' },
  { icon: <FaTwitter />,   href: '#' },
  { icon: <FaYoutube />,   href: '#' },
]

const Footer = () => {
  return (
    <footer className='bg-gray-900 text-gray-300'>

      {/* Main footer grid */}
      <div className='max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12'>

        {/* Brand */}
        <div className='flex flex-col gap-4'>
          <div className='flex items-center gap-3'>
            <FaGraduationCap className='text-blue-400 text-3xl' />
            <h2 className='text-white text-xl font-bold tracking-tight'>Sunrise College</h2>
          </div>
          <p className='text-gray-400 text-sm leading-relaxed max-w-xs'>
            Empowering students with quality intermediate education and career-focused learning since 2005.
          </p>
          {/* Socials */}
          <div className='flex items-center gap-3 mt-2'>
            {socials.map(({ icon, href }, i) => (
              <a
                key={i}
                href={href}
                className='w-9 h-9 bg-gray-800 hover:bg-blue-600 text-gray-400 hover:text-white rounded-lg flex items-center justify-center text-sm transition-all duration-200'
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className='flex flex-col gap-4'>
          <h3 className='text-white font-semibold text-base uppercase tracking-widest'>Quick Links</h3>
          <ul className='flex flex-col gap-2'>
            {navLinks.map((link) => (
              <li key={link}>
                <a href='#' className='text-gray-400 hover:text-blue-400 text-sm transition-colors duration-200'>
                  → {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className='flex flex-col gap-4'>
          <h3 className='text-white font-semibold text-base uppercase tracking-widest'>Contact Us</h3>
          <ul className='flex flex-col gap-3 text-sm text-gray-400'>
            <li className='flex items-start gap-3'>
              <FaMapMarkerAlt className='text-blue-400 mt-0.5 shrink-0' />
              <span>123 College Road, Hyderabad, Telangana - 500001</span>
            </li>
            <li className='flex items-center gap-3'>
              <FaPhone className='text-blue-400 shrink-0' />
              <span>+91 98765 43210</span>
            </li>
            <li className='flex items-center gap-3'>
              <FaEnvelope className='text-blue-400 shrink-0' />
              <span>info@sunrisecollege.edu.in</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className='border-t border-gray-800'>
        <div className='max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500'>
          <p>© 2026 Sunrise Intermediate College. All Rights Reserved.</p>
          <p className='hover:text-gray-300 transition-colors duration-200 cursor-pointer'>Privacy Policy · Terms of Use</p>
        </div>
      </div>

    </footer>
  )
}

export default Footer