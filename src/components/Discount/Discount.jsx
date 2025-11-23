import React from 'react';
import ButtonTwo from '../Button/ButtonTwo';
import discountBanner from '../../assets/other-imgs/fresh-fruits.png';

export default function Discount() {
  return (
    <section className="bg-gray-50 bg-opacity-90 w-full">
      <div
        className="max-w-[1400px] mx-auto sm:px-6 md:px-10 h-full bg-right bg-no-repeat bg-contain"
        style={{ backgroundImage: `url(${discountBanner})` }}
      >
        <div className="py-8 sm:py-12 md:py-16 flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8 md:gap-12 h-full">

          {/* Discount Percentage */}
          <span className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold text-gray-600 transform md:-rotate-90 leading-none">
            20%
          </span>

          {/* Content */}
          <div className="max-w-[700px] text-center md:text-left px-4 sm:px-6">
            <h3 className="text-green-800 font-bold text-3xl sm:text-4xl md:text-5xl lg:text-7xl leading-tight">
              First Order Discount
            </h3>
            <p className="text-gray-700 text-sm sm:text-base my-3 sm:my-4 max-w-[400px] tracking-wider bg-gradient-to-r from-transparent to-100% to-stone-50 rounded-full px-2 sm:px-4 lg:bg-none">
              Enjoy <span className="font-semibold text-green-700">20% OFF</span> on your first order!  
              Don’t miss this limited-time offer—shop now and save big on your favorite products.
            </p>
            <div className="flex justify-center md:justify-start">
              <ButtonTwo content="Shop Now" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
