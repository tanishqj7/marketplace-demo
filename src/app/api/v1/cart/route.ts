import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    data: { id: null, items: [], subtotal: 0, itemCount: 0 },
  })
}

export async function POST() {
  return NextResponse.json({ data: { id: null, items: [], subtotal: 0, itemCount: 0 } })
}

export async function DELETE() {
  return NextResponse.json({ data: { id: null, items: [], subtotal: 0, itemCount: 0 } })
}
