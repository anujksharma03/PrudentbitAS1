import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

export default function LoadingSpinner({ size = 'md', text }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8'
  };

  return (
    <div className="flex items-center justify-center p-4">
      <div className="flex items-center space-x-2">
        <Loader2 className={`animate-spin text-blue-600 $${sizeClasses[size]}`} />
        {text && <span className="text-gray-600">{text}</span>}
      </div>
    </div>
  );
}

// Loading skeleton for cards
export function CardSkeleton() {
  return (
    <div className="bg-white rounded-lg border p-6 space-y-4">
      <div className="flex items-start justify-between">
        <div className="space-y-2 flex-1">
          <div className="h-5 bg-gray-200 rounded loading-shimmer w-3/4"></div>
          <div className="h-4 bg-gray-200 rounded loading-shimmer w-1/2"></div>
        </div>
        <div className="h-6 w-16 bg-gray-200 rounded loading-shimmer"></div>
      </div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded loading-shimmer"></div>
        <div className="h-4 bg-gray-200 rounded loading-shimmer w-5/6"></div>
      </div>
      <div className="flex justify-between items-center">
        <div className="h-4 bg-gray-200 rounded loading-shimmer w-24"></div>
        <div className="h-4 bg-gray-200 rounded loading-shimmer w-16"></div>
      </div>
    </div>
  );
}

// Loading skeleton for rows
export function RowSkeleton() {
  return (
    <tr className="bg-white">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="h-4 bg-gray-200 rounded loading-shimmer w-32"></div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="h-4 bg-gray-200 rounded loading-shimmer w-24"></div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="h-4 bg-gray-200 rounded loading-shimmer w-20"></div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="h-4 bg-gray-200 rounded loading-shimmer w-28"></div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="h-4 bg-gray-200 rounded loading-shimmer w-16"></div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="h-4 bg-gray-200 rounded loading-shimmer w-20"></div>
      </td>
    </tr>
  );
}
