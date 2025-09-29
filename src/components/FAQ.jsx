import React, { useState } from "react";
import icon from "../assets/images/icon-star.svg";
import FAQCard from "./FAQCard";
import { faqData } from "../data/FAQData";
// import bgMobile from "../assets/images/background-pattern-mobile.svg";
// import bgDesktop from "../assets/images/background-pattern-desktop.svg";
// import bgTest from "../assets/images/background-desktop.png";

const FAQ = () => {
  return (
    <div
      className={`bg-[#f9f0ffff] font-sans w-full min-h-screen bg-veryLightGray p-4 flex flex-col justify-center items-center bg-top bg-contain bg-no-repeat bg-[url('/background-pattern-mobile.svg')] md:bg-[url('/background-pattern-desktop.svg')]`}
    >
      <div className="w-full md:w-[40%] bg-white p-8 rounded-2xl shadow-lg space-y-6">
        <div className="flex items-center gap-3">
          <img src={icon} alt="" />
          <h1 className="text-[#2f1533ff] text-5xl font-bold">FAQs</h1>
        </div>
        <div className="[&>*:not(:last-child)]:border-b-2 border-[#f9f0ff]">
          {faqData.map((data) => (
            <FAQCard key={data.id} {...data} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
