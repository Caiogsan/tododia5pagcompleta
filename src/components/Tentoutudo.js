import decepcao from "../img/comerciante.avif"
import { IoIosArrowDown } from "react-icons/io";

function Tentoutudo(){
    return (
        <div className="flex gap-4 flex-col items-center text-white bg-[#1F2937]">
            <h2 className="text-2xl font-extrabold pt-20">Você já tentou de tudo e <span className="text-orange-400">não sabe mais o que fazer</span> para mudar os resultados?</h2>
            <h4 className="text-yellow-500 font-bold">Hoje, você vive um ciclo vicioso.</h4>
            <img className="h-[500px] mt-10" src={decepcao}/> 
            <IoIosArrowDown className="text-4xl my-10 animate-floaty" />
            <icon></icon>
        </div>
    )
}

export default Tentoutudo