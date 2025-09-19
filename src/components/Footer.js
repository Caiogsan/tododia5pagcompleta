import React from 'react'
import logo from "../img/logo.avif"
function Footer() {
  return (
    <div className='flex py-8 bg-[#1F2937] flex-col items-center'>
        <div className='max-w-[80%] gap-2 flex flex-col items-center text-center text-gray-300 text-sm'>
            <img width={150} src={logo}/>
        <h3 className='font-semibold'>TEM DÚVIDAS? ENTRE EM CONTATO:</h3>
        <p className='text-xs mb-2'>contato@creisconsultoria.com</p>
        <p className='text-xs'>Creis Consultoria LTDA - CNPJ 37.359.012/0001-17</p>
        <p className='text-xs text-gray-400'>Este site não é afiliado ao Facebook, Instagram, Google ou a qualquer entidade ligada a essas empresas. Depois que você sair do nosso site, a responsabilidade não é nossa e sim do site que você acessar. Todo o conteúdo e responsabilidade são por conta da Creis Consultoria.</p>
        <p className='text-xs mt-2'>© 2025 Desafio 5 Clientes por Dia. Todos os direitos reservados.</p>
        </div>
    </div>
  )
}

export default Footer