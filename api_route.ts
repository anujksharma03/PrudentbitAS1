import { NextRequest, NextResponse } from 'next/server';
import { DataRecord, ApiResponse } from '../../../types';
import data from '../../../data.json';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // Extract query parameters
    const search = searchParams.get('search') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const sortBy = searchParams.get('sortBy') || 'id';
    const sortOrder = (searchParams.get('sortOrder') || 'asc') as 'asc' | 'desc';

    // Filter parameters
    const category = searchParams.get('category');
    const department = searchParams.get('department');
    const status = searchParams.get('status');
    const location = searchParams.get('location');
    const priority = searchParams.get('priority');

    let filteredData: DataRecord[] = [...data as DataRecord[]];

    // Apply search filter
    if (search) {
      const searchLower = search.toLowerCase();
      filteredData = filteredData.filter(item =>
        item.name.toLowerCase().includes(searchLower) ||
        item.title.toLowerCase().includes(searchLower) ||
        item.email.toLowerCase().includes(searchLower) ||
        item.description.toLowerCase().includes(searchLower) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }

    // Apply filters
    if (category) {
      filteredData = filteredData.filter(item => item.category === category);
    }
    if (department) {
      filteredData = filteredData.filter(item => item.department === department);
    }
    if (status) {
      filteredData = filteredData.filter(item => item.status === status);
    }
    if (location) {
      filteredData = filteredData.filter(item => item.location === location);
    }
    if (priority) {
      filteredData = filteredData.filter(item => item.priority === priority);
    }

    // Apply sorting
    filteredData.sort((a, b) => {
      const aValue = a[sortBy as keyof DataRecord];
      const bValue = b[sortBy as keyof DataRecord];

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortOrder === 'asc' 
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
      }

      return 0;
    });

    // Calculate pagination
    const total = filteredData.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedData = filteredData.slice(startIndex, endIndex);

    const response: ApiResponse = {
      data: paginatedData,
      total,
      page,
      limit,
      totalPages
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
