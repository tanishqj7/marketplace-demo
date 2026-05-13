import { NextResponse } from 'next/server'
import { DEMO_PRODUCTS } from '@/lib/demo-data'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const search = (searchParams.get('search') || '').toLowerCase()
  const category = (searchParams.get('category') || '').toLowerCase()
  const condition = searchParams.get('condition') || ''
  const minPrice = parseFloat(searchParams.get('minPrice') || '0')
  const maxPrice = parseFloat(searchParams.get('maxPrice') || '999999')
  const sort = searchParams.get('sort') || 'newest'
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '24')

  let products = [...DEMO_PRODUCTS]

  if (search) products = products.filter((p) => p.title.toLowerCase().includes(search) || p.category.toLowerCase().includes(search))
  if (category) products = products.filter((p) => p.category.toLowerCase().replace(/\s+/g, '-') === category || p.category.toLowerCase() === category)
  if (condition) products = products.filter((p) => p.condition === condition)
  if (minPrice > 0) products = products.filter((p) => p.price >= minPrice)
  if (maxPrice < 999999) products = products.filter((p) => p.price <= maxPrice)

  if (sort === 'price_asc') products.sort((a, b) => a.price - b.price)
  else if (sort === 'price_desc') products.sort((a, b) => b.price - a.price)
  else if (sort === 'rating') products.sort((a, b) => b.rating - a.rating)

  const total = products.length
  const totalPages = Math.ceil(total / limit)
  const paginated = products.slice((page - 1) * limit, page * limit)

  return NextResponse.json({
    data: paginated,
    pagination: { total, totalPages, page, limit },
  })
}
