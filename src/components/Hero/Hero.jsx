import React from "react";
import HeroImg from "../../assets/other-imgs/Hero-Image.png";
import Button from "../Button/Button";

export default function Hero() {
  return (
    <section>
      <div className="md:max-w-[1400px]  mx-auto md:px-16 md:py-0 py-20   flex md:flex-row flex-col items-center min-h-[40vh] sm:min-h-screen ">

        {/* Content section */}
        <div className="md:flex-1 pl-12">
          <h1 className="md:text-7xl text-4xl font-bold text-green-800 mb-4">
            Freshness Delivered Daily
          </h1>
          <p className="md:text-xl text-sm text-green-700 mb-6">
            Shop local produce, pantry essentials, and more
          </p>
          {/* Button */}
           <Button content = " Start Shopping" /> 
        </div>

        {/* Hero Image */}
        <div className="md:flex-1">
          <img src={HeroImg} alt="Hero Image" />
        </div>
      </div>
    </section>
  );
}
