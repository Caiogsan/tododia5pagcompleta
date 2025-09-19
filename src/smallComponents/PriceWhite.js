import React from 'react'
import { FaShieldAlt, FaUndo } from "react-icons/fa";

function PriceWhite() {
  return (
     <div className='flex flex-col text-center shadow-lg  bg-white border-4 border-orange-600 font-semibold py-10 w-[36%] gap-3 rounded-lg text-black items-center'>
                <h4 className='text-lg'>Não espere mais! Garanta seu acesso por</h4>
                <h2 className='text-6xl text-orange-600 font-bold'>9x de R$ 8,80</h2>
                <h4 className='text-md'>ou R$ 67,00 à vista</h4>
                <p className='bg-orange-600 text-white py-1 rounded-full px-4'>ACESSO VITALÍCIO</p>
                <p className='text-xs font-normal'>Você só paga uma vez esse valor</p>
                <div class="mt-4 flex flex-col sm:flex-row justify-center gap-4">
                    <a href="https://pay.kiwify.com.br/R3BQCGx
    " target="_blank" class="bg-green-500 hover:bg-green-600 duration-300 text-white font-bold text-lg py-3 px-20 rounded-lg shadow-xl flex-1 max-w-md mx-auto">
                        QUERO CLIENTES NOVOS
                    </a>
                </div>
                <div className='flex gap-8 text-gray-600 text-xs'>
                    <div className='flex items-center gap-2'>
                        <FaShieldAlt className='text-green-600'/>
                        <p>Compra 100% Segura</p>
                    </div>
                    <div className='flex items-center gap-2'>
                        <FaUndo className='text-green-600'/>
                        <p>Garantia de 7 dias</p>
                    </div>
                </div>
                 
            </div>
  )
}

export default PriceWhite