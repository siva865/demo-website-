const Campus = () => {
  return (
    <section
      className='relative min-h-[500px] flex items-center justify-center bg-cover bg-center bg-fixed'
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1562774053-701939374585?w=1600&q=80')",
      }}
    >
      {/* Dark overlay */}
      <div className='absolute inset-0 bg-blue-950/70' />

      {/* Content */}
      <div className='relative z-10 text-center text-white px-6 max-w-3xl mx-auto'>
        <span className='inline-block bg-blue-500/20 border border-blue-400/40 text-blue-200 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6'>
          Campus Life
        </span>

        <h2 className='text-4xl md:text-5xl font-extrabold leading-tight mb-6'>
          Modern Smart Campus
        </h2>

        <p className='text-blue-100 text-lg leading-relaxed max-w-xl mx-auto mb-8'>
          Experience innovation-driven education with modern infrastructure,
          smart classrooms and vibrant student life.
        </p>

        <button className='bg-white text-blue-800 font-semibold px-8 py-3 rounded-xl hover:bg-blue-50 active:scale-95 transition-all duration-200 shadow-md cursor-pointer'>
          Take a Virtual Tour
        </button>
      </div>
    </section>
  )
}

export default Campus