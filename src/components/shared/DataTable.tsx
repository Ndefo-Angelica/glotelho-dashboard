import React, { useState } from 'react';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Search } from 'lucide-react';

interface Column {
  key: string;
  header: string;
  render?: (value: any, row: any) => React.ReactNode;
}

interface DataTableProps {
  data: any[];
  columns: Column[];
  searchable?: boolean;
  searchPlaceholder?: string;
  maxHeight?: string;
  className?: string;
}

export function DataTable({ 
  data, 
  columns, 
  searchable = true, 
  searchPlaceholder = "Search...", 
  maxHeight = "500px",
  className = ""
}: DataTableProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter data based on search query
  const filteredData = data.filter(item => 
    Object.values(item).some(value => 
      String(value).toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <div className={`bg-white rounded-lg border border-gray-200 ${className}`}>
      {/* Search Bar */}
      {searchable && (
        <div className="p-6 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      )}

      {/* Table with Scrollbar */}
      <div className="overflow-auto" style={{ maxHeight }}>
        <table className="w-full">
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredData.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                {columns.map((column) => (
                  <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm">
                    {column.render ? column.render(row[column.key], row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
            {filteredData.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-8 text-center text-gray-500"
                >
                  {searchQuery ? 'No matching records found' : 'No data available'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer with total count */}
      <div className="px-6 py-3 border-t border-gray-200 bg-gray-50 text-sm text-gray-500">
        Total: {filteredData.length} entries
        {searchQuery && ` (filtered from ${data.length} total)`}
      </div>
    </div>
  );
}

// Helper function to create status badges
export function StatusBadge({ status, variant }: { status: string, variant?: 'default' | 'success' | 'warning' | 'destructive' }) {
  const getVariant = () => {
    switch (status.toLowerCase()) {
      case 'active':
      case 'online':
      case 'delivered':
      case 'completed':
      case 'verified':
        return 'default';
      case 'pending':
      case 'processing':
      case 'in-transit':
      case 'in transit':
        return 'secondary';
      case 'cancelled':
      case 'offline':
      case 'failed':
        return 'destructive';
      default:
        return variant || 'default';
    }
  };

  return (
    <Badge variant={getVariant()}>
      {status}
    </Badge>
  );
}