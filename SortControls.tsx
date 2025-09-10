import React from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { SortOptions } from '../types';

interface SortControlsProps {
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  onChange: (sort: SortOptions) => void;
}

export default function SortControls({ sortBy, sortOrder, onChange }: SortControlsProps) {
  const sortFields = [
    { key: 'name', label: 'Name' },
    { key: 'title', label: 'Title' },
    { key: 'category', label: 'Category' },
    { key: 'department', label: 'Department' },
    { key: 'status', label: 'Status' },
    { key: 'location', label: 'Location' },
    { key: 'salary', label: 'Salary' },
    { key: 'experience', label: 'Experience' },
    { key: 'rating', label: 'Rating' },
    { key: 'created_date', label: 'Created Date' },
    { key: 'priority', label: 'Priority' },
    { key: 'progress', label: 'Progress' }
  ];

  const handleSortChange = (field: string) => {
    if (field === sortBy) {
      // Toggle order if same field
      onChange({ field: field as any, order: sortOrder === 'asc' ? 'desc' : 'asc' });
    } else {
      // New field, default to ascending
      onChange({ field: field as any, order: 'asc' });
    }
  };

  const getSortIcon = (field: string) => {
    if (field !== sortBy) {
      return <ArrowUpDown className="h-4 w-4 text-gray-400" />;
    }
    return sortOrder === 'asc' 
      ? <ArrowUp className="h-4 w-4 text-blue-600" />
      : <ArrowDown className="h-4 w-4 text-blue-600" />;
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Sort Options</h3>
      <div className="flex flex-wrap gap-2">
        {sortFields.map(field => (
          <button
            key={field.key}
            onClick={() => handleSortChange(field.key)}
            className={`inline-flex items-center px-3 py-2 border rounded-md text-sm font-medium transition-colors $${
              field.key === sortBy
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            {field.label}
            <span className="ml-1">
              {getSortIcon(field.key)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
