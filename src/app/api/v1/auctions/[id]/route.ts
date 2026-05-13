import { NextResponse } from 'next/server'
import { getDemoAuctions } from '@/lib/demo-data'

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const auction = getDemoAuctions().find((a) => a.id === id)
  if (!auction) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json({ data: auction })
}
