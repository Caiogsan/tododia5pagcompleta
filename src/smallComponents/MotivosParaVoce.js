import React from 'react'
import { FaCheckCircle } from "react-icons/fa";

function MotivosParaVoce({description}) {
  return (
    <div className='flex bg-orange-600 justify-end rounded-md  w-[550px]'>
        <div className='bg-white flex items-center py-4 gap-4 pl-4 rounded-md w-[547px]'>
            <FaCheckCircle className='text-orange-600'/>
            <p>{description}</p>
        </div>
    </div>
  )
}

export default MotivosParaVoce