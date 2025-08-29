import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Separator } from '../ui/seperator';
import { Progress } from '../ui/progress';
import { 
  RotateCcw, 
  Plus, 
  Search, 
  Package, 
  Calendar, 
  DollarSign, 
  FileText,
  Truck,
  CheckCircle,
  Clock,
  AlertTriangle,
  Upload,
  Camera,
  MessageSquare,
  ShoppingBag,
  RefreshCw,
  Eye,
  Download
} from 'lucide-react';

interface ReturnRequest {
  id: string;
  orderId: string;
  productName: string;
  productImage?: string;
  reason: string;
  status: 'initiated' | 'approved' | 'rejected' | 'pickup-scheduled' | 'picked-up' | 'processing' | 'refunded' | 'exchanged';
  requestDate: string;
  expectedRefund: number;
  refundMethod: string;
  trackingNumber?: string;
  estimatedProcessing?: string;
  notes?: string;
}

const mockReturns: ReturnRequest[] = [
  {
    id: 'RET-001',
    orderId: 'ORD-12345',
    productName: 'Wireless Bluetooth Headphones',
    reason: 'Defective product',
    status: 'pickup-scheduled',
    requestDate: '2024-01-10',
    expectedRefund: 89.99,
    refundMethod: 'Original payment method',
    trackingNumber: 'TRK-ABC123',
    estimatedProcessing: '3-5 business days',
    notes: 'Audio cuts out intermittently'
  },
  {
    id: 'RET-002',
    orderId: 'ORD-12340',
    productName: 'Cotton T-Shirt - Blue - Size M',
    reason: 'Wrong size received',
    status: 'processing',
    requestDate: '2024-01-08',
    expectedRefund: 24.99,
    refundMethod: 'Store credit',
    trackingNumber: 'TRK-DEF456',
    estimatedProcessing: '2-3 business days'
  },
  {
    id: 'RET-003',
    orderId: 'ORD-12346',
    productName: 'Laptop Bag - Black',
    reason: 'Not as described',
    status: 'refunded',
    requestDate: '2024-01-05',
    expectedRefund: 45.50,
    refundMethod: 'Glotelho Pay Wallet',
    notes: 'Different material than advertised'
  }
];

const returnReasons = [
  'Defective product',
  'Wrong item received',
  'Wrong size/color',
  'Not as described',
  'Damaged during shipping',
  'Changed mind',
  'Product not compatible',
  'Quality issues',
  'Missing parts/accessories',
  'Other'
];

export function ReturnAssistanceTab() {
  const [returns, setReturns] = useState<ReturnRequest[]>(mockReturns);
  const [selectedReturn, setSelectedReturn] = useState<ReturnRequest | null>(null);
  const [isNewReturnDialogOpen, setIsNewReturnDialogOpen] = useState(false);
  const [searchOrderId, setSearchOrderId] = useState('');
  const [newReturnForm, setNewReturnForm] = useState({
    orderId: '',
    productName: '',
    reason: '',
    refundMethod: '',
    description: '',
    images: [] as File[]
  });

  const handleViewReturn = (returnRequest: ReturnRequest) => {
    setSelectedReturn(returnRequest);
  };

  const handleSearchOrder = () => {
    // Simulate order search
    if (searchOrderId) {
      setNewReturnForm(prev => ({ ...prev, orderId: searchOrderId }));
      setIsNewReturnDialogOpen(true);
    }
  };

  const handleCreateReturn = () => {
    const newReturn: ReturnRequest = {
      id: `RET-${String(returns.length + 1).padStart(3, '0')}`,
      orderId: newReturnForm.orderId,
      productName: newReturnForm.productName,
      reason: newReturnForm.reason,
      status: 'initiated',
      requestDate: new Date().toISOString().split('T')[0],
      expectedRefund: 0, // Would be calculated based on order
      refundMethod: newReturnForm.refundMethod,
      estimatedProcessing: '3-5 business days',
      notes: newReturnForm.description
    };

    setReturns(prev => [newReturn, ...prev]);
    setIsNewReturnDialogOpen(false);
    setNewReturnForm({
      orderId: '',
      productName: '',
      reason: '',
      refundMethod: '',
      description: '',
      images: []
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'initiated':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'pickup-scheduled':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'picked-up':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'refunded':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'exchanged':
        return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusProgress = (status: string) => {
    switch (status) {
      case 'initiated': return 10;
      case 'approved': return 25;
      case 'pickup-scheduled': return 40;
      case 'picked-up': return 60;
      case 'processing': return 80;
      case 'refunded': return 100;
      case 'exchanged': return 100;
      case 'rejected': return 0;
      default: return 0;
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setNewReturnForm(prev => ({ ...prev, images: [...prev.images, ...files] }));
  };

  return (
    <div className="h-full overflow-auto bg-gray-50">
      <div className="p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Return Assistance</h2>
            <p className="text-gray-600 mt-1">Manage your product returns and exchanges</p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline"
              onClick={() => setIsNewReturnDialogOpen(true)}
            >
              <Plus className="h-4 w-4 mr-2" />
              Request Return
            </Button>
          </div>
        </div>

        {/* Quick Search */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5 text-blue-600" />
              Quick Return Request
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <div className="flex-1">
                <Input
                  placeholder="Enter your Order ID (e.g., ORD-12345)"
                  value={searchOrderId}
                  onChange={(e) => setSearchOrderId(e.target.value)}
                />
              </div>
              <Button 
                onClick={handleSearchOrder}
                disabled={!searchOrderId}
                className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90"
              >
                <Search className="h-4 w-4 mr-2" />
                Find Order
              </Button>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Enter your order ID to quickly start a return request for your recent purchases.
            </p>
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <RotateCcw className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-600">Total Returns</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-1">{returns.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-yellow-600" />
                <span className="text-sm font-medium text-gray-600">In Progress</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {returns.filter(r => !['refunded', 'exchanged', 'rejected'].includes(r.status)).length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-sm font-medium text-gray-600">Completed</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {returns.filter(r => ['refunded', 'exchanged'].includes(r.status)).length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-emerald-600" />
                <span className="text-sm font-medium text-gray-600">Total Refunded</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ${returns
                  .filter(r => r.status === 'refunded')
                  .reduce((sum, r) => sum + r.expectedRefund, 0)
                  .toFixed(2)}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Return Requests List */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Your Return Requests</h3>
          {returns.map((returnRequest) => (
            <Card key={returnRequest.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="flex items-center gap-2">
                        <Package className="h-4 w-4 text-gray-400" />
                        <span className="font-medium text-gray-900">{returnRequest.id}</span>
                      </div>
                      <Badge className={`${getStatusColor(returnRequest.status)} border`}>
                        {returnRequest.status.replace('-', ' ')}
                      </Badge>
                    </div>
                    
                    <h4 className="font-semibold text-gray-900 mb-2">{returnRequest.productName}</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <ShoppingBag className="h-3 w-3" />
                        Order: {returnRequest.orderId}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(returnRequest.requestDate).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-3 w-3" />
                        ${returnRequest.expectedRefund.toFixed(2)}
                      </div>
                      <div className="flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        {returnRequest.reason}
                      </div>
                      {returnRequest.trackingNumber && (
                        <div className="flex items-center gap-1">
                          <Truck className="h-3 w-3" />
                          {returnRequest.trackingNumber}
                        </div>
                      )}
                      {returnRequest.estimatedProcessing && (
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {returnRequest.estimatedProcessing}
                        </div>
                      )}
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{getStatusProgress(returnRequest.status)}%</span>
                      </div>
                      <Progress value={getStatusProgress(returnRequest.status)} className="h-2" />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleViewReturn(returnRequest)}
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                    {returnRequest.trackingNumber && (
                      <Button size="sm" variant="outline">
                        <Truck className="h-3 w-3 mr-1" />
                        Track
                      </Button>
                    )}
                    {returnRequest.status === 'initiated' && (
                      <Button size="sm" variant="outline">
                        <RefreshCw className="h-3 w-3 mr-1" />
                        Cancel
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {returns.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <RotateCcw className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Return Requests</h3>
                <p className="text-gray-600 mb-4">You haven't requested any returns yet.</p>
                <Button 
                  onClick={() => setIsNewReturnDialogOpen(true)}
                  className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Request Your First Return
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* New Return Dialog */}
        <Dialog open={isNewReturnDialogOpen} onOpenChange={setIsNewReturnDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <RotateCcw className="h-5 w-5 text-[#C89F3C]" />
                Request Product Return
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="orderId">Order ID</Label>
                  <Input
                    id="orderId"
                    placeholder="ORD-12345"
                    value={newReturnForm.orderId}
                    onChange={(e) => setNewReturnForm(prev => ({ ...prev, orderId: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="productName">Product Name</Label>
                  <Input
                    id="productName"
                    placeholder="Enter product name"
                    value={newReturnForm.productName}
                    onChange={(e) => setNewReturnForm(prev => ({ ...prev, productName: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="reason">Return Reason</Label>
                <Select 
                  value={newReturnForm.reason} 
                  onValueChange={(value) => setNewReturnForm(prev => ({ ...prev, reason: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select reason for return" />
                  </SelectTrigger>
                  <SelectContent>
                    {returnReasons.map((reason) => (
                      <SelectItem key={reason} value={reason}>
                        {reason}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="refundMethod">Preferred Refund Method</Label>
                <Select 
                  value={newReturnForm.refundMethod} 
                  onValueChange={(value) => setNewReturnForm(prev => ({ ...prev, refundMethod: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select refund method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="original">Original Payment Method</SelectItem>
                    <SelectItem value="wallet">Glotelho Pay Wallet</SelectItem>
                    <SelectItem value="store-credit">Store Credit</SelectItem>
                    <SelectItem value="exchange">Product Exchange</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Please describe the issue or provide additional details..."
                  value={newReturnForm.description}
                  onChange={(e) => setNewReturnForm(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>

              <div>
                <Label htmlFor="images">Upload Images (Optional)</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                  <div className="text-center">
                    <Camera className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-600 mb-2">Upload photos of the product issue</p>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => document.getElementById('image-upload')?.click()}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Choose Files
                    </Button>
                  </div>
                  {newReturnForm.images.length > 0 && (
                    <div className="mt-3">
                      <p className="text-sm text-gray-600 mb-2">Selected images:</p>
                      <div className="flex flex-wrap gap-2">
                        {newReturnForm.images.map((file, index) => (
                          <Badge key={index} variant="outline">
                            {file.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <Separator />

              <div className="bg-yellow-50 p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-900">Return Policy</span>
                </div>
                <p className="text-xs text-yellow-700">
                  Returns are accepted within 30 days of purchase. Items must be in original condition. 
                  Shipping costs may apply for non-defective returns.
                </p>
              </div>

              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setIsNewReturnDialogOpen(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleCreateReturn}
                  disabled={!newReturnForm.orderId || !newReturnForm.productName || !newReturnForm.reason}
                  className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90"
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Submit Return Request
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Return Details Dialog */}
        {selectedReturn && (
          <Dialog open={!!selectedReturn} onOpenChange={() => setSelectedReturn(null)}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Return Request Details</DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{selectedReturn.productName}</h3>
                    <p className="text-sm text-gray-600">Return ID: {selectedReturn.id}</p>
                  </div>
                  <Badge className={`${getStatusColor(selectedReturn.status)} border`}>
                    {selectedReturn.status.replace('-', ' ')}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-gray-600">Order ID</span>
                      <p className="text-sm">{selectedReturn.orderId}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-600">Return Reason</span>
                      <p className="text-sm">{selectedReturn.reason}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-600">Request Date</span>
                      <p className="text-sm">{new Date(selectedReturn.requestDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-gray-600">Expected Refund</span>
                      <p className="text-sm">${selectedReturn.expectedRefund.toFixed(2)}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-600">Refund Method</span>
                      <p className="text-sm">{selectedReturn.refundMethod}</p>
                    </div>
                    {selectedReturn.estimatedProcessing && (
                      <div>
                        <span className="text-sm font-medium text-gray-600">Estimated Processing</span>
                        <p className="text-sm">{selectedReturn.estimatedProcessing}</p>
                      </div>
                    )}
                  </div>
                </div>

                {selectedReturn.trackingNumber && (
                  <div>
                    <span className="text-sm font-medium text-gray-600">Tracking Number</span>
                    <p className="text-sm font-mono">{selectedReturn.trackingNumber}</p>
                  </div>
                )}

                {selectedReturn.notes && (
                  <div>
                    <span className="text-sm font-medium text-gray-600">Notes</span>
                    <p className="text-sm">{selectedReturn.notes}</p>
                  </div>
                )}

                <div>
                  <span className="text-sm font-medium text-gray-600 mb-2 block">Return Progress</span>
                  <Progress value={getStatusProgress(selectedReturn.status)} className="h-3" />
                  <p className="text-xs text-gray-500 mt-1">{getStatusProgress(selectedReturn.status)}% Complete</p>
                </div>

                <div className="flex gap-2 justify-end">
                  {selectedReturn.trackingNumber && (
                    <Button variant="outline">
                      <Truck className="h-4 w-4 mr-2" />
                      Track Package
                    </Button>
                  )}
                  <Button variant="outline">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Contact Support
                  </Button>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Download Receipt
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
}