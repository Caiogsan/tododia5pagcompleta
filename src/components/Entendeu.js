import React from 'react'
import { FiTarget } from "react-icons/fi";
import { FaHeadset, FaFileCode, FaGoogle, FaStore, FaKey, FaRocket } from "react-icons/fa";
import EntendeuCard from '../smallComponents/EntendeuCard'

function Entendeu() {
  return (
    <div className='flex py-12 bg-gray-200 text-center flex-col items-center'>
        <h2 className='text-3xl font-bold'>Veja se você entendeu <span className='bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 bg-clip-text text-transparent'>tudo</span> o que está aqui:</h2>
        <div className='flex flex-col gap-4'>
            <div className='flex gap-10 pt-12'>
            <EntendeuCard title={"Uma solução para atrair clientes"} cost={"R$ 500,00"} icon={<FiTarget className='text-orange-600 text-3xl'/>}/>
            <EntendeuCard title={"Suporte exclusivo com o Gil Celidonio"} cost={"R$ 500,00"} icon={<FaHeadset className='text-orange-600 text-3xl'/>}/>
            <EntendeuCard title={"Modelos de sites prontos para usar"} cost={"R$ 250,00"} icon={<FaFileCode className='text-orange-600 text-3xl'/>}/>
        </div>
        <div className='flex gap-10'>
            <EntendeuCard title={"Passo a passo de anúncio no Google Ads"} cost={"R$ 197,00"} icon={<FaGoogle className='text-orange-600 text-3xl'/>}/>
            <EntendeuCard title={"Configuração do Google Meu Negócio"} cost={"R$ 197,00"} icon={<FaStore className='text-orange-600 text-3xl'/>}/>
            <EntendeuCard title={"Lista de palavra-chave para seu segmento"} cost={"R$ 150,00"} icon={<FaKey className='text-orange-600 text-3xl'/>}/>
        </div>
        <EntendeuCard title={"Setup completo da plataforma CINNDI"} cost={"R$ 300,00"} icon={<FaRocket className='text-orange-600 text-3xl' />}></EntendeuCard>
        <h3 className='mt-12 text-xl text-gray-600 font-semibold'><span className='font-bold text-black'>Valor total:</span> <span className='line-through'>R$ 2.094,00</span></h3>
        <h2 className='text-3xl font-bold text-orange-600'>Seu investimento: R$ 67,00</h2>
        </div>
        <div></div>
    </div>
  )
}

export default Entendeu