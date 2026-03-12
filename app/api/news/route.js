import { NextResponse } from 'next/server';
import { getNews } from '../../../lib/db';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const search = searchParams.get('search');
  const date = searchParams.get('date');

  try {
    const news = getNews({
      category: category === 'all' ? null : category,
      search,
      date
    });

    return NextResponse.json(news);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
