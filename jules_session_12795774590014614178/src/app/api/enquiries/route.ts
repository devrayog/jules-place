import { NextResponse } from 'next/server';

// Mock database in memory (will reset on server restart, but illustrates the pattern)
// In a real app, use Prisma/Supabase/etc.
let enquiries: any[] = [];

export async function POST(request: Request) {
  const data = await request.json();
  enquiries.push({ ...data, id: Date.now(), createdAt: new Date().toISOString() });
  return NextResponse.json({ success: true });
}

export async function GET() {
  return NextResponse.json(enquiries);
}
