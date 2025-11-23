import React from "react";
import Heading from "../Heading/Heading";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as farHeart } from "@fortawesome/free-regular-svg-icons";
import {
  faLeaf,
  faSeedling,
  faShieldAlt,
} from "@fortawesome/free-solid-svg-icons";
import bascketveg from "../../assets/other-imgs/basket-full-vegetables.png";

// Data moved above component so it's available at render time
const values = [
  {
    id: 1,
    title: "Trust",
    description:
      "We know trust is earned, not given. That’s why every product in our store comes from verified suppliers, is checked for quality, and is delivered with care. From fresh produce to daily essentials, you can shop with the confidence that we put your family’s health and satisfaction first.",
    icon: farHeart,
    iconLabel: "heart",
  },
  {
    id: 2,
    title: "Always Fresh",
    description:
      "Every fruit, vegetable, and product is handpicked at its peak, packed with care, and delivered straight to your doorstep. Freshness is our promise, not just a feature.",
    icon: faLeaf,
    iconLabel: "leaf",
  },
  {
    id: 3,
    title: "Food Safety",
    description:
      "From farm to doorstep, every product is handled with the highest hygiene standards. We partner with trusted suppliers, use secure packaging, and maintain temperature control to keep your food safe and ready for your table.",
    icon: faShieldAlt,
    iconLabel: "shield",
  },
  {
    id: 4,
    title: "100% Organic",
    description:
      "Purely organic — no harmful chemicals, pesticides, or artificial additives. We bring you nature's goodness exactly as it's meant to be: clean, healthy, and delicious.",
    icon: faSeedling,
    iconLabel: "seedling",
  },
];

export default function Values() {
  // split values for left/right rendering
  const left = values.slice(0, 2);
  const right = values.slice(2);

  return (
    <section className="py-12 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <Heading content="Our" highlight="Values" />

        {/* Layout: on md+ show three columns (left values | image | right values). On small screens stack vertically */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Left column */}
          <div className="flex flex-col justify-between space-y-6 md:space-y-10">
            {left.map((item) => (
              <ValueCard key={item.id} item={item} alignRight />
            ))}
          </div>

          {/* Center image */}
          <div className="flex justify-center items-center">
            <img
              src={bascketveg}
              alt="Basket full of vegetables"
              className="w-56 h-56 object-contain md:w-72 md:h-72"
            />
          </div>

          {/* Right column */}
          <div className="flex flex-col justify-between space-y-6 md:space-y-10">
            {right.map((item) => (
              <ValueCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ValueCard({ item, alignRight = false }) {
  return (
    <div
      className={`flex items-start gap-4 md:gap-6 ${
        alignRight ? "md:flex-row-reverse text-right" : "md:flex-row text-left"
      }`}
    >
      <div>
        <span
          className="inline-flex justify-center items-center text-2xl md:text-3xl text-white bg-green-700 w-12 h-12 md:w-14 md:h-14 rounded-full"
          role="img"
          aria-label={item.iconLabel}
        >
          <FontAwesomeIcon icon={item.icon} />
        </span>
      </div>

      <div className="flex-1">
        <h3 className="text-orange-500 text-xl md:text-2xl font-semibold">
          {item.title}
        </h3>
        <p className="text-gray-500 text-sm md:text-base mt-1">
          {item.description}
        </p>
      </div>
    </div>
  );
}
