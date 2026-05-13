import { NextResponse } from 'next/server'
import { DEMO_CATEGORIES } from '@/lib/demo-data'

export async function GET() {
  return NextResponse.json({ data: DEMO_CATEGORIES })
}
