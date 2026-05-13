import { NextResponse } from 'next/server'

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await request.json().catch(() => ({}))
  const amount = body.amount

  if (!amount || isNaN(Number(amount))) {
    return NextResponse.json({ message: 'Invalid bid amount' }, { status: 400 })
  }

  return NextResponse.json({
    data: {
      id: `bid-${Date.now()}`,
      auctionId: id,
      amount: String(amount),
      createdAt: new Date().toISOString(),
    },
    message: 'Bid placed successfully',
  })
}
