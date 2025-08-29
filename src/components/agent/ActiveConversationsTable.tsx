import { DataTable } from '../shared/DataTable';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { MessageCircle, Phone, Clock, User, MoreHorizontal } from 'lucide-react';

interface ActiveConversation {
  id: string;
  customer: {
    name: string;
    email: string;
    avatar?: string;
  };
  type: 'chat' | 'call';
  status: 'waiting' | 'active' | 'on-hold';
  startTime: string;
  lastMessage: string;
  priority: 'low' | 'medium' | 'high';
  tags: string[];
}

interface ActiveConversationsTableProps {
  onJoinConversation?: (conversationId: string) => void;
  onJoinCall?: (customerId: string) => void;
}

const activeConversations: ActiveConversation[] = [
  {
    id: 'CONV-001',
    customer: { name: 'Nkomo Mbah', email: 'nkomo.mbah@example.com' },
    type: 'chat',
    status: 'active',
    startTime: '14:30',
    lastMessage: 'I need help with my recent order...',
    priority: 'high',
    tags: ['Order Issue', 'Priority']
  },
  {
    id: 'CONV-002',
    customer: { name: 'Aisha Bello', email: 'aisha.bello@example.com' },
    type: 'call',
    status: 'waiting',
    startTime: '14:25',
    lastMessage: 'Requesting callback for payment issue',
    priority: 'medium',
    tags: ['Payment', 'Callback']
  },
  {
    id: 'CONV-003',
    customer: { name: 'Emmanuel Fouda', email: 'emmanuel.fouda@example.com' },
    type: 'chat',
    status: 'on-hold',
    startTime: '14:15',
    lastMessage: 'Let me check my email and get back to you',
    priority: 'low',
    tags: ['Email Verification']
  },
  {
    id: 'CONV-004',
    customer: { name: 'Grace Ngozi', email: 'grace.ngozi@example.com' },
    type: 'chat',
    status: 'waiting',
    startTime: '14:10',
    lastMessage: 'Product return question',
    priority: 'medium',
    tags: ['Return', 'Product']
  }
];

export function ActiveConversationsTable({ onJoinConversation, onJoinCall }: ActiveConversationsTableProps) {
  const handleJoinConversation = (conversation: ActiveConversation) => {
    console.log('Joining conversation:', conversation.id);
    if (conversation.type === 'chat' && onJoinConversation) {
      onJoinConversation(conversation.id);
    } else if (conversation.type === 'call' && onJoinCall) {
      onJoinCall(conversation.customer.email);
    }
  };

  const handleCallCustomer = (conversation: ActiveConversation) => {
    console.log('Calling customer:', conversation.customer.email);
    if (onJoinCall) {
      onJoinCall(conversation.customer.email);
    }
  };

  const columns = [
    {
      key: 'customer',
      header: 'Customer',
      render: (_value: any, row: ActiveConversation) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-[#C89F3C]/10 text-[#C89F3C]">
              <User className="h-4 w-4" />
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-gray-900">{row.customer.name}</p>
            <p className="text-sm text-gray-500">{row.customer.email}</p>
          </div>
        </div>
      )
    },
    {
      key: 'type',
      header: 'Type',
      render: (value: string) => (
        <div className="flex items-center gap-2">
          {value === 'chat' ? (
            <MessageCircle className="h-4 w-4 text-blue-600" />
          ) : (
            <Phone className="h-4 w-4 text-green-600" />
          )}
          <span className="capitalize text-sm">{value}</span>
        </div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      render: (value: string) => {
        const getStatusColor = (status: string) => {
          switch (status) {
            case 'active':
              return 'bg-green-100 text-green-800 border-green-200';
            case 'waiting':
              return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'on-hold':
              return 'bg-gray-100 text-gray-800 border-gray-200';
            default:
              return 'bg-gray-100 text-gray-800 border-gray-200';
          }
        };

        return (
          <Badge className={`${getStatusColor(value)} border capitalize`}>
            {value.replace('-', ' ')}
          </Badge>
        );
      }
    },
    {
      key: 'priority',
      header: 'Priority',
      render: (value: string) => {
        const getPriorityColor = (priority: string) => {
          switch (priority) {
            case 'high':
              return 'bg-red-100 text-red-800 border-red-200';
            case 'medium':
              return 'bg-orange-100 text-orange-800 border-orange-200';
            case 'low':
              return 'bg-blue-100 text-blue-800 border-blue-200';
            default:
              return 'bg-gray-100 text-gray-800 border-gray-200';
          }
        };

        return (
          <Badge className={`${getPriorityColor(value)} border capitalize`}>
            {value}
          </Badge>
        );
      }
    },
    {
      key: 'startTime',
      header: 'Started',
      render: (value: string) => (
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Clock className="h-3 w-3" />
          {value}
        </div>
      )
    },
    {
      key: 'lastMessage',
      header: 'Last Message',
      render: (value: string) => (
        <div className="max-w-xs">
          <p className="text-sm text-gray-600 truncate">{value}</p>
        </div>
      )
    },
    {
      key: 'tags',
      header: 'Tags',
      render: (value: string[]) => (
        <div className="flex flex-wrap gap-1">
          {value.slice(0, 2).map((tag, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
          {value.length > 2 && (
            <Badge variant="outline" className="text-xs">
              +{value.length - 2}
            </Badge>
          )}
        </div>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_value: any, row: ActiveConversation) => (
        <div className="flex items-center gap-2">
          {row.type === 'chat' ? (
            <Button
              size="sm"
              onClick={() => handleJoinConversation(row)}
              className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90"
            >
              Join Chat
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={() => handleCallCustomer(row)}
              className="bg-green-600 text-white hover:bg-green-700"
            >
              <Phone className="h-3 w-3 mr-1" />
              Call
            </Button>
          )}
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ];

  return (
    <div className="h-full overflow-auto bg-gray-50">
      <div className="p-6 space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Active Conversations</h2>
          <p className="text-gray-600 mt-1">Manage ongoing customer conversations and calls</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium text-gray-600">Active Chats</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {activeConversations.filter(c => c.type === 'chat' && c.status === 'active').length}
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-green-600" />
              <span className="text-sm font-medium text-gray-600">Pending Calls</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {activeConversations.filter(c => c.type === 'call').length}
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-yellow-600" />
              <span className="text-sm font-medium text-gray-600">Waiting</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {activeConversations.filter(c => c.status === 'waiting').length}
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded-full bg-red-100 flex items-center justify-center">
                <div className="h-2 w-2 rounded-full bg-red-600"></div>
              </div>
              <span className="text-sm font-medium text-gray-600">High Priority</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {activeConversations.filter(c => c.priority === 'high').length}
            </p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm">
          <DataTable
            data={activeConversations}
            columns={columns}
            searchPlaceholder="Search conversations by customer name or message..."
          />
        </div>
      </div>
    </div>
  );
}