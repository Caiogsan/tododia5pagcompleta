import React from 'react'
import Step from '../smallComponents/Step'

function Passos() {
  return (
    <div className='flex my-16 flex-col items-center justify-center'>
        <h1 className='text-4xl mb-20 font-semibold'>São apenas <span className='bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 bg-clip-text text-transparent'>3 passos</span> para vender todos os dias.</h1>
       <div className='flex gap-32'>
         <Step number={"1"} title={"DESCUBRA AONDE ESTÁ O SEU CLIENTE"} subtitle={"Apareça para ele quando ele estiver pronto para comprar."}></Step>
         <Step number={"2"} title={"APAREÇA PARA ELE"} subtitle={"Seja a primeira opção quando ele pesquisar no Google."}></Step>
         <Step number={"3"} title={"VENDA PELO WHATSAPP"} subtitle={"Atenda seu WhatsApp e converta o cliente que chegou."}></Step>
       </div>
    </div>
  )
}

export default Passos