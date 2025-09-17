import { NextResponse } from 'next/server';

export async function POST(req){
  const body = await req.json().catch(()=>({}));
  const q = (body.query||'').toLowerCase();
  const products = Array.isArray(body.products)? body.products : [];
  const priceMatch = q.match(/(\d{1,6})/);
  const maxPrice = priceMatch ? parseInt(priceMatch[1]) : Infinity;
  let filtered = products.filter(p=> p.price <= maxPrice);
  const brands = ['apple','samsung','xiaomi','oneplus','google','motorola'];
  for(const b of brands){
    if(q.includes(b)) filtered = filtered.filter(p=> p.brand.toLowerCase()===b);
  }
  return NextResponse.json({ recommendedProducts: filtered });
}
