import React from "react";
import Heading from "../Heading/Heading";
import fruitscate from "../../assets/other-imgs/fruits-and-veggies.png";
import Seafoodcate from "../../assets/other-imgs/meat-and-seafood.png";
import DairyEggscate from "../../assets/other-imgs/dairy-and-eggs.png";
import ButtonTwo from "../Button/ButtonTwo";
import { Link } from "react-router-dom";

export default function Category() {
  const renderCards = category.map((card) => {
    return (
      <div key={card.id} className="p-4 border-none shadow-md md:shadow-lg rounded-md ">
        <img src={card.Image} alt={card.title} className="w-full h-40 object-contain" />
        <h3 className="text-lg font-semibold mt-2">{card.title}</h3>
        <p className="text-sm text-gray-600">{card.description}</p>
        <Link to={card.path} href="/fruits" 
        className="inline-block bg-orange-500 text-white text-sm md:text-lg font-semibold  px-4 py-2 rounded-md shadow-md hover:bg-orange-600 hover:shadow-lg transition-all duration-300 ease-in-out mt-2" >See All</Link>
      </div>
    );
  });

  return (
    <section>
      <div className=" md:py-16 max-w-[1400px] mx-auto px-10">
        <Heading content="Shop" highlight="Category" />

        {/* Category Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {renderCards}
        </div>
      </div>
    </section>
  );
}

const category = [
  {
    id: 1,
    title: "Fruits & Veggies",
    description:
      "Fresh organic produce daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.",
    Image: fruitscate,
    path : '/fruits',
  },
  {
    id: 2,
    title: "Meat & Seafood",
    description:
      "Discover premium cuts and ocean-fresh selections in our Meat & Seafood aisle.",
    Image: Seafoodcate,
     path : '/seafood',
  },
  {
    id: 3,
    title: "Dairy & Eggs",
    description: "Wholesome essentials for every kitchen.",
    Image: DairyEggscate,
     path : '/dairy',
  },
];

