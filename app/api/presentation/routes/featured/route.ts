import { NextResponse } from 'next/server';
import { fetchAllFeatured } from '../../controller/controller';

export async function GET() {
  try {
    const data = await fetchAllFeatured();
    return NextResponse.json(data);
  } catch (err) {
    console.log(err);
    return NextResponse.json({
      error: 'An error occured1',
    });
  }
}
