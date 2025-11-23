import React from "react";
import CategoryPage from "../CategoryPage/CategoryPage";
import bgallproduct from "../../assets/other-imgs/all-banner.jpg";

export default function AllProducts() {
  return (
    <div>
      {/* Pass ALL categories so it shows everything */}
      <CategoryPage
        title="All Products"
        bgImg={bgallproduct}
        categories={["All"]}
      />
    </div>
  );
}

