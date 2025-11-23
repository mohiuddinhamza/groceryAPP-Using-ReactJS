import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import fruitBanner from '../../assets/other-imgs/fruits-banner.jpg'

export default function Fruits() {
  return (
    <div>
      <CategoryPage title="Fruits" bgImg={fruitBanner} categories={['Fruits']} />
    </div>
  )
}
