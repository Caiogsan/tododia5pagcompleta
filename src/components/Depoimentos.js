
import Depoimento from "../smallComponents/Depoimento"
import dep1 from "../img/depoimento01.mp4"
import dep2 from "../img/depoimento02.mp4"

function Depoimentos(){

 
    return (
        <div className="flex flex-col items-center justify-center pt-20">
            
            <div className="flex flex-col items-center gap-2">
                <h2 className="text-2xl font-bold">Resultados reais de empreendedores que transformaram seus negócios</h2>
                <p className="text-sm text-gray-600">Histórias de sucesso que inspiram e mostram o caminho para o crescimento</p>
            </div>
            <div className="flex py-20 px-32 gap-2 items-center">
                <Depoimento video={dep1} abrevNome={"FC"} nomePessoa={"Felipe Casonato"} nomeEmpresa={"Pavimentadora Campinas"} texto={'"Eles criaram tudo, logo, site, instagram, até a idéia do negócio veio de lá. O Gil me procurou falando que tinha pensado em uma empresa de instalação para um cliente dele e que eu poderia aprender e tocar o negócio. Minha empresa foi criada pela CREIS CONSULTORIA, obrigado Gil."'}></Depoimento>
                <div className="flex flex-col gap-4">
                    <Depoimento abrevNome={"EM"} nomePessoa={"Erica Maia"} nomeEmpresa={"Studio Erica Maia"} texto={'"Quando comecei meu Studio não tinha nem ideia da importância de estar com um bom site e de divulgar meu trabalho no google e no instagram. A Creis Consultoria cuida de tudo. Artes, fotos , videos e anúncios. Hoje trabalhamos em 4 pessoas e graças ao trabalho deles temos muitas clientes todos os dias. Nosso APP foi criação deles, é ótimo."'}></Depoimento>
                    <Depoimento abrevNome={"RK"} nomePessoa={"Rafa"} nomeEmpresa={"Rafa Kids"} texto={'"Para mim, a estratégia de ter dois sites, um para cada perfil de cliente foi muito positiva. Hoje tenho tudo duplicado: um para o público adulto e outro pro público infantil. Não só o volume de conversões para o público infantil cresceu como o custo por click da campanha infantil caiu drasticamente!"'}></Depoimento>
                </div>
                <Depoimento video={dep2} abrevNome={"OF"} nomePessoa={"Orlando Faciole"} nomeEmpresa={"BellaVaz"} texto={'Conheci a CREIS consultoria para ajustar meu site e descobri que poderia fazer muito mais do que isso. A inteligência da CREIS com buscas de Google e Redes Sociais é muito boa e nós temos tido um resultado muito interessante."'}></Depoimento>
            </div>
        </div>
    )
}

export default Depoimentos