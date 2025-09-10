'use client';

import React, { useState, useMemo } from 'react';
import { useDebounce, useDataFetch, useFilterOptions } from '../hooks';
import { FilterOptions, SortOptions, ViewMode } from '../types';
import SearchBar from '../SearchBar';
import FilterPanel from '../FilterPanel';
import SortControls from '../SortControls';
import ViewToggle from '../ViewToggle';
import DataCard from '../DataCard';
import DataTable from '../DataTable';
import Pagination from '../Pagination';
import LoadingSpinner, { CardSkeleton, RowSkeleton } from '../LoadingSpinner';
import { AlertCircle, BarChart3 } from 'lucide-react';

export default function HomePage() {
  // State management
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({});
  const [sortBy, setSortBy] = useState('id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [viewMode, setViewMode] = useState<ViewMode>('card');

  // Debounced search to improve performance
  const debouncedSearch = useDebounce(search, 300);

  // Build search params
  const searchParams = useMemo(() => ({
    search: debouncedSearch,
    page,
    limit,
    sortBy,
    sortOrder,
    ...filters,
  }), [debouncedSearch, page, limit, sortBy, sortOrder, filters]);

  // Fetch data using custom hook
  const { data, loading, error, total, totalPages } = useDataFetch(searchParams);

  // Get filter options
  const filterOptions = useFilterOptions();

  // Event handlers
  const handleSortChange = (sort: SortOptions) => {
    setSortBy(sort.field);
    setSortOrder(sort.order);
    setPage(1); // Reset to first page when sorting changes
  };

  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page when filters change
  };

  const handleSearchChange = (newSearch: string) => {
    setSearch(newSearch);
    setPage(1); // Reset to first page when search changes
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    // Scroll to top when changing pages
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when limit changes
  };

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Data</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center space-x-3">
          <BarChart3 className="h-8 w-8 text-blue-600" />
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Data Dashboard</h2>
            <p className="text-gray-600">
              {loading ? 'Loading...' : `Showing ${data.length} of ${total} records`}
            </p>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex-1 max-w-md">
            <SearchBar
              value={search}
              onChange={handleSearchChange}
              placeholder="Search by name, title, email, description, or tags..."
            />
          </div>
          <ViewToggle viewMode={viewMode} onChange={setViewMode} />
        </div>
      </div>

      {/* Filters */}
      <FilterPanel
        filters={filters}
        onChange={handleFilterChange}
        options={filterOptions}
      />

      {/* Sort Controls */}
      <SortControls
        sortBy={sortBy}
        sortOrder={sortOrder}
        onChange={handleSortChange}
      />

      {/* Data Display */}
      {loading ? (
        <div className="space-y-6">
          {viewMode === 'card' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: limit }, (_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <div className="bg-white shadow-sm rounded-lg overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {Array.from({ length: limit }, (_, i) => (
                    <RowSkeleton key={i} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : data.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
          <div className="text-gray-400 mb-4">
            <BarChart3 className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
          <p className="text-gray-600 mb-4">
            Try adjusting your search criteria or filters to find what you're looking for.
          </p>
          <button
            onClick={() => {
              setSearch('');
              setFilters({});
              setPage(1);
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <>
          {viewMode === 'card' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.map((record) => (
                <DataCard key={record.id} record={record} />
              ))}
            </div>
          ) : (
            <DataTable
              data={data}
              sortBy={sortBy}
              sortOrder={sortOrder}
              onSort={(field) => {
                handleSortChange({
                  field: field as any,
                  order: field === sortBy && sortOrder === 'asc' ? 'desc' : 'asc'
                });
              }}
            />
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              itemsPerPage={limit}
              onItemsPerPageChange={handleLimitChange}
              totalItems={total}
            />
          )}
        </>
      )}
    </div>
  );
}
