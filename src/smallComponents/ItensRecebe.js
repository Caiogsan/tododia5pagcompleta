import React from 'react'
import { FaRegCheckCircle } from "react-icons/fa";

function ItensRecebe({beneficio}) {
  return (
    <div className='flex items-center bg-white rounded-md py-6 px-4 gap-3 w-[480px]'>
        <FaRegCheckCircle className='text-green-600'/>
        <p className=''>{beneficio}</p>
    </div>
  )
}

export default ItensRecebe