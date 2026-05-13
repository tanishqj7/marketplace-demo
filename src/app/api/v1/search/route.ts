import { NextResponse } from 'next/server'
import { DEMO_PRODUCTS } from '@/lib/demo-data'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const q = (searchParams.get('q') || '').toLowerCase()

  const results = q
    ? DEMO_PRODUCTS.filter((p) => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
    : DEMO_PRODUCTS

  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '24')
  const total = results.length

  return NextResponse.json({
    data: results.slice((page - 1) * limit, page * limit),
    pagination: { total, totalPages: Math.ceil(total / limit), page, limit },
  })
}
