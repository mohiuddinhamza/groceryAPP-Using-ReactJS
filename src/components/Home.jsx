import React from 'react'
import Navbar from './Navbar'
import Hero from './Hero/Hero'
import Category from './catagory/category'
import Values from './values/Values'
import Products from './products/Products'
import Discount from './Discount/Discount'
import Process from './process/Process'
import Testimonial from './Testemonial/Testimonial'
import Footer from './Footer'

export default function Home() {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <Category/>
        <Values/>
        <Products/>
        <Discount/>
        <Process/>
        <Testimonial/>
        
    </div>
  )
}
