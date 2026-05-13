import { NextResponse } from 'next/server'
import { getDemoAuctions } from '@/lib/demo-data'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status') || 'ACTIVE'
  const limit = parseInt(searchParams.get('limit') || '20')
  const sort = searchParams.get('sort') || 'ending_soon'
  const category = searchParams.get('category') || ''

  let auctions = getDemoAuctions().filter((a) => a.status === status)

  if (category) {
    auctions = auctions.filter((a) => a.category.toLowerCase() === category.toLowerCase())
  }

  if (sort === 'ending_soon') {
    auctions = auctions.sort((a, b) => new Date(a.endTime).getTime() - new Date(b.endTime).getTime())
  }

  return NextResponse.json({ data: auctions.slice(0, limit) })
}
