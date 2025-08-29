import { useState } from 'react';
import { DataTable } from '../shared/DataTable';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent } from '../ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { 
  CreditCard, 
  Download, 
  Receipt, 
  Calendar, 
  Plus,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  Shield,
  Wallet
} from 'lucide-react';

interface Transaction {
  id: string;
  type: 'payment' | 'refund' | 'charge';
  amount: number;
  status: 'completed' | 'pending' | 'failed' | 'cancelled';
  date: string;
  description: string;
  paymentMethod: string;
  orderId?: string;
  reference: string;
}

const mockTransactions: Transaction[] = [
  {
    id: 'TXN-001',
    type: 'payment',
    amount: 149950,
    status: 'completed',
    date: '2024-01-10',
    description: 'Order #ORD-12345 - Electronics Purchase',
    paymentMethod: 'Mobile Money',
    orderId: 'ORD-12345',
    reference: 'REF-ABC123'
  },
  {
    id: 'TXN-002',
    type: 'refund',
    amount: 44750,
    status: 'completed',
    date: '2024-01-08',
    description: 'Refund for Order #ORD-12340',
    paymentMethod: 'Orange Money',
    orderId: 'ORD-12340',
    reference: 'REF-DEF456'
  },
  {
    id: 'TXN-003',
    type: 'payment',
    amount: 78375,
    status: 'pending',
    date: '2024-01-07',
    description: 'Order #ORD-12346 - Clothing Items',
    paymentMethod: 'Glotelho Pay Wallet',
    orderId: 'ORD-12346',
    reference: 'REF-GHI789'
  },
  {
    id: 'TXN-004',
    type: 'payment',
    amount: 22500,
    status: 'failed',
    date: '2024-01-05',
    description: 'Order #ORD-12347 - Accessories',
    paymentMethod: 'Mobile Money',
    reference: 'REF-JKL012'
  }
];

export function RecentTransactionsTable() {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);


  const handleViewTransaction = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
  };

  const handleDownloadReceipt = (transaction: Transaction) => {
    console.log('Downloading receipt for:', transaction.id);
    // Simulate download
  };

  const handleMakePayment = () => {
    // Redirect to Glotelho Pay
    window.open('https://play.google.com/store/apps/details?id=cm.glotelho.glotelho_pay&hl=en-US&pli=1', '_blank');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'failed':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'cancelled':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'payment':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'refund':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'charge':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const columns = [
    {
      key: 'reference',
      header: 'Reference',
      render: (value: string, row: Transaction) => (
        <div>
          <p className="font-medium text-gray-900">{value}</p>
          <p className="text-xs text-gray-500">{row.id}</p>
        </div>
      )
    },
    {
      key: 'type',
      header: 'Type',
      render: (value: string) => (
        <Badge className={`${getTypeColor(value)} border capitalize`}>
          {value}
        </Badge>
      )
    },
    {
      key: 'amount',
      header: 'Amount',
      render: (value: number, row: Transaction) => (
        <div className="flex items-center gap-1">
          <span className={`font-medium ${
            row.type === 'refund' ? 'text-green-600' : 'text-gray-900'
          }`}>
            {row.type === 'refund' ? '+' : ''}XAF {value.toLocaleString()}
          </span>
        </div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      render: (value: string) => (
        <div className="flex items-center gap-2">
          {value === 'completed' && <CheckCircle className="h-3 w-3 text-green-600" />}
          {value === 'failed' && <XCircle className="h-3 w-3 text-red-600" />}
          {value === 'pending' && <Clock className="h-3 w-3 text-yellow-600" />}
          <Badge className={`${getStatusColor(value)} border capitalize`}>
            {value}
          </Badge>
        </div>
      )
    },
    {
      key: 'date',
      header: 'Date',
      render: (value: string) => (
        <div className="flex items-center gap-1">
          <Calendar className="h-3 w-3 text-gray-400" />
          <span className="text-sm">{new Date(value).toLocaleDateString()}</span>
        </div>
      )
    },
    {
      key: 'paymentMethod',
      header: 'Payment Method',
      render: (value: string) => (
        <div className="flex items-center gap-1">
          {value.includes('Visa') && <CreditCard className="h-3 w-3 text-blue-600" />}
          {value.includes('Mastercard') && <CreditCard className="h-3 w-3 text-red-600" />}
          {value.includes('Wallet') && <Wallet className="h-3 w-3 text-purple-600" />}
          <span className="text-sm">{value}</span>
        </div>
      )
    },
   
    {
      key: 'actions',
      header: 'Actions',
      render: (_value: any, row: Transaction) => (
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleViewTransaction(row)}
          >
            <Receipt className="h-3 w-3 mr-1" />
            View
          </Button>
          {row.status === 'completed' && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleDownloadReceipt(row)}
            >
              <Download className="h-3 w-3 mr-1" />
              Receipt
            </Button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="h-full overflow-auto bg-gray-50">
      <div className="p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Payment History</h2>
            <p className="text-gray-600 mt-1">View your transaction history and make new payments</p>
          </div>
          <Button 
            onClick={() => setIsPaymentDialogOpen(true)}
            className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/50"
          >
            <Plus className="h-4 w-4 mr-2" />
            Make Payment
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Wallet className="h-5 w-5 text-green-600" />
                <span className="text-sm font-medium text-gray-600">Total Spent</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                XAF {transactions
                  .filter(t => t.type === 'payment' && t.status === 'completed')
                  .reduce((sum, t) => sum + t.amount, 0)
                  .toLocaleString()}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <RefreshCw className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-600">Total Refunds</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                XAF {transactions
                  .filter(t => t.type === 'refund' && t.status === 'completed')
                  .reduce((sum, t) => sum + t.amount, 0)
                  .toLocaleString()}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-yellow-600" />
                <span className="text-sm font-medium text-gray-600">Pending</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {transactions.filter(t => t.status === 'pending').length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-emerald-600" />
                <span className="text-sm font-medium text-gray-600">Completed</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {transactions.filter(t => t.status === 'completed').length}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-white rounded-lg shadow-sm">
          <DataTable
            data={transactions}
            columns={columns}
            searchPlaceholder="Search transactions by reference, description, or payment method..."
          />
        </div>

        {/* Payment Dialog */}
        <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-[#C89F3C]" />
                Make a Payment
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-6 text-center">
              <div>
                <div className="flex justify-center mb-4">
                  <div className="h-16 w-16 bg-[#C89F3C] rounded-lg flex items-center justify-center">
                    <Wallet className="h-8 w-8 text-black" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure Payment with Glotelho Pay</h3>
                <p className="text-sm text-gray-600">
                  You'll be redirected to our secure payment platform to complete your transaction.
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-900">Protected by Glotelho Pay</span>
                </div>
                <ul className="text-xs text-blue-700 text-left space-y-1">
                  <li>• Bank-level security and encryption</li>
                  <li>• Support for Mobile Money, Orange Money</li>
                  <li>• Instant payment confirmation</li>
                  <li>• 24/7 customer support</li>
                </ul>
              </div>

              <div className="flex gap-2 justify-center">
                <Button variant="outline" onClick={() => setIsPaymentDialogOpen(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleMakePayment}
                  className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90"
                >
                  <CreditCard className="h-4 w-4 mr-2" />
                  Continue to Glotelho Pay
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Transaction Details Dialog */}
        {selectedTransaction && (
          <Dialog open={!!selectedTransaction} onOpenChange={() => setSelectedTransaction(null)}>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Transaction Details</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">Transaction ID</span>
                  <span className="text-sm font-mono">{selectedTransaction.id}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">Reference</span>
                  <span className="text-sm font-mono">{selectedTransaction.reference}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">Type</span>
                  <Badge className={`${getTypeColor(selectedTransaction.type)} border`}>
                    {selectedTransaction.type}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">Amount</span>
                  <span className="text-lg font-semibold">
                    {selectedTransaction.type === 'refund' ? '+' : ''}${selectedTransaction.amount.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">Status</span>
                  <Badge className={`${getStatusColor(selectedTransaction.status)} border`}>
                    {selectedTransaction.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">Date</span>
                  <span className="text-sm">{new Date(selectedTransaction.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">Payment Method</span>
                  <span className="text-sm">{selectedTransaction.paymentMethod}</span>
                </div>
                {selectedTransaction.orderId && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600">Order ID</span>
                    <span className="text-sm font-mono">{selectedTransaction.orderId}</span>
                  </div>
                )}
                <div>
                  <span className="text-sm font-medium text-gray-600">Description</span>
                  <p className="text-sm text-gray-900 mt-1">{selectedTransaction.description}</p>
                </div>
                
                {selectedTransaction.status === 'completed' && (
                  <div className="flex gap-2 justify-end pt-4">
                    <Button variant="outline" onClick={() => handleDownloadReceipt(selectedTransaction)}>
                      <Download className="h-4 w-4 mr-2" />
                      Download Receipt
                    </Button>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
}