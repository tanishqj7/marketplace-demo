import { NextResponse } from 'next/server'
import { DEMO_PRODUCTS } from '@/lib/demo-data'

export async function GET() {
  // Return top 10 products sorted by review count as "featured"
  const featured = [...DEMO_PRODUCTS]
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, 10)
  return NextResponse.json({ data: featured })
}
