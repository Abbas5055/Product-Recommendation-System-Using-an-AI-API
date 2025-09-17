"use client";
import Header from '../components/Header'
import Filters from '../components/Filters'
import ProductGrid from '../components/ProductGrid'
import ComparePanel from '../components/ComparePanel'
import phones from '../data/phones.json'
import { useState } from 'react'

export default function Home(){
  const [currency, setCurrency] = useState('USD')
  const [maxPrice, setMaxPrice] = useState(9999)
  const [brand, setBrand] = useState('All')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState([])

  const brands = ['All', ...Array.from(new Set(phones.map(p=>p.brand)))]

  const filtered = phones.filter(p=>{
    if(brand!=='All' && p.brand !== brand) return false
    if(query && !p.name.toLowerCase().includes(query.toLowerCase())) return false
    return p.price <= maxPrice
  })

  return (
    <>
      <Header currency={currency} setCurrency={setCurrency} />
      <div className="flex gap-6 mt-6">
        <div style={{flex:2}}>
          <Filters
            brands={brands}
            brand={brand}
            setBrand={setBrand}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            query={query}
            setQuery={setQuery}
            currency={currency}
          />
          <ProductGrid products={filtered} currency={currency} selected={selected} setSelected={setSelected}/>
        </div>
        <div style={{flex:1}}>
          <ComparePanel selected={selected} setSelected={setSelected} currency={currency}/>
        </div>
      </div>
    </>
  )
}
