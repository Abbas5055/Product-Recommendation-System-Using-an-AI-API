import { NextResponse } from 'next/server';

export async function GET(){
  try{
    const res = await fetch('https://api.exchangerate.host/latest?base=USD');
    const json = await res.json();
    // We'll include a small set of rates for common currencies
    const keep = ['USD','INR','EUR','GBP','AUD'];
    const rates = {};
    keep.forEach(k=> { if(json.rates[k]) rates[k]=json.rates[k] });
    return NextResponse.json({rates});
  }catch(e){
    // fallback static rates if network fails
    return NextResponse.json({ rates: {USD:1, INR:83, EUR:0.92, GBP:0.79, AUD:1.6} });
  }
}
