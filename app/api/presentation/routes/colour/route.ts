import { NextResponse } from 'next/server';
import { fetchAllColour } from '../../controller/controller';

export async function GET() {
  try {
    const data = await fetchAllColour();
    return NextResponse.json(data);
  } catch (err) {
    console.log(err);
    return NextResponse.json({
      error: 'An error occured1',
    });
  }
}
