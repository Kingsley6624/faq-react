import React, { useState } from "react";
import plusIcon from "../assets/images/icon-plus.svg";
import minusIcon from "../assets/images/icon-minus.svg";

const FAQCard = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
    const toggleFAQ = () => {
    setIsOpen((prev)=> !prev)
  }
  return (
    <div className="flex flex-col  py-6 justify-center">
      <div className="flex justify-between items-start gap-3">
        <p className="text-[#2f1533ff] font-semibold active:text-[#AD28EB] flex-grow cursor-pointer"
        onClick={toggleFAQ}>{question}</p>
        <button
          className="shrink-0" 
          onClick={toggleFAQ}>
          <img src={isOpen ? minusIcon : plusIcon} alt="Expand" />
        </button>
      </div>
      <div>{isOpen && <p className="text-[#8c6991ff] mt-6">{answer}</p>}
      </div>
    </div>
  );
};

export default FAQCard;
