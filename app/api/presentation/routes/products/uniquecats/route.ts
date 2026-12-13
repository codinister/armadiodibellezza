import { NextResponse } from 'next/server';
import { fetchUniqueCats } from '../../../controller/controller';

export async function GET() {
  try {
    const product = await fetchUniqueCats();

    return NextResponse.json(product.slice(0, 4));
  } catch (err) {
    console.log(err);
    return NextResponse.json({
      error: 'An error occured1',
    });
  }
}
