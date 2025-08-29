import { useState } from 'react';
import { DataTable } from '../shared/DataTable';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent } from '../ui/card';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import {  Users,  Eye,  Edit,  Ban, Phone, MapPin, Calendar, ShoppingBag, CreditCard, Star, MessageSquare} from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  joinDate: string;
  status: 'active' | 'inactive' | 'banned';
  totalOrders: number;
  totalSpent: number;
  lastOrder: string;
  rating: number;
  tags: string[];
  segment: 'premium' | 'regular' | 'new';
}

const mockCustomers: Customer[] = [
  {
    id: 'CUST-001',
    name: 'Jean Mballa',
    email: 'jean.mballa@email.cm',
    phone: '+237 690 123 456',
    address: 'Bastos District, Yaoundé, Cameroon',
    joinDate: '2023-01-15',
    status: 'active',
    totalOrders: 24,
    totalSpent: 289050,
    lastOrder: '2024-01-10',
    rating: 4.8,
    tags: ['Premium', 'Frequent Buyer'],
    segment: 'premium'
  },
  {
    id: 'CUST-002',
    name: 'Marie Ngo',
    email: 'marie.ngo@email.cm',
    phone: '+237 677 234 567',
    address: 'Bonanjo, Douala, Cameroon',
    joinDate: '2023-06-20',
    status: 'active',
    totalOrders: 8,
    totalSpent: 65025,
    lastOrder: '2024-01-08',
    rating: 4.5,
    tags: ['Regular'],
    segment: 'regular'
  },
  {
    id: 'CUST-003',
    name: 'Aminata Fofana',
    email: 'aminata.fofana@email.cm',
    phone: '+237 650 345 678',
    address: 'Central Market, Bafoussam, Cameroon',
    joinDate: '2024-01-01',
    status: 'active',
    totalOrders: 2,
    totalSpent: 12599,
    lastOrder: '2024-01-05',
    rating: 4.2,
    tags: ['New Customer'],
    segment: 'new'
  },
  {
    id: 'CUST-004',
    name: 'Paul Essomba',
    email: 'paul.essomba@email.cm',
    phone: '+237 695 456 789',
    address: 'Mvog-Ada, Yaoundé, Cameroon',
    joinDate: '2022-08-10',
    status: 'inactive',
    totalOrders: 15,
    totalSpent: 125075,
    lastOrder: '2023-11-15',
    rating: 3.9,
    tags: ['Inactive'],
    segment: 'regular'
  },
  {
    id: 'CUST-005',
    name: 'Fatou Ndiaye',
    email: 'fatou.ndiaye@email.cm',
    phone: '+237 681 567 890',
    address: 'Domayo, Maroua, Cameroon',
    joinDate: '2023-03-22',
    status: 'active',
    totalOrders: 12,
    totalSpent: 87340,
    lastOrder: '2024-01-12',
    rating: 4.6,
    tags: ['Mobile Money', 'Loyal'],
    segment: 'regular'
  },
  {
    id: 'CUST-006',
    name: 'Olivier Tchinda',
    email: 'olivier.tchinda@email.cm',
    phone: '+237 654 321 098',
    address: 'Mile 4, Bamenda, Cameroon',
    joinDate: '2023-09-15',
    status: 'active',
    totalOrders: 6,
    totalSpent: 45780,
    lastOrder: '2024-01-07',
    rating: 4.3,
    tags: ['English-speaking'],
    segment: 'regular'
  }
];

export function CustomersTab() {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterSegment, setFilterSegment] = useState<string>('all');

  const handleViewCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
  };

  const handleEditCustomer = (customer: Customer) => {
    console.log('Edit customer:', customer.id);
  };

  const handleBanCustomer = (customer: Customer) => {
    setCustomers(prev => 
      prev.map(c => 
        c.id === customer.id 
          ? { ...c, status: c.status === 'banned' ? 'active' : 'banned' }
          : c
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'inactive':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'banned':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSegmentColor = (segment: string) => {
    switch (segment) {
      case 'premium':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'regular':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'new':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredCustomers = customers.filter(customer => {
    const statusMatch = filterStatus === 'all' || customer.status === filterStatus;
    const segmentMatch = filterSegment === 'all' || customer.segment === filterSegment;
    return statusMatch && segmentMatch;
  });

  const columns = [
    {
      key: 'customer',
      header: 'Customer',
      render: (_value: any, row: Customer) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-[#C89F3C]/10 text-[#C89F3C]">
              {row.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-gray-900">{row.name}</p>
            <p className="text-sm text-gray-500">{row.email}</p>
            <p className="text-xs text-gray-400">{row.phone}</p>
          </div>
        </div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      render: (value: string) => (
        <Badge className={`${getStatusColor(value)} border capitalize`}>
          {value}
        </Badge>
      )
    },
    
    {
      key: 'totalOrders',
      header: 'Orders',
      render: (value: number) => (
        <div className="flex items-center gap-1">
          <ShoppingBag className="h-3 w-3 text-gray-400" />
          <span className="font-medium">{value}</span>
        </div>
      )
    },
    {
      key: 'totalSpent',
      header: 'Total Spent',
      render: (value: number) => (
        <div className="flex items-center gap-1">
          <CreditCard className="h-3 w-3 text-gray-400" />
          <span className="font-medium">{value.toLocaleString()} XAF</span>
        </div>
      )
    },
    
    {
      key: 'joinDate',
      header: 'Join Date',
      render: (value: string) => (
        <div className="flex items-center gap-1">
          <Calendar className="h-3 w-3 text-gray-400" />
          <span className="text-sm">{new Date(value).toLocaleDateString()}</span>
        </div>
      )
    },
   
    {
      key: 'actions',
      header: 'Actions',
      render: (_value: any, row: Customer) => (
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleViewCustomer(row)}
          >
            <Eye className="h-3 w-3 mr-1" />
            View
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleEditCustomer(row)}
          >
            <Edit className="h-3 w-3 mr-1" />
            Edit
          </Button>
          <Button
            size="sm"
            variant={row.status === 'banned' ? 'default' : 'destructive'}
            onClick={() => handleBanCustomer(row)}
          >
            <Ban className="h-3 w-3 mr-1" />
            {row.status === 'banned' ? 'Unban' : 'Ban'}
          </Button>
        </div>
      )
    }
  ];

  return (
    <div className="h-full overflow-auto bg-gray-50">
      <div className="p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Customer Management</h2>
            <p className="text-gray-600 mt-1">Manage and monitor customer accounts and their activities</p>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-600">Total Customers</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-1">{customers.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-green-600"></div>
                </div>
                <span className="text-sm font-medium text-gray-600">Active</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {customers.filter(c => c.status === 'active').length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-600">Premium</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {customers.filter(c => c.segment === 'premium').length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-green-600" />
                <span className="text-sm font-medium text-gray-600">Total Revenue</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {customers.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString()} XAF
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
              <SelectItem value="banned">Banned</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterSegment} onValueChange={setFilterSegment}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by segment" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Segments</SelectItem>
              <SelectItem value="premium">Premium</SelectItem>
              <SelectItem value="regular">Regular</SelectItem>
              <SelectItem value="new">New</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="bg-white rounded-lg shadow-sm">
          <DataTable
            data={filteredCustomers}
            columns={columns}
            searchPlaceholder="Search customers by name, email, or phone..."
          />
        </div>

        {/* Customer Details Dialog */}
        {selectedCustomer && (
          <Dialog open={!!selectedCustomer} onOpenChange={() => setSelectedCustomer(null)}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Customer Details</DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback className="bg-[#C89F3C]/10 text-[#C89F3C]">
                      {selectedCustomer.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-semibold">{selectedCustomer.name}</h3>
                    <p className="text-gray-600">{selectedCustomer.email}</p>
                    <div className="flex gap-2 mt-2">
                      <Badge className={`${getStatusColor(selectedCustomer.status)} border`}>
                        {selectedCustomer.status}
                      </Badge>
                      <Badge className={`${getSegmentColor(selectedCustomer.segment)} border`}>
                        {selectedCustomer.segment}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">{selectedCustomer.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">{selectedCustomer.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">Joined {new Date(selectedCustomer.joinDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">{selectedCustomer.totalOrders} orders</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">{selectedCustomer.totalSpent.toLocaleString()} XAF spent</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm">{selectedCustomer.rating} rating</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCustomer.tags.map((tag, index) => (
                      <Badge key={index} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Contact Customer
                  </Button>
                  <Button variant="outline">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Details
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}

        {/* Create Customer Dialog */}
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Customer</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="Enter first name" />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Enter last name" />
                </div>
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="Enter email address" />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" placeholder="Enter phone number" />
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea id="address" placeholder="Enter full address" />
              </div>
              <div>
                <Label htmlFor="segment">Customer Segment</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select segment" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New Customer</SelectItem>
                    <SelectItem value="regular">Regular</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90">
                  Create Customer
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}