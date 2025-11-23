import React from "react";
import Heading from "../Heading/Heading";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGreaterThan, faLessThan, faStar, faStarHalfAlt } from "@fortawesome/free-solid-svg-icons";
import img1 from "../../assets/other-imgs/Chef.png";
import img2 from "../../assets/other-imgs/mens1.png";
import img3 from "../../assets/other-imgs/mens2.png";
import img4 from "../../assets/other-imgs/mens.png";
import img5 from "../../assets/other-imgs/customer2.jpg";
import img6 from "../../assets/other-imgs/customer3.jpg";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css';
import 'swiper/css/navigation';



export default function Testimonial() {
  return (
    <section>
      <div className="max-w-[1400px] mx-auto sm:px-10">
        <Heading content="Customer" highlight="Saying" />

        <div className="flex justify-end py-5 gap-2">
          <button className=" previous button w-10 h-10 rounded-lg bg-orange-400 text-2xl text-white flex justify-center items-center cursor-pointer shadow-md hover:bg-orange-500">
            <FontAwesomeIcon icon={faLessThan} />
          </button>

          <button className=" nextbutton w-10 h-10 rounded-lg bg-orange-400 text-2xl text-white flex justify-center items-center cursor-pointer shadow-md hover:bg-orange-500">
            <FontAwesomeIcon icon={faGreaterThan} />
          </button>
        </div>

        <Swiper navigation={{nextEl : ".nextbutton", prevEl : ".previous button"}} loop={true} breakpoints={
            {
                640:{
                slidesPerView : 1
            },
            768:{
                slidesPerView : 2
            },
            1024:{
                slidesPerView : 3
            },
            1536:{
                slidesPerView : 4
            },
        }}  modules={[Navigation]} className="mySwiper">
          {review.map((items,index) => {
            return (
              <SwiperSlide key={index}>
               <div className=" m-4">
                 <div className="bg-white shadow-lg rounded-lg p-8">
                  <div className="flex gap-5 items-center">
                    
                      <img src={items.image} className="object-cover w-30 h-30 shadow-md rounded-full "/>
                    <div>
                      <h5 className="text-2xl font-bold text-gray-500">{items.name} </h5>
                      <span className="text-gray-500 font-semibold">{items.profession} </span>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end items-center pr-20">
                    {renderStars(items.ratting)}
                  </div>

                  <div className="flex justify-center items-center mt-4">
                    <p className="text-gray-500 pb-4">
                     {items.paragraph}
                    </p>
                  </div>
                </div>
               </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* cards */}
      </div>
    </section>
  );
}

function renderStars(rating) {
  const stars = [];
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;

  for (let i = 0; i < fullStars; i++) {
    stars.push(<FontAwesomeIcon key={`full-${i}`} icon={faStar} className="text-yellow-400" />);
  }
  if (halfStar) {
    stars.push(<FontAwesomeIcon key="half" icon={faStarHalfAlt} className="text-yellow-400" />);
  }
  return stars;
}


const review = [
  {
    id: 1,
    image: img1,
    name: "Wajahat",
    profession: "Food Blogger",
    ratting: 4,
    paragraph:
      "Every time I shop at Food Mart, I’m blown away by how fresh the produce is. The fruits are vibrant, the greens are crisp, and everything tastes like it was picked that morning. It’s the only place I trust for ingredients that truly elevate my cooking.",
  },
  {
    id: 2,
    image: img2,
    name: "Ahmad Saeed",
    profession: "Cheif",
    ratting: 4,
    paragraph:
      "Food Mart’s meat section is unmatched. Whether I’m grilling steaks or prepping a family roast, the quality and selection are top-tier. The staff even helped me choose the perfect cut for my weekend barbecue—now I won’t shop anywhere else!",
  },
  {
    id: 3,
    image: img3,
    name: "Kamran",
    profession: "Model",
    ratting: 3.5,
    paragraph:
      "Their bakery is my guilty pleasure. From warm croissants to artisan breads, everything tastes like it came straight from a home kitchen. I always grab a few extras because they never last long once I get home",
  },
  {
    id: 4,
    image: img4,
    name: "Farooq Sabeel",
    profession: "Fittness Coach",
    ratting: 5,
    paragraph:
      "Shopping at Food Mart is always a pleasant experience. The aisles are clean, the staff is friendly, and I never struggle to find what I need. It’s clear they care about their customers, and that makes all the difference.",
  },
  {
    id: 5,
    image: img5,
    name: "Menhaz Ali",
    profession: "Nutritionist",
    ratting: 4.5,
    paragraph:
      "As a nutritionist, I’m selective about where I source my ingredients—and Food Mart consistently meets my standards. Their range of whole foods, organic options, and clearly labeled nutritional info makes it easy for my clients to shop smart. It’s a place where healthy choices are accessible and affordable.",
  },
  {
    id: 6,
    image: img6,
    name: "Eve Alexa",
    profession: "Nutritionist",
    ratting: 4.5,
    paragraph:
      "As a nutritionist, I’m selective about where I source my ingredients—and Food Mart consistently meets my standards. Their range of whole foods, organic options, and clearly labeled nutritional info makes it easy for my clients to shop smart. It’s a place where healthy choices are accessible and affordable.",
  },
];
