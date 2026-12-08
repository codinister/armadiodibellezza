import { NextRequest, NextResponse } from 'next/server';
import { fetchItem } from '../../../controller/controller';

export async function GET(
  req: NextRequest,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  },
) {
  const id = (await params).id;

  try {
    const data = await fetchItem(id);
    return NextResponse.json(data);
  } catch (err) {
    console.log(err);
    return NextResponse.json({
      error: 'An error occured1',
    });
  }
}
