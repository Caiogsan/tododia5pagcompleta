import { useState } from "react"
import { IoStarSharp } from "react-icons/io5";

import StarsNota from "./StarsNota";
function Depoimento({ texto, nomePessoa, nomeEmpresa, abrevNome, video }) {


    return (
        <div className="flex justify-center">

            {video ? (<div className="flex flex-col transition-transform hover:scale-105 duration-500 items-center h-[550px] justify-center w-[370px] border-2 border-black rounded-md p-6 gap-4">
                <StarsNota />
                <div className="h-[260px] flex justify-center items-center  w-[300px]"><video className="h-full rounded-lg w-full object-cover" controls  src={video}></video></div>
                <p className="text-xs py-2">{texto}</p>
                <div className="flex gap-2 w-full">
                    <div className="bg-[#ED5829] w-10 h-10 rounded-full flex items-center justify-center">
                        <p className="text-sm font-bold text-white">{abrevNome}</p>
                    </div>
                    <div className="h-10 flex flex-col justify-center">
                        <h3 className="font-bold">{nomePessoa}</h3>
                        <h4 className="text-sm">{nomeEmpresa}</h4>
                    </div>
                </div></div>) : (<div className="w-[80%] transition-transform hover:scale-105 duration-500 p-4 gap-4 border-2 border-black rounded-md flex flex-col">
                    <StarsNota />
                    <div className="flex flex-col gap-4 items-center">
                        <div className="bg-gray-300 w-14 h-14 rounded-full flex items-center justify-center">
                        <p className="text-sm font-bold text-[#ED5829]">{abrevNome}</p>
                    </div>
                        <p className="text-center text-xs">{texto}</p>
                        <div className="flex">

                            <div>
                                <h3 className="text-center text-sm font-bold">{nomePessoa}</h3>
                                <h4 className="text-xs">{nomeEmpresa}</h4>
                            </div>
                        </div>
                    </div>
                </div>)}

        </div>
    )
}

export default Depoimento