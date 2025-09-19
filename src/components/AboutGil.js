import React from 'react'
import gil from "../img/gil-sobre.avif"

function AboutGil() {
    return (
        <div className='bg-[#1F2937] flex text-white gap-20 py-12 items-center'>
            <div className='w-[50%] h-[300px] flex justify-end'><img src={gil} className='object-cover' width={300}/></div>
            <div className='w-[50%]'>
                <div className='w-[60%]'>
                    <h2 className='bg-gradient-to-r text-3xl font-bold from-orange-700 via-orange-200 to-orange-300 bg-clip-text text-transparent'>Gil Celidonio</h2>
                    <h3 className='text-orange-700 font-bold mb-4'>é o criador do Desafio 5 Clientes por Dia</h3>
                    <p className='mb-10'>Minhas campanhas de anúncios e consultorias já resgataram mais de 1400 empresas do fundo do poço. Poder saber que todos os dias o whatsapp vai chamar com novos clientes é LIBERTADOR. Já ajudei muita gente e agora irei ajudar você a desfrutar de paz e prosperidade com o que você já tem, que é a sua empresa.</p>
                    <div className='flex gap-8 text-sm'>
                        <p>+1400 empresas ajudadas</p>
                        <p>Especialista em Marketing Digital</p>
                    </div>
                    <p className='text-sm mt-4'>+10 anos de experiência</p>
                </div>
            </div>
        </div>
    )
}

export default AboutGil