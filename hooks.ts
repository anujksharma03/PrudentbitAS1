import { useState, useEffect, useCallback, useMemo } from 'react';
import { DataRecord, ApiResponse, SearchParams } from '../types';

// Custom hook for debounced values
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// Custom hook for data fetching with search, filter, and pagination
export function useDataFetch(params: SearchParams) {
  const [data, setData] = useState<DataRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const searchParams = new URLSearchParams();

      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          searchParams.append(key, value.toString());
        }
      });

      const response = await fetch(`/api/data?${searchParams.toString()}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse = await response.json();

      setData(result.data);
      setTotal(result.total);
      setTotalPages(result.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setData([]);
      setTotal(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, total, totalPages, refetch: fetchData };
}

// Custom hook for managing filter options
export function useFilterOptions() {
  const [options, setOptions] = useState<{
    categories: string[];
    departments: string[];
    statuses: string[];
    locations: string[];
    priorities: string[];
  }>({
    categories: [],
    departments: [],
    statuses: [],
    locations: [],
    priorities: []
  });

  useEffect(() => {
    // Fetch unique filter options
    const fetchOptions = async () => {
      try {
        const response = await fetch('/api/data?limit=1000'); // Get all data to extract unique values
        const result: ApiResponse = await response.json();

        const categories = [...new Set(result.data.map(item => item.category))].sort();
        const departments = [...new Set(result.data.map(item => item.department))].sort();
        const statuses = [...new Set(result.data.map(item => item.status))].sort();
        const locations = [...new Set(result.data.map(item => item.location))].sort();
        const priorities = [...new Set(result.data.map(item => item.priority))].sort();

        setOptions({
          categories,
          departments,
          statuses,
          locations,
          priorities
        });
      } catch (error) {
        console.error('Error fetching filter options:', error);
      }
    };

    fetchOptions();
  }, []);

  return options;
}
