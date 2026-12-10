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

    const product = Object.values(data).filter(
      (v: productTypes) => v.cat === slug,
    );
    const size = new Set(product.map((v) => v.size).flat(2));
    const colour = new Set(product.map((v) => v.colour).flat(2));

    return NextResponse.json({
      product,
      size: [...size],
      colour: [...colour],
    });
  } catch (err) {
    console.log(err);
    return NextResponse.json({
      error: 'An error occured1',
    });
  }
}
