import React from 'react'
import ItensRecebe from '../smallComponents/ItensRecebe'
import { FaBook } from "react-icons/fa";
import Bonus from '../smallComponents/Bonus';
import { FaGift } from "react-icons/fa6";
import { IoIosArrowDown } from 'react-icons/io';

function Recebe() {
    return (
        <div className='flex py-20 flex-col bg-gray-200 items-center'>
            <h1 className='text-3xl font-bold mb-12'>Tudo o que você <span className='bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 bg-clip-text text-transparent'>recebe agora</span>:</h1>
            <div className='flex gap-10 w-full justify-center'>
                <div className='w-[30%] flex flex-col items-start'>
                    <div className='flex items-center gap-2'>
                        <FaBook className='text-orange-600 text-xl' />
                        <h3 className='text-lg font-bold'>Conteúdo Principal</h3>
                    </div>
                    <div className='flex flex-col gap-4 pt-4'>
                        <ItensRecebe beneficio={"Checklist para aparecer no ChatGPT"}></ItensRecebe>
                        <ItensRecebe beneficio={"Passo a passo para configurar o seu Perfil no Google"}></ItensRecebe>
                        <ItensRecebe beneficio={"Treinamento completo de Google Ads para Maps"}></ItensRecebe>
                        <ItensRecebe beneficio={"Passo a passo para aparecer de graça no Google"}></ItensRecebe>
                        <ItensRecebe beneficio={"Grupo de suporte com o Gil Celidonio"}></ItensRecebe>
                    </div>
                </div>
                <div className='w-[30%] bg-white p-8 rounded-md'>
                    <div className='flex items-center mb-8 gap-2'>
                        <FaGift className='text-yellow-500 text-lg'></FaGift>
                        <h1 className='text-orange-600 font-bold text-lg'>Bônus exclusivos</h1>
                    </div>
                    <div className='flex flex-col gap-6'>
                        <Bonus beneficio={"Mais de 30 modelos prontos de sites"}></Bonus>
                        <Bonus beneficio={"Passo a passo das vendas pelo Whats"}></Bonus>
                        <Bonus beneficio={"Setup gratuito na plataforma CINNDI"}></Bonus>
                        <Bonus beneficio={"Lista completa de palavras-chave"}></Bonus>
                    </div>
                </div>
                
            </div>
            <IoIosArrowDown className="text-4xl mt-10 text-orange-600 animate-floaty" />
        </div>
    )
}

export default Recebe