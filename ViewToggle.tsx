import React from 'react';
import { Grid, List } from 'lucide-react';
import { ViewMode } from '../types';

interface ViewToggleProps {
  viewMode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export default function ViewToggle({ viewMode, onChange }: ViewToggleProps) {
  return (
    <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
      <button
        onClick={() => onChange('card')}
        className={`inline-flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors $${
          viewMode === 'card'
            ? 'bg-white text-gray-900 shadow-sm'
            : 'text-gray-600 hover:text-gray-900'
        }`}
      >
        <Grid className="h-4 w-4 mr-2" />
        Cards
      </button>
      <button
        onClick={() => onChange('row')}
        className={`inline-flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors $${
          viewMode === 'row'
            ? 'bg-white text-gray-900 shadow-sm'
            : 'text-gray-600 hover:text-gray-900'
        }`}
      >
        <List className="h-4 w-4 mr-2" />
        Rows
      </button>
    </div>
  );
}
