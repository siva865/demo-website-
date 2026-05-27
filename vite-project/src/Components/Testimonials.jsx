import { FaQuoteLeft } from 'react-icons/fa'

const testimonials = [
  {
    quote: 'Amazing faculty and premium campus atmosphere.',
    name: 'Rahul',
    stream: 'MPC Student',
    initials: 'R',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    quote: 'Best intermediate college experience with modern learning.',
    name: 'Sneha',
    stream: 'BiPC Student',
    initials: 'S',
    color: 'bg-emerald-100 text-emerald-700',
  },
]

const Testimonials = () => {
  return (
    <section className='py-20 px-6 bg-gray-50'>
      <h2 className='text-4xl font-extrabold text-center text-gray-800 mb-4'>
        Student Reviews
      </h2>
      <p className='text-center text-gray-400 text-base mb-14 max-w-xl mx-auto'>
        Hear from our students about their journey at Sunrise College
      </p>

      <div className='grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto'>
        {testimonials.map(({ quote, name, stream, initials, color }) => (
          <div
            key={name}
            className='bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col gap-6'
          >
            {/* Quote icon */}
            <FaQuoteLeft className='text-blue-200 text-3xl' />

            {/* Review text */}
            <p className='text-gray-600 text-base leading-relaxed italic flex-1'>
              "{quote}"
            </p>

            {/* Divider */}
            <div className='w-full h-px bg-gray-100' />

            {/* Student info */}
            <div className='flex items-center gap-4'>
              <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm ${color}`}>
                {initials}
              </div>
              <div>
                <h4 className='text-gray-800 font-semibold text-sm'>{name}</h4>
                <p className='text-gray-400 text-xs'>{stream}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials