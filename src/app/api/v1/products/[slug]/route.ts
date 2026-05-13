import { NextResponse } from 'next/server'
import { DEMO_PRODUCTS } from '@/lib/demo-data'

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = DEMO_PRODUCTS.find((p) => p.slug === slug)
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json({ data: product })
}
