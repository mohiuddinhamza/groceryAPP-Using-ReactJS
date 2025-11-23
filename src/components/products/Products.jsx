import React, { useState } from 'react';
import Heading from '../Heading/Heading';
import ProductLists from '../ProductList/ProductList.js';
import Cards from '../cards/Cards.jsx';
import { Link } from 'react-router-dom';

export default function Products() {
  const [activeTab, setActiveTab] = useState('All');

  // match categories with ProductLists "category" field
  const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'SeaFood'];

  // filter using category field (not titles anymore)
  const filteredProducts = ProductLists.filter(product => {
    if (activeTab === 'All') return true;
    return product.category === activeTab;
  });

  return (
    <section className="px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1400px] mx-auto">
        <Heading content="Our" highlight="Products" />

        {/* Category Buttons */}
        <div className="flex flex-wrap gap-2 sm:gap-4 items-center justify-center mt-4">
          {categories.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(item)}
              className={`px-3 sm:px-4 py-2 text-sm sm:text-md bg-gray-200 shadow-md rounded-md 
                hover:bg-orange-500 hover:text-white cursor-pointer transition-all duration-200
                ${activeTab === item ? 'bg-orange-500 text-white' : ''}`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Product listing (show only 4 preview items) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mt-6">
          {filteredProducts.slice(0, 4).map(product => (
            <Cards
              key={product.id}
              image={product.image}
              title={product.title}
              price={`$${product.price}`}
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center items-center mt-6 mb-4">
          <Link
            to={
              activeTab === "All"
                ? "/allproducts"
                : `/${activeTab.toLowerCase()}`
            }
            className="inline-block bg-orange-500 text-white text-sm md:text-lg font-semibold px-4 py-2 rounded-md shadow-md hover:bg-orange-600 hover:shadow-lg transition-all duration-300 ease-in-out mt-2"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
}
