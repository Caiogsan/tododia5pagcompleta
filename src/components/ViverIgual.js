import React from 'react'
import { IoIosArrowDown } from 'react-icons/io'

function ViverIgual() {
    return (
        <div className='flex flex-col text-white gap-2 py-20 bg-[#ED5829] items-center'>
            <div className='max-w-[45%] text-center flex flex-col items-center'>
                <h1 className='text-4xl mb-4 font-bold'>VIVER DA MESMA FORMA APENAS SENTINDO CULPA <span className='underline'>NÃO RESOLVE</span>.</h1>
                <h2 className='font-semibold text-2xl'>A culpa não é sua, você só não sabe como atrair clientes novos todos os dias.</h2>
                <div className="bg-[#E85E2C] mt-8 text-white text-center rounded-xl border-4 border-dashed border-white px-6 py-12">
                    <h3 className="text-2xl font-extrabold">ATENÇÃO: ENTENDA DE UMA VEZ.</h3>
                    <p className="mt-2">
                        Sua empresa só está assim porque você está esperando clientes caírem do céu
                        e acredita que já tentou de tudo. <u>Acredite, porque tem solução.</u>
                    </p>
                </div>

                <IoIosArrowDown className="text-4xl mt-10 text-white animate-floaty" />

            </div>

        </div>
    )
}

export default ViverIgual