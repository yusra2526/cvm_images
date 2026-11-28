import { NextResponse } from 'next/server';
import { handle, requireAdmin } from '@/lib/auth';
import { getAarizDetails } from '@/lib/aariz';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

// Dataset details for one cephalogram: CVM stage, imaging device and the orthodontists' landmarks.
export async function GET(_request: Request, { params }: { params: { id: string } }) {
  return handle(async () => {
    await requireAdmin();
    const details = await getAarizDetails(Number(params.id));
    if (!details) return NextResponse.json({ error: 'Image not found.' }, { status: 404 });
    return NextResponse.json({ details }, { headers: { 'Cache-Control': 'private, max-age=86400' } });
  });
}
