import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import bgdairy from '../../assets/other-imgs/dairy-banner.jpg'

export default function Dairy() {
  return (
    <div>
      <CategoryPage title="Dairy & Milk" bgImg={bgdairy} categories={['Dairy']}/>
    </div>
  )
}
