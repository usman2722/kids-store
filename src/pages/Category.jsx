import React from 'react'
import { useParams } from 'react-router-dom'
import Products from './Products'
import { categories } from '../assets/products'

const Category = () => {
  const { category } = useParams()
  const label = categories.find(c => c.key === category)?.label || 'All'
  return <Products initialCategory={category} title={`${label} Products`} />
}

export default Category
