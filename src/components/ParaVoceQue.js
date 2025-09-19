import React from 'react'
import MotivosParaVoce from '../smallComponents/MotivosParaVoce'
import desafio from "../img/sucesso.avif"

function ParaVoceQue() {
  return (
    <div className='text-center flex flex-col py-20 items-center'>
        <h1 className='text-3xl font-bold pb-12'>O <span className='bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 bg-clip-text text-transparent'>5 Clientes por Dia</span> é para você que:</h1>
        <div className='flex w-full justify-center'>
            <div className='w-[50%] flex justify-center'>
                <img src={desafio} />
            </div>
            <div className='w-[50%] flex flex-col gap-3'>
                <MotivosParaVoce description={"Está cansado de ouvir cliente falar que está dando uma olhadinha"}/>
                <MotivosParaVoce description={"Está se sentindo um fracassado com seu resultado"}/>
                <MotivosParaVoce description={"Está com medo de ter que fechar seu negócio por falta de clientes"}/>
                <MotivosParaVoce description={"Não consegue vender para clientes novos"}/>
                <MotivosParaVoce description={"Acredita que não tem solução para sua empresa"}/>
                <MotivosParaVoce description={"Está devendo e não sabe como vai pagar suas dívidas"}/>
                <MotivosParaVoce description={"Tem vergonha da sua família saber da verdade"}/>
                <MotivosParaVoce description={"Investiu dinheiro no negócio e vê que está perdendo tudo"}/>
            </div>
        </div>
        
    </div>
  )
}

export default ParaVoceQue