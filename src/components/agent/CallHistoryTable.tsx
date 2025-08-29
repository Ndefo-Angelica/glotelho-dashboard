import { DataTable } from '../shared/DataTable';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';
import {
  Phone,
  PhoneIncoming,
  PhoneOutgoing,
  PhoneMissed,
  Clock,
  User,
  Calendar,
  Download,
  Star} from 'lucide-react';

interface CallRecord {
  id: string;
  customer: {
    name: string;
    phone: string;
    email: string;
  };
  type: 'incoming' | 'outgoing' | 'missed';
  status: 'completed' | 'missed' | 'busy' | 'no-answer';
  startTime: string;
  endTime?: string;
  duration: string;
  outcome: string;
  rating?: number;
  notes?: string;
  followUpRequired: boolean;
}

const callHistory: CallRecord[] = [
  {
    id: 'CALL-001',
    customer: {
      name: 'Nkomo Mbah',
      phone: '+237 6 75 45 23 12',
      email: 'nkomo.mbah@example.com'
    },
    type: 'incoming',
    status: 'completed',
    startTime: '2024-01-26 14:30',
    endTime: '2024-01-26 14:45',
    duration: '15:23',
    outcome: 'Issue resolved - Payment processed',
    rating: 5,
    followUpRequired: false
  },
  {
    id: 'CALL-002',
    customer: {
      name: 'Aisha Bello',
      phone: '+237 6 82 34 56 78',
      email: 'aisha.bello@example.com'
    },
    type: 'outgoing',
    status: 'completed',
    startTime: '2024-01-26 13:15',
    endTime: '2024-01-26 13:28',
    duration: '12:45',
    outcome: 'Callback completed - Order status updated',
    rating: 4,
    followUpRequired: true,
    notes: 'Customer requested update in 3 days'
  },
  {
    id: 'CALL-003',
    customer: {
      name: 'Emmanuel Fouda',
      phone: '+237 6 95 67 89 01',
      email: 'emmanuel.fouda@example.com'
    },
    type: 'incoming',
    status: 'missed',
    startTime: '2024-01-26 12:45',
    duration: '0:00',
    outcome: 'Missed call - Customer called back later',
    followUpRequired: true
  },
  {
    id: 'CALL-004',
    customer: {
      name: 'Grace Ngozi',
      phone: '+237 6 77 12 34 56',
      email: 'grace.ngozi@example.com'
    },
    type: 'outgoing',
    status: 'no-answer',
    startTime: '2024-01-26 11:30',
    duration: '0:00',
    outcome: 'No answer - Left voicemail',
    followUpRequired: true
  },
  {
    id: 'CALL-005',
    customer: {
      name: 'Paul Zogo',
      phone: '+237 6 88 98 76 54',
      email: 'paul.zogo@example.com'
    },
    type: 'incoming',
    status: 'completed',
    startTime: '2024-01-26 10:15',
    endTime: '2024-01-26 10:32',
    duration: '16:48',
    outcome: 'Technical support - Issue escalated',
    rating: 3,
    followUpRequired: true,
    notes: 'Escalated to technical team - Ticket #TK-4567'
  }
];

interface CallHistoryTableProps {
  onCallCustomer?: (phone: string) => void;
}

export function CallHistoryTable({ onCallCustomer }: CallHistoryTableProps) {
  const handleCallBack = (call: CallRecord) => {
    if (onCallCustomer) {
      onCallCustomer(call.customer.phone);
    }
  };

  const handleDownloadRecord = (call: CallRecord) => {
    console.log('Downloading call record:', call.id);
    // Implement download functionality
  };

  

  const getTypeIcon = (type: string, status: string) => {
    if (status === 'missed') {
      return <PhoneMissed className="h-4 w-4 text-red-600" />;
    }
    switch (type) {
      case 'incoming':
        return <PhoneIncoming className="h-4 w-4 text-green-600" />;
      case 'outgoing':
        return <PhoneOutgoing className="h-4 w-4 text-blue-600" />;
      default:
        return <Phone className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'missed':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'busy':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'no-answer':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const columns = [
    {
      key: 'customer',
      header: 'Customer',
      render: (_value: any, row: CallRecord) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-[#C89F3C]/10 text-[#C89F3C]">
              <User className="h-4 w-4" />
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-gray-900">{row.customer.name}</p>
            <p className="text-sm text-gray-500">{row.customer.phone}</p>
          </div>
        </div>
      )
    },
    {
      key: 'type',
      header: 'Type',
      render: (value: string, row: CallRecord) => (
        <div className="flex items-center gap-2">
          {getTypeIcon(value, row.status)}
          <span className="capitalize text-sm">{value}</span>
        </div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      render: (value: string) => (
        <Badge className={`${getStatusColor(value)} border capitalize`}>
          {value.replace('-', ' ')}
        </Badge>
      )
    },
    {
      key: 'startTime',
      header: 'Date & Time',
      render: (value: string) => (
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Calendar className="h-3 w-3" />
          {new Date(value).toLocaleString()}
        </div>
      )
    },
    {
      key: 'duration',
      header: 'Duration',
      render: (value: string) => (
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Clock className="h-3 w-3" />
          {value}
        </div>
      )
    },
    
    {
      key: 'actions',
      header: 'Actions',
      render: (_value: any, row: CallRecord) => (
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleCallBack(row)}
            className="h-8"
          >
            <Phone className="h-3 w-3 mr-1" />
            Call Back
          </Button>
          {row.status === 'completed' && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => handleDownloadRecord(row)}
              className="h-8 w-8 p-0"
            >
              <Download className="h-3 w-3" />
            </Button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">Call History</h2>
        <p className="text-gray-600 mt-1">Review your call records and performance</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-2">
            <Phone className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-gray-600">Total Calls</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-1">{callHistory.length}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-2">
            <PhoneIncoming className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-gray-600">Completed</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {callHistory.filter(c => c.status === 'completed').length}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-orange-600" />
            <span className="text-sm font-medium text-gray-600">Avg Duration</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-1">14:32</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-600" />
            <span className="text-sm font-medium text-gray-600">Avg Rating</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-1">4.0</p>
        </div>
      </div>

      <DataTable
        data={callHistory}
        columns={columns}
        searchPlaceholder="Search calls by customer name, phone, or outcome..."
        className="shadow-lg"
      />
    </div>
  );
}