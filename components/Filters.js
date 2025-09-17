export default function Filters({brands, brand, setBrand, maxPrice, setMaxPrice, query, setQuery, currency}){
  return (
    <div className="card" style={{marginBottom:16}}>
      <div style={{display:'flex', gap:12, alignItems:'center'}}>
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search phone name" className="card" style={{flex:1}} />
        <select value={brand} onChange={e=>setBrand(e.target.value)} className="card">
          {brands.map(b=> <option key={b} value={b}>{b}</option>)}
        </select>
        <div style={{width:180}}>
          <label style={{fontSize:12, color:'#6b7280'}}>Max price ({currency})</label>
          <input type="range" min="50" max="2000" value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))} />
          <div style={{fontSize:13}}>{maxPrice} {currency}</div>
        </div>
      </div>
    </div>
  )
}
