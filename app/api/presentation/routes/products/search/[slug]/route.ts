import { NextRequest, NextResponse } from 'next/server';
import { fetchAllProducts } from '../../../../controller/controller';
import { productTypes } from '@/app/api/types/productTypes';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const slug = (await params).slug;

  try {
    const data = await fetchAllProducts();

    const product = Object.values(data).filter((v: productTypes) =>
      Object.values(v)
        .join(' ')
        .toLowerCase()
        .includes(slug.toLowerCase().trim()),
    );

    return NextResponse.json({
      product,
    });
  } catch (err) {
    console.log(err);
    return NextResponse.json({
      error: 'An error occured1',
    });
  }
}
