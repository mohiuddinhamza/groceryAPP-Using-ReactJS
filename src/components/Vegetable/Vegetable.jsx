import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import bgallproduct from '../../assets/other-imgs/all-banner.jpg'

export default function Vegetables() {
  return (
    <div>
      <CategoryPage title="Vegetables" bgImg={bgallproduct} categories={['Vegetables']}/>
    </div>
  )
}