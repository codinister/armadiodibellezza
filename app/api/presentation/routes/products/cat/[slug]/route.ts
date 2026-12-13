import { NextRequest, NextResponse } from 'next/server';
import { fetchAllProducts } from '../../../../controller/controller';
import { productTypes } from '@/app/api/types/productTypes';
import catNormalization from '@/utils/catNormalization';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const slug = (await params).slug;

  try {
    const data = await fetchAllProducts();

    const product = Object.values(data).filter(
      (v: productTypes) => catNormalization(v.cat) === catNormalization(slug),
    );

    const size = new Set(product.map((v) => v.size).flat(2));

    interface ColourType {
      colour: string;
      swatches: string;
    }

    const colour = Object.values(product)
      .map((v) => {
        return v.colour;
      })
      .flat(2)
      .filter(Boolean)
      .reduce<Record<string, ColourType>>((a, b) => {
        a[b.colour_name] = b;
        return a;
      }, {});

    const price = new Set(product.map((v) => v.prod_price).flat(2));

    return NextResponse.json({
      product,
      size: [...size],
      colour: Object.values(colour),
      price: [...price],
    });
  } catch (err) {
    console.log(err);
    return NextResponse.json({
      error: 'An error occured1',
    });
  }
}
