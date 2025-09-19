import { IoIosArrowDown } from "react-icons/io";
import "./App.css";
import Depoimentos from "./components/Depoimentos";
import Entendeu from "./components/Entendeu";
import Header from "./components/Header";
import ParaVoceQue from "./components/ParaVoceQue";
import Passos from "./components/Passos";
import Recebe from "./components/Recebe";
import Tentoutudo from "./components/Tentoutudo";
import ViverIgual from "./components/ViverIgual";
import Price from "./smallComponents/Price";
import Averdade from "./components/Averdade";
import AboutGil from "./components/AboutGil";
import PriceWhite from "./smallComponents/PriceWhite";
import Perguntas from "./components/Perguntas";
import Footer from "./components/Footer";
function App() {
  return (
    <div>
      <Header />
      <Depoimentos />
      <Tentoutudo />
      <ViverIgual />
      <Passos />
      <Recebe />
      <ParaVoceQue />
      <Entendeu />
      <div className="bg-[#ED5829] flex flex-col items-center py-20">
        <Price />
        <IoIosArrowDown className="text-4xl mt-10 text-white animate-floaty" />
      </div>
      <Averdade />
      <AboutGil />
      <div className="bg-gray-100 flex flex-col items-center py-20">
        <PriceWhite />
      </div>
      <Perguntas />
      <Footer />
    </div>
  );
}

export default App;
