import { DataTable} from '../shared/DataTable';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Package, Calendar, MapPin, CheckCircle, Truck, Clock } from 'lucide-react';

interface Order {
  id: string;
  product: string;
  date: string;
  total: string;
  items: number;
  status: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
}

const recentOrders: Order[] = [
  { 
    id: 'ORD-001', 
    product: 'Wireless Headphones Pro', 
    status: 'delivered', 
    date: '2024-01-15', 
    total: '$129.99', 
    items: 2,
    trackingNumber: 'TRK-WH001',
    estimatedDelivery: 'Delivered'
  },
  { 
    id: 'ORD-002', 
    product: 'Smartphone Case Premium', 
    status: 'in-transit', 
    date: '2024-01-18', 
    total: '$89.50', 
    items: 1,
    trackingNumber: 'TRK-SC002',
    estimatedDelivery: 'Tomorrow by 6 PM'
  },
  { 
    id: 'ORD-003', 
    product: 'Laptop Bundle Complete', 
    status: 'processing', 
    date: '2024-01-20', 
    total: '$249.99', 
    items: 3,
    trackingNumber: 'TRK-LB003',
    estimatedDelivery: 'Processing'
  },
  { 
    id: 'ORD-004', 
    product: 'Ergonomic Office Chair', 
    status: 'delivered', 
    date: '2024-01-12', 
    total: '$189.99', 
    items: 1,
    trackingNumber: 'TRK-EOC004',
    estimatedDelivery: 'Delivered'
  },
  { 
    id: 'ORD-005', 
    product: 'Gaming Keyboard RGB', 
    status: 'cancelled', 
    date: '2024-01-22', 
    total: '$79.99', 
    items: 1,
    trackingNumber: 'TRK-GK005',
    estimatedDelivery: 'Cancelled'
  }
];

export function RecentOrdersTable() {
  const columns = [
    {
      key: 'id',
      header: 'Order ID',
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <Package className="w-4 h-4 text-[#1e3a8a]" />
          <span className="font-medium">{value}</span>
        </div>
      )
    },
    {
      key: 'product',
      header: 'Product',
      render: (value: string) => (
        <div>
          <p className="font-medium text-gray-900">{value}</p>
        </div>
      )
    },
    {
      key: 'date',
      header: 'Order Date',
      render: (value: string) => (
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Calendar className="w-3 h-3" />
          {value}
        </div>
      )
    },
    {
      key: 'items',
      header: 'Items',
      render: (value: number) => (
        <span className="text-sm text-gray-600">{value} item{value > 1 ? 's' : ''}</span>
      )
    },
    {
      key: 'total',
      header: 'Total',
      render: (value: string) => (
        <span className="font-semibold text-gray-900">{value}</span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      render: (value: string) => {
        const getStatusColor = (status: string) => {
          switch (status) {
            case 'delivered':
              return 'bg-green-100 text-green-800 border-green-200';
            case 'in-transit':
              return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'processing':
              return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'cancelled':
              return 'bg-red-100 text-red-800 border-red-200';
            default:
              return 'bg-gray-100 text-gray-800 border-gray-200';
          }
        };

        const getStatusIcon = (status: string) => {
          switch (status) {
            case 'delivered':
              return <CheckCircle className="w-3 h-3 mr-1" />;
            case 'in-transit':
              return <Truck className="w-3 h-3 mr-1" />;
            case 'processing':
              return <Clock className="w-3 h-3 mr-1" />;
            default:
              return null;
          }
        };

        return (
          <Badge className={`${getStatusColor(value)} border`}>
            {getStatusIcon(value)}
            {value.charAt(0).toUpperCase() + value.slice(1).replace('-', ' ')}
          </Badge>
        );
      }
    },
    {
      key: 'trackingNumber',
      header: 'Tracking',
      render: (value: string, row: Order) => (
        <div className="space-y-1">
          <p className="text-xs font-mono text-gray-500">{value}</p>
          <p className="text-xs text-gray-600">{row.estimatedDelivery}</p>
        </div>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_value: any, row: Order) => (
        <div className="flex gap-2">
          {row.status === 'in-transit' && (
            <Button size="sm" variant="outline" className="text-xs">
              <MapPin className="w-3 h-3 mr-1" />
              Track Live
            </Button>
          )}
          {row.status === 'delivered' && (
            <Button size="sm" variant="outline" className="text-xs">
              Reorder
            </Button>
          )}
          {row.status === 'processing' && (
            <Button size="sm" variant="outline" className="text-xs text-red-600 hover:text-red-700">
              Cancel
            </Button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">Recent Orders</h2>
        <p className="text-gray-600 mt-1">Track and manage your recent orders</p>
      </div>
      
      <DataTable
        data={recentOrders}
        columns={columns}
        searchPlaceholder="Search orders by ID, product, or tracking number..."
        className="shadow-lg"
      />
    </div>
  );
}