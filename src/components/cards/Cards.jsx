import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import ButtonTwo from "../Button/ButtonTwo";

export default function Cards({ image, title, price }) {
  return (
    <div className="bg-gray-100/60 backdrop-blur-md rounded-xl shadow-md overflow-hidden p-4 hover:shadow-lg transition-all duration-300">
      
      {/* Icons Row */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-gray-500 hover:text-red-500 cursor-pointer transition-colors duration-200">
          <FontAwesomeIcon icon={faHeart} />
        </span>
        <button className="text-gray-500 hover:text-green-500 cursor-pointer transition-colors duration-200">
          <FontAwesomeIcon icon={faPlus} />
        </button>
      </div>

      {/* Product Image */}
      <div className="flex justify-center">
        <img 
          src={image} 
          alt={title} 
          className="h-28 sm:h-32 md:h-36 object-contain"
        />
      </div>

      {/* Product Info */}
      <div className="text-center mt-3">
        <h3 className="text-base sm:text-lg font-semibold">{title}</h3>
        <p className="text-orange-500 font-bold">{price}</p>
        <div className="mt-3">
          <ButtonTwo content="Shop Now" />
        </div>
      </div>
    </div>
  );
}
