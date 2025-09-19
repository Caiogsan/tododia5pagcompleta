import React from 'react'
import { IoStarSharp } from 'react-icons/io5'

function StarsNota() {
  return (
    <div className="flex items-center text-yellow-400 text-sm w-full">
                        <IoStarSharp></IoStarSharp>
                        <IoStarSharp></IoStarSharp>
                        <IoStarSharp></IoStarSharp>
                        <IoStarSharp></IoStarSharp>
                        <IoStarSharp></IoStarSharp>
                        <span className="pl-2 text-black text-end">5.0</span>
                        
                    </div>
  )
}

export default StarsNota