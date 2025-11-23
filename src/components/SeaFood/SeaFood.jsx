import React from 'react'
import Banner from '../Banner/Banner'
import CategoryPage from '../CategoryPage/CategoryPage'
import bgseafood from '../../assets/other-imgs/seafood-banner.jpg'

export default function SeaFood() {
  return (
    <div>
      <CategoryPage title="SeaFoods" bgImg = {bgseafood } categories={['SeaFood']} />
    </div>
  )
}
