import React from 'react'

function EntendeuCard({icon, title, cost}) {
  return (
    <div className='flex shadow-md flex-col items-center bg-white w-60 text-center rounded-md h-40 justify-center gap-2 p-4'>
        {icon}
        <p className='font-semibold'>{title}</p>
        <p className='text-gray-600 font-semibold line-through'>{cost}</p>
    </div>
  )
}

export default EntendeuCard