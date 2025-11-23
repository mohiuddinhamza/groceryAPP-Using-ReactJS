import React from "react";
import Banner from "../Banner/Banner";
import ProductLists from "../ProductList/ProductList";
import Cards from "../cards/Cards";

export default function CategoryPage({ title, bgImg, categories = [] }) {
  const filteredItems =
    categories.includes("All")
      ? ProductLists
      : ProductLists.filter(item => categories.includes(item.category));

  return (
    <div>
      <Banner title={title} bgImg={bgImg} />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 m-6">
        {filteredItems.map(product => (
          <Cards
            key={product.id}
            image={product.image}
            title={product.title}
            price={`$${product.price}`}
          />
        ))}
      </div>
    </div>
  );
}
