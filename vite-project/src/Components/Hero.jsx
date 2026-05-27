import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <section className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center px-6 py-20'>
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className='max-w-3xl text-center'
      >
        <h1 className='text-5xl md:text-6xl font-extrabold text-gray-800 leading-tight mb-6'>
          Build Your Future With
          <span className='text-blue-700 block mt-1'> Sunrise Intermediate College</span>
        </h1>

        <p className='text-lg md:text-xl text-gray-500 leading-relaxed mb-10 max-w-2xl mx-auto'>
          Premium education experience with smart classrooms,
          expert faculty, modern campus life, and career-focused learning.
        </p>

        <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
          <button className='bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold text-base hover:bg-blue-800 active:scale-95 transition-all duration-200 shadow-md w-full sm:w-auto cursor-pointer'>
            Explore Programs
          </button>
          <button className='border-2 border-blue-700 text-blue-700 px-8 py-3 rounded-xl font-semibold text-base hover:bg-blue-50 active:scale-95 transition-all duration-200 w-full sm:w-auto cursor-pointer'>
            Admissions Open
          </button>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero