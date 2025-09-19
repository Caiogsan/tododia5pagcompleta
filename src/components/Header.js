import { useState, useEffect } from "react";
import logo from "../img/logo.avif"
import buyit from "../img/newteste.avif"
function Header() {
  const [color, setColor] = useState("bg-[#f4a261]"); // cor inicial

  useEffect(() => {
    let toggle = false;

    const intervalId = setInterval(() => {
      setColor(toggle ? "bg-[#f4a261]" : "bg-[#ed5829]");
      toggle = !toggle;
    }, 4000);

    return () => clearInterval(intervalId); // limpar ao desmontar
  }, []);

  return (
    <div className={`${color} p-4 transition-colors justify-center h-[600px] duration-[3s] ease-in-out`}>
      <div className="w-full justify-center pt-10 flex">
        <img className="h-20" src={logo} /></div>
        <div className="flex pt-20 px-64">
          <div className="text-white gap-4 flex flex-col justify-center">
            <h1 className="text-3xl max-w-[70%] font-bold">Apenas 3 passos para receber <span className="text-[#FDE047]">5 clientes novos</span> todos os dias para sempre.</h1>
            <h2 className="max-w-[80%] font-semibold">Descubra o passo a passo que já salvou mais de 1400 pequenas empresas como a sua de fechar as portas.</h2>
          </div>
          <img className="h-[300px]" src={buyit}/>
        </div>
    </div>
  );
}

export default Header;