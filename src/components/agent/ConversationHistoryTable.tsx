import { DataTable } from '../shared/DataTable';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import {
  MessageCircle,
  Phone,
  Clock,
  User,
  Star,
  Calendar,
  Eye,
  Download,
  Filter,
  Archive,
  Forward,
  RotateCcw
} from 'lucide-react';
import { useState } from 'react';

interface ConversationHistory {
  id: string;
  customer: {
    name: string;
    email: string;
  };
  type: 'chat' | 'call';
  status: 'completed' | 'escalated' | 'follow-up';
  date: string;
  duration: string;
  rating?: number;
  tags: string[];
  summary: string;
  agent: string;
}

const conversationHistory: ConversationHistory[] = [
  {
    id: 'CONV-001',
    customer: { name: 'Jean Mballa', email: 'jean.mballa@email.cm' },
    type: 'chat',
    status: 'completed',
    date: '2024-01-25',
    duration: '15:32',
    rating: 5,
    tags: ['Order Issue', 'Resolved'],
    summary: 'Customer inquiry about delayed order. Tracking information provided and delivery estimate updated.',
    agent: 'Marie Ngo'
  },
  {
    id: 'CONV-002',
    customer: { name: 'Paul Essomba', email: 'paul.essomba@email.cm' },
    type: 'call',
    status: 'completed',
    date: '2024-01-24',
    duration: '08:45',
    rating: 4,
    tags: ['Payment', 'Mobile Money'],
    summary: 'Payment processing issue resolved. Payment method updated in customer account.',
    agent: 'Marie Ngo'
  },
  {
    id: 'CONV-003',
    customer: { name: 'Aminata Fofana', email: 'aminata.fofana@email.cm' },
    type: 'chat',
    status: 'escalated',
    date: '2024-01-23',
    duration: '25:17',
    rating: 3,
    tags: ['Technical Issue', 'Escalated'],
    summary: 'Complex technical issue with product integration. Escalated to technical team.',
    agent: 'Marie Ngo'
  },
  {
    id: 'CONV-004',
    customer: { name: 'Olivier Tchinda', email: 'olivier.tchinda@email.cm' },
    type: 'chat',
    status: 'follow-up',
    date: '2024-01-22',
    duration: '12:18',
    rating: 4,
    tags: ['Return', 'Follow-up'],
    summary: 'Return request processed. Follow-up scheduled to confirm package receipt.',
    agent: 'Marie Ngo'
  },
  {
    id: 'CONV-005',
    customer: { name: 'Fatou Ndiaye', email: 'fatou.ndiaye@email.cm' },
    type: 'call',
    status: 'completed',
    date: '2024-01-21',
    duration: '06:32',
    rating: 5,
    tags: ['Account', 'Password Reset'],
    summary: 'Assistance with password reset and account security. Security tips provided.',
    agent: 'Marie Ngo'
  }
];

export function ConversationHistoryTable() {
  const [selectedConversation, setSelectedConversation] = useState<ConversationHistory | null>(null);
  const [isActionDialogOpen, setIsActionDialogOpen] = useState(false);
  const [actionType, setActionType] = useState<string>('');
  const [actionNote, setActionNote] = useState('');

  const handleViewDetails = (conversation: ConversationHistory) => {
    setSelectedConversation(conversation);
    setIsActionDialogOpen(true);
    setActionType('view');
  };

  const handleDownloadTranscript = (conversation: ConversationHistory) => {
    // Simulate transcript download
    const transcript = `Conversation: ${conversation.id}\nCustomer: ${conversation.customer.name}\nDate: ${conversation.date}\nDuration: ${conversation.duration}\n\nSummary: ${conversation.summary}`;

    const blob = new Blob([transcript], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transcript_${conversation.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleArchiveConversation = (conversation: ConversationHistory) => {
    setSelectedConversation(conversation);
    setActionType('archive');
    setIsActionDialogOpen(true);
  };

  const handleForwardConversation = (conversation: ConversationHistory) => {
    setSelectedConversation(conversation);
    setActionType('forward');
    setIsActionDialogOpen(true);
  };

  const handleFollowUp = (conversation: ConversationHistory) => {
    setSelectedConversation(conversation);
    setActionType('followup');
    setIsActionDialogOpen(true);
  };

  const executeAction = () => {
    if (!selectedConversation) return;

    console.log(`Action ${actionType} executed for conversation ${selectedConversation.id}`);
    console.log('Note:', actionNote);

    setIsActionDialogOpen(false);
    setActionNote('');
    setSelectedConversation(null);
    setActionType('');
  };

  const getActionTitle = () => {
    switch (actionType) {
      case 'view': return 'Conversation Details';
      case 'archive': return 'Archive Conversation';
      case 'forward': return 'Forward Conversation';
      case 'followup': return 'Schedule Follow-up';
      default: return 'Conversation Action';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
          }`}
      />
    ));
  };

  const columns = [
    {
      key: 'customer',
      header: 'Customer',
      render: (_value: any, row: ConversationHistory) => (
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
          <span className="capitalize text-sm">{value === 'chat' ? 'Chat' : 'Call'}</span>
        </div>
      )
    },
    {
      key: 'date',
      header: 'Date',
      render: (value: string) => (
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Calendar className="h-3 w-3" />
          {new Date(value).toLocaleDateString('en-US')}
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
      key: 'status',
      header: 'Status',
      render: (value: string) => {
        const getStatusColor = (status: string) => {
          switch (status) {
            case 'completed':
              return 'bg-green-100 text-green-800 border-green-200';
            case 'escalated':
              return 'bg-red-100 text-red-800 border-red-200';
            case 'follow-up':
              return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            default:
              return 'bg-gray-100 text-gray-800 border-gray-200';
          }
        };

        const getStatusText = (status: string) => {
          switch (status) {
            case 'completed': return 'Completed';
            case 'escalated': return 'Escalated';
            case 'follow-up': return 'Follow-up';
            default: return status;
          }
        };

        return (
          <Badge className={`${getStatusColor(value)} border capitalize`}>
            {getStatusText(value)}
          </Badge>
        );
      }
    },
   
    {
      key: 'actions',
      header: 'Actions',
      render: (_value: any, row: ConversationHistory) => (
        <div className="flex items-center gap-1">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleViewDetails(row)}
            className="h-8"
            title="View details"
          >
            <Eye className="h-3 w-3" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handleDownloadTranscript(row)}
            className="h-8 w-8 p-0"
            title="Download transcript"
          >
            <Download className="h-3 w-3" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handleArchiveConversation(row)}
            className="h-8 w-8 p-0"
            title="Archive"
          >
            <Archive className="h-3 w-3" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handleForwardConversation(row)}
            className="h-8 w-8 p-0"
            title="Forward"
          >
            <Forward className="h-3 w-3" />
          </Button>
          {row.status !== 'completed' && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => handleFollowUp(row)}
              className="h-8 w-8 p-0"
              title="Schedule follow-up"
            >
              <RotateCcw className="h-3 w-3" />
            </Button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">Conversation History</h2>
        <p className="text-gray-600 mt-1">Review your past customer interactions and performance</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-gray-600">Total conversations</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-1">{conversationHistory.length}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-600" />
            <span className="text-sm font-medium text-gray-600">Average rating</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {(conversationHistory
              .filter(c => c.rating)
              .reduce((sum, c) => sum + (c.rating || 0), 0) /
              conversationHistory.filter(c => c.rating).length
            ).toFixed(1)}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-orange-600" />
            <span className="text-sm font-medium text-gray-600">Average duration</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-1">13:45</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
              <div className="h-2 w-2 rounded-full bg-green-600"></div>
            </div>
            <span className="text-sm font-medium text-gray-600">Completed</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {conversationHistory.filter(c => c.status === 'completed').length}
          </p>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="flex flex-wrap gap-4 mb-6">
        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4 mr-2" />
          All types
        </Button>
        <Button variant="outline" size="sm">
          <Calendar className="h-4 w-4 mr-2" />
          This week
        </Button>
        <Button variant="outline" size="sm">
          <Star className="h-4 w-4 mr-2" />
          Highly rated
        </Button>
        <Button variant="outline" size="sm">
          Export data
        </Button>
      </div>

      <DataTable
        data={conversationHistory}
        columns={columns}
        searchPlaceholder="Search conversations by customer, tags, or summary..."
        className="shadow-lg"
      />

      {/* Action Dialog */}
      <Dialog open={isActionDialogOpen} onOpenChange={setIsActionDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{getActionTitle()}</DialogTitle>
          </DialogHeader>

          {selectedConversation && (
            <div className="space-y-4">
              {actionType === 'view' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Customer</Label>
                      <p className="font-medium">{selectedConversation.customer.name}</p>
                      <p className="text-sm text-gray-600">{selectedConversation.customer.email}</p>
                    </div>
                    <div>
                      <Label>Type & Status</Label>
                      <div className="flex gap-2 mt-1">
                        <Badge variant="outline">{selectedConversation.type === 'chat' ? 'Chat' : 'Call'}</Badge>
                        <Badge variant="outline">{selectedConversation.status}</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Date & Duration</Label>
                      <p>{new Date(selectedConversation.date).toLocaleDateString('en-US')}</p>
                      <p className="text-sm text-gray-600">{selectedConversation.duration}</p>
                    </div>
                    <div>
                      <Label>Rating</Label>
                      <div className="flex items-center gap-1 mt-1">
                        {selectedConversation.rating ? renderStars(selectedConversation.rating) : <span className="text-sm text-gray-400">No rating</span>}
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label>Tags</Label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {selectedConversation.tags.map((tag, index) => (
                        <Badge key={index} variant="outline">{tag}</Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Summary</Label>
                    <p className="text-sm bg-gray-50 p-3 rounded mt-1">{selectedConversation.summary}</p>
                  </div>
                </div>
              )}

              {actionType !== 'view' && (
                <div>
                  <Label htmlFor="actionNote">
                    {actionType === 'archive' && 'Archive reason'}
                    {actionType === 'forward' && 'Forward note'}
                    {actionType === 'followup' && 'Follow-up note'}
                  </Label>
                  <Textarea
                    id="actionNote"
                    placeholder={
                      actionType === 'archive' ? 'Why archive this conversation...' :
                        actionType === 'forward' ? 'Note for recipient...' :
                          'Details of needed follow-up...'
                    }
                    value={actionNote}
                    onChange={(e) => setActionNote(e.target.value)}
                    maxLength={256}
                    className="mt-1"
                  />
                </div>
              )}

              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setIsActionDialogOpen(false)}>
                  {actionType === 'view' ? 'Close' : 'Cancel'}
                </Button>
                {actionType !== 'view' && (
                  <Button onClick={executeAction} className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90">
                    {actionType === 'archive' && 'Archive'}
                    {actionType === 'forward' && 'Forward'}
                    {actionType === 'followup' && 'Schedule'}
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}