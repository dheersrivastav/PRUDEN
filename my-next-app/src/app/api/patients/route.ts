import { NextResponse } from 'next/server';
import patientsData from '../../../../data/MOCK_DATA 1.json'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get('limit') || '10');
  const offset = parseInt(searchParams.get('offset') || '0');

  const paginatedData = patientsData.slice(offset, offset + limit);

  return NextResponse.json(paginatedData);
}
