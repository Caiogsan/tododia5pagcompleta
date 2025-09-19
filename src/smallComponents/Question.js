import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

function Question({ question, description }) {
  let [isClicked, setIsClicked] = useState(false);
  return (
    <div className="flex flex-col">
      <div className="flex w-[700px] justify-between border-[1px] shadow-md  p-4 border-gray-300">
        <p className="font-semibold">{question}</p>
        <IoIosArrowDown
          onClick={() => setIsClicked(!isClicked)}
          className={`text-2xl transform transition-transform duration-300 ${
            isClicked ? "rotate-180" : "rotate-0"
          }`}
        />
      </div>
      {isClicked ? <div className="flex w-[700px] h-20 justify-between border-[1px] shadow-md text-sm p-4 border-gray-300">
        {description}
      </div> : <></>}
    </div>
  );
}

export default Question;
