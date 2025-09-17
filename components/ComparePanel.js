import phones from '../data/phones.json'
import { useEffect, useState } from 'react'

export default function ComparePanel({selected, setSelected, currency}){
  const sel = phones.filter(p=> selected.includes(p.id))
  const [rates, setRates] = useState({USD:1})
  useEffect(()=>{
    fetch('/api/rates').then(r=>r.json()).then(j=>setRates(j.rates||{USD:1})).catch(()=>{})
  },[])

  const convert = (price)=> ((price * (rates[currency]||1)).toFixed(2))

  return (
    <div className="card">
      <h3 style={{marginBottom:8}}>Compare ({sel.length})</h3>
      {sel.length===0 ? <div style={{color:'#6b7280'}}>Select phones to compare</div> :
        <div style={{display:'grid', gap:8}}>
          {sel.map(p=>(
            <div key={p.id} style={{borderBottom:'1px solid #f3f4f6', paddingBottom:8}}>
              <div style={{fontWeight:700}}>{p.name}</div>
              <div style={{color:'#6b7280'}}>{p.brand}</div>
              <div style={{fontWeight:600, marginTop:6}}>{convert(p.price)} {currency}</div>
              <div style={{marginTop:6}}>
                <button onClick={()=>setSelected(selected.filter(x=>x!==p.id))} className="card" style={{padding:'6px 8px'}}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      }
    </div>
  )
}
