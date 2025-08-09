import { NextRequest, NextResponse } from 'next/server';
import {transformCode} from '@/lib/transformer';
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { code, filename = 'file.jsx', rules } = body;
    if (!code) return NextResponse.json({ error: 'code is required' }, { status: 400 });

    const res = await transformCode(code, { filename, rules });
    return NextResponse.json(res);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
