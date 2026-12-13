import { NextResponse } from 'next/server';
import { fetchAllProducts } from '../../controller/controller';

export async function GET() {
  try {
    const product = await fetchAllProducts();
    
    const size = new Set(
      Object.values(product)
        .map((v) => v.size)
        .flat(2),
    );

    interface ColourType {
      colour_name: string;
      hex: string;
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

    const price = new Set(
      Object.values(product)
        .map((v) => v.prod_price)
        .flat(2),
    );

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
