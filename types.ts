export interface DataRecord {
  id: number;
  name: string;
  title: string;
  category: string;
  department: string;
  status: string;
  location: string;
  email: string;
  phone: string;
  salary: number;
  experience: number;
  rating: number;
  created_date: string;
  last_login: string;
  description: string;
  tags: string[];
  priority: string;
  progress: number;
}

export interface ApiResponse {
  data: DataRecord[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface FilterOptions {
  category?: string;
  department?: string;
  status?: string;
  location?: string;
  priority?: string;
}

export interface SortOptions {
  field: keyof DataRecord;
  order: 'asc' | 'desc';
}

export interface SearchParams {
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  category?: string;
  department?: string;
  status?: string;
  location?: string;
  priority?: string;
}

export type ViewMode = 'card' | 'row';
