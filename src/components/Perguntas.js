import React from 'react'
import Question from '../smallComponents/Question'

function Perguntas() {
  return (
    <div className='flex py-14 gap-4 flex-col items-center'>
        <h2 className='text-3xl font-bold '><span className='bg-gradient-to-r from-orange-700 via-orange-400 to-orange-300 bg-clip-text text-transparent'>Perguntas</span> Frequentes</h2>
        <h3 className='text-orange-600 font-semibold mb-12'>VENDA TODO SANTO DIA</h3>
        <Question question={"Qual a forma de pagamento?"} description={"O pagamento é feito dentro da plataforma da KIWIFY e pode ser feita com cartão de crédito em até 9x ou à vista com desconto no PIX."}/>
        <Question question={"O pagamento é seguro?"} description={"Sim, 100% seguro. O pagamento é processado pela Kiwify, uma das maiores e mais seguras plataformas de pagamento do Brasil."}></Question>
        <Question question={"Funciona para mim?"} description={"Este método funciona para qualquer tipo de negócio local ou prestador de serviço que queira atrair mais clientes através da internet, como lojas, restaurantes, advogados, dentistas, estéticas, etc."}></Question>
        <Question question={"Tem garantia?"} description={"Sim! Você tem uma garantia incondicional de 7 dias. Se por qualquer motivo você não gostar do conteúdo ou achar que não é para você, basta pedir o reembolso e devolveremos 100% do seu dinheiro."}></Question>
        <Question question={"Como vou acessar o material?"} description={"O acesso é imediato após a confirmação do pagamento. Você receberá um e-mail com todas as instruções para acessar a área de membros com todo o material disponível."}></Question>
        <a href="https://pay.kiwify.com.br/R3BQCGx
" target="_blank" class="cta-button bg-green-500 hover:bg-green-600 text-white font-bold text-lg py-3 mt-4 px-12 rounded-lg shadow-lg">
                    GARANTIR MINHA VAGA AGORA
                </a>
    </div>
  )
}

export default Perguntas