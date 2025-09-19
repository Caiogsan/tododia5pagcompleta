import React from 'react'
import { FaRegCheckCircle } from 'react-icons/fa'
import { FaStar } from "react-icons/fa";

function Bonus({beneficio}) {
    return (
        <div className='flex items-center bg-yellow-100 rounded-md py-4 px-4 gap-3 w-[400px]'>
            <FaStar className='text-yellow-400 '/>
            <p className=''>{beneficio}</p>
        </div>
    )
}

export default Bonus