import { FaLaptopCode, FaFlask, FaBookOpen } from 'react-icons/fa'

const programs = [
  {
    icon: <FaLaptopCode className='text-blue-700 text-4xl' />,
    title: 'MPC',
    desc: 'Advanced Mathematics and Technology focused education.',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
  },
  {
    icon: <FaFlask className='text-emerald-600 text-4xl' />,
    title: 'BiPC',
    desc: 'Medical and life science preparation with practical labs.',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
  },
  {
    icon: <FaBookOpen className='text-amber-600 text-4xl' />,
    title: 'CEC',
    desc: 'Business, commerce, economics and leadership programs.',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
  },
]

const Programs = () => {
  return (
    <section className='py-20 px-6 bg-white'>
      <h2 className='text-4xl font-extrabold text-center text-gray-800 mb-4'>
        Our Intermediate Programs
      </h2>
      <p className='text-center text-gray-400 mb-14 text-base max-w-xl mx-auto'>
        Choose the stream that shapes your career path
      </p>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto'>
        {programs.map(({ icon, title, desc, bg, border }) => (
          <div
            key={title}
            className={`${bg} ${border} border rounded-2xl p-8 flex flex-col items-center text-center gap-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer`}
          >
            <div className={`p-4 bg-white rounded-xl shadow-sm border ${border}`}>
              {icon}
            </div>
            <h3 className='text-2xl font-bold text-gray-800'>{title}</h3>
            <p className='text-gray-500 text-sm leading-relaxed'>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Programs