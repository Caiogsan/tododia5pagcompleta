import React from 'react'

function Step({title, subtitle, number}) {
  return (
    <div className='w-68 gap-3 flex flex-col items-center text-center'>
        <div className='bg-[#ED5829] flex justify-center items-center text-white text-2xl font-bold h-16 w-16 rounded-full'>
            <p>{number}</p>
        </div>
        <h3 className='font-bold text-lg'>{title}</h3>
        <p className='w-72 text-sm'>{subtitle}</p>
    </div>
  )
}

export default Step