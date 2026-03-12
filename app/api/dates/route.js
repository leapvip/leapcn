import { NextResponse } from 'next/server';
import { getDates } from '../../../lib/db';

export async function GET() {
  try {
    const dates = getDates();
    return NextResponse.json(dates);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
