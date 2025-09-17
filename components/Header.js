export default function Header({currency, setCurrency}){
  return (
    <header className="flex items-center justify-between">
      <div>
        <h1 style={{fontSize:24, fontWeight:700}}>Mini Product Shop</h1>
        <div style={{color:'#6b7280'}}>Minimalist phone comparison</div>
      </div>
      <div className="flex items-center gap-3">
        <label style={{color:'#6b7280'}}>Currency</label>
        <select value={currency} onChange={e=>setCurrency(e.target.value)} className="card">
          <option>USD</option>
          <option>INR</option>
          <option>EUR</option>
          <option>GBP</option>
          <option>AUD</option>
        </select>
      </div>
    </header>
  )
}
