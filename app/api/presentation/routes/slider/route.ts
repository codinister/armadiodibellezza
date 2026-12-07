import { NextResponse } from 'next/server';
import {  fetchAllSlider } from '../../controller/controller';

export async function GET() {
  try {
    const data = await fetchAllSlider();
    return NextResponse.json(data);
  } catch (err) {
    console.log(err);
    return NextResponse.json({
      error: 'An error occured1',
    });
  }
}
