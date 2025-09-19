import React from 'react'
import { IoIosArrowDown } from 'react-icons/io'

function Averdade() {
    return (
        <div className='text-black my-12 flex flex-col items-center text-center'>
            <div className='w-[50%] flex flex-col gap-4'>
                <h2 className='text-3xl font-bold'>Me responda <span className='bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 bg-clip-text text-transparent'>a verdade!</span></h2>
                <p className='text-gray-800 text-lg font-semibold'>Sua empresa chegou onde chegou porque <span className='text-gray-900 font-bold'>você não acompanhou as mudanças do mercado</span> e agora não sabe como sair desse buraco.</p>
                <p className='text-2xl font-bold bg-yellow-200 px-8 text-orange-600 py-10'>Quantas vendas para clientes novos você fez hoje? Não seria libertador ter 5 clientes novos te chamando amanhã?</p>
            </div>
            <IoIosArrowDown className="text-4xl mt-10 text-orange-600 animate-floaty"/>
        </div>
    )
}

export default Averdade