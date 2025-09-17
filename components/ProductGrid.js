import Image from 'next/image'
import { useState, useEffect } from 'react'

export default function ProductGrid({products, currency, selected, setSelected}){
  const [rates, setRates] = useState({USD:1})
  useEffect(()=>{
    async function fetchRates(){
      try{
        const res = await fetch('/api/rates')
        const json = await res.json()
        setRates(json.rates || {USD:1})
      }catch(e){
        console.error(e)
      }
    }
    fetchRates()
  },[])

  const convert = (price)=>{
    const r = rates[currency] || 1
    return (price * r).toFixed(2)
  }

  const toggle = (id)=>{
    if(selected.includes(id)) setSelected(selected.filter(x=>x!==id))
    else setSelected([...selected, id])
  }

  return (
    <div>
      <div className="grid" style={{display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:12}}>
        {products.map(p=>(
          <div key={p.id} className="card" style={{display:'flex', gap:12, alignItems:'center'}}>
            <div style={{width:96, height:96, position:'relative', flex:'0 0 96px'}}>
              <img src={p.image} alt={p.name} style={{width:96, height:96, objectFit:'cover', borderRadius:8}}/>
            </div>
            <div style={{flex:1}}>
              <div style={{fontWeight:700}}>{p.name}</div>
              <div style={{color:'#6b7280', fontSize:13}}>{p.brand}</div>
              <div style={{marginTop:8, fontWeight:600}}>{convert(p.price)} {currency}</div>
              <div style={{marginTop:8, display:'flex', gap:8}}>
                <a href={p.link} target="_blank" rel="noreferrer" className="card" style={{padding:'6px 10px'}}>Buy</a>
                <button onClick={()=>toggle(p.id)} className="card" style={{padding:'6px 10px'}}>
                  {selected.includes(p.id) ? 'Remove' : 'Compare'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
