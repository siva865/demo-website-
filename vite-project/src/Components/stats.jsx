const stats = [
  { value: '98%', label: 'Results' },
  { value: '25+', label: 'Expert Faculty' },
  { value: '5K+', label: 'Students' },
]

const Stats = () => {
  return (
    <section className='bg-blue-700 py-16 px-6'>
      <div className='max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10 text-center text-white'>
        {stats.map(({ value, label }) => (
          <div
            key={label}
            className='flex flex-col items-center gap-2 group'
          >
            <h1 className='text-5xl font-extrabold tracking-tight group-hover:scale-110 transition-transform duration-300'>
              {value}
            </h1>
            <div className='w-10 h-0.5 bg-blue-300 rounded-full mb-1' />
            <p className='text-blue-100 text-base font-medium uppercase tracking-widest'>
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats