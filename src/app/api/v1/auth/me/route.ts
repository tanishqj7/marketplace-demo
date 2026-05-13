import { NextResponse } from 'next/server'

// Return null user — triggers logged-out state without hitting the 401 redirect interceptor
export async function GET() {
  return NextResponse.json({ data: null })
}
