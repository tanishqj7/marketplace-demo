import { NextResponse } from 'next/server'
import { DEMO_PRODUCTS } from '@/lib/demo-data'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const q = (searchParams.get('q') || '').toLowerCase()

  const suggestions = q
    ? DEMO_PRODUCTS
        .filter((p) => p.title.toLowerCase().includes(q))
        .slice(0, 5)
        .map((p) => ({ id: p.id, title: p.title, slug: p.slug }))
    : []

  return NextResponse.json({ data: suggestions })
}
