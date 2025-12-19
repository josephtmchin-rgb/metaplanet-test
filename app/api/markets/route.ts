import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json([
    { market: 'NYSE', timezone: 'EST', open: '09:30', close: '16:00' },
    { market: 'NASDAQ', timezone: 'EST', open: '09:30', close: '16:00' },
    { market: 'LSE', timezone: 'GMT', open: '08:00', close: '16:30' },
    { market: 'JPX', timezone: 'JST', open: '09:00', close: '15:00' },
    { market: 'HKEX', timezone: 'HKT', open: '09:30', close: '16:00' }
  ])
}
