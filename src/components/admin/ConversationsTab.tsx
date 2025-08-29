import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import {
  MessageCircle, Filter, Eye, Clock, Users, AlertTriangle, CheckCircle, XCircle, Star, ArrowUp, ArrowDown, Download, RefreshCw, Globe} from 'lucide-react';
import { getStatusColor } from './helpers';


const conversationData = [
  {
    id: 'CONV-001',
    customer: 'Jean Mballa',
    agent: 'Marie Ngo',
    topic: 'Order tracking - CMD-002',
    status: 'active',
    priority: 'medium',
    language: 'French',
    startTime: '14:25',
    duration: '5m 32s',
    platform: 'Glotelho Ecommerce',
    lastMessage: 'Thanks for the tracking information!',
    messageCount: 8,
    satisfaction: null,
    location: 'Yaoundé, Cameroon'
  },
  {
    id: 'CONV-002',
    customer: 'Paul Essomba',
    agent: 'AI Bot',
    topic: 'Payment verification issue',
    status: 'escalated',
    priority: 'high',
    language: 'French',
    startTime: '14:18',
    duration: '12m 45s',
    platform: 'Glotelho Pay',
    lastMessage: 'I need to speak to a human agent please',
    messageCount: 15,
    satisfaction: null,
    location: 'Douala, Cameroon'
  },
  {
    id: 'CONV-003',
    customer: 'Aminata Fofana',
    agent: 'Joseph Kameni',
    topic: 'Product return request',
    status: 'resolved',
    priority: 'low',
    language: 'French',
    startTime: '13:45',
    duration: '8m 12s',
    platform: 'Glotelho Ecommerce',
    lastMessage: 'Perfect! The return label has been sent by email.',
    messageCount: 6,
    satisfaction: 5,
    location: 'Bafoussam, Cameroon'
  },
  {
    id: 'CONV-004',
    customer: 'Olivier Tchinda',
    agent: 'Anne Mbong',
    topic: 'Help with account verification',
    status: 'waiting',
    priority: 'medium',
    language: 'French',
    startTime: '14:30',
    duration: '2m 18s',
    platform: 'Glotelho Pay Agent',
    lastMessage: 'Please wait while I check your documents',
    messageCount: 4,
    satisfaction: null,
    location: 'Garoua, Cameroon'
  },
  {
    id: 'CONV-005',
    customer: 'Fatou Ndiaye',
    agent: 'AI Bot',
    topic: 'Change delivery address',
    status: 'active',
    priority: 'high',
    language: 'French',
    startTime: '14:33',
    duration: '3m 55s',
    platform: 'Glotelho Ecommerce',
    lastMessage: 'Can you update the delivery address for order CMD-156?',
    messageCount: 7,
    satisfaction: null,
    location: 'Bamenda, Cameroon'
  }
];

const conversationMetrics = [
  { label: 'Total conversations today', value: '847', change: '+12%', trend: 'up' },
  { label: 'Average response time', value: '1.2m', change: '-15s', trend: 'down' },
  { label: 'Resolution rate', value: '94.2%', change: '+2.1%', trend: 'up' },
  { label: 'Customer satisfaction', value: '4.7/5', change: '+0.2', trend: 'up' }
];

export function ConversationsTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsRefreshing(false);
  };

  const handleExport = async () => {
    setIsExporting(true);
    // Simulate export generation
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Create and download CSV
    const headers = ['ID', 'Client', 'Agent', 'Subject', 'Status', 'Priority', 'Language', 'Duration', 'Messages', 'Location'];
    const csvContent = [
      headers.join(','),
      ...filteredConversations.map(conv => [
        conv.id,
        conv.customer,
        conv.agent,
        `"${conv.topic}"`,
        conv.status,
        conv.priority,
        conv.language,
        conv.duration,
        conv.messageCount,
        `"${conv.location}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `conversations_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setIsExporting(false);
  };


  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <MessageCircle className="w-3 h-3" />;
      case 'waiting': return <Clock className="w-3 h-3" />;
      case 'escalated': return <AlertTriangle className="w-3 h-3" />;
      case 'resolved': return <CheckCircle className="w-3 h-3" />;
      default: return <XCircle className="w-3 h-3" />;
    }
  };

  const filteredConversations = conversationData.filter(conv => {
    const matchesSearch = searchQuery === '' ||
      conv.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = selectedStatus === 'all' || conv.status === selectedStatus;
    const matchesPlatform = selectedPlatform === 'all' || conv.platform === selectedPlatform;

    return matchesSearch && matchesStatus && matchesPlatform;
  });

  return (
    <div className="p-6 space-y-6 max-w-full overflow-x-hidden">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Manage Conversations</h2>
        <p className="text-gray-600 mt-1">Manage Conversations between AI, Customer and agent</p>
      </div>
      {/* Enhanced Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {conversationMetrics.map((metric, index) => (
          <Card key={index} className="bg-white/80 backdrop-blur-sm border-slate-600/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{metric.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                  <div className="flex items-center mt-2">
                    {metric.trend === 'up' ?
                      <ArrowUp className="w-3 h-3 text-green-600 mr-1" /> :
                      <ArrowDown className="w-3 h-3 text-green-600 mr-1" />
                    }
                    <span className="text-sm text-green-600">{metric.change}</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-slate-600/10 to-slate-700/10 rounded-xl flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-slate-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Conversations Management */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Conversations List */}
        <Card className="xl:col-span-2 bg-white/80 backdrop-blur-sm border-slate-600/20 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-slate-600/10 to-slate-700/10 border-b border-slate-600/20">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-slate-600 to-slate-700 rounded-xl flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl text-gray-900">Live Conversations</span>
                </CardTitle>
                <CardDescription className="text-slate-600">Follow up customer interactions</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-slate-600/30"
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                >
                  <RefreshCw className={`w-4 h-4 mr-1 ${isRefreshing ? 'animate-spin' : ''}`} />
                  {isRefreshing ? 'Refreshing...' : 'Refresh'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-slate-600/30"
                  onClick={handleExport}
                  disabled={isExporting}
                >
                  <Download className="w-4 h-4 mr-1" />
                  {isExporting ? 'Exporting...' : 'Export'}
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-6 ">
              {/* Enhanced Filters */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Input
                  placeholder="Search Conversations"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-white border-slate-600/30 focus:border-slate-600"
                  maxLength={256}
                />
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="bg-white border-slate-600/30">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="waiting">Waiting</SelectItem>
                    <SelectItem value="escalated">Escalated</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                  <SelectTrigger className="bg-white border-slate-600/30">
                    <SelectValue placeholder="All Platforms" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Platforms</SelectItem>
                    <SelectItem value="Glotelho Ecommerce">Ecommerce</SelectItem>
                    <SelectItem value="Glotelho Pay">Pay</SelectItem>
                    <SelectItem value="Glotelho Pay Agent">Pay Agent</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="bg-gradient-to-r from-slate-600 to-slate-700">
                  <Filter className="w-4 h-4 mr-2" />
                  Filtrer
                </Button>
              </div>

              {/* Enhanced Conversations List */}
              <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
                {filteredConversations.map((conversation) => (
                  <Card
                    key={conversation.id}
                    className={`cursor-pointer transition-all duration-200 hover:shadow-md ${selectedConversation === conversation.id
                      ? 'border-slate-600 bg-slate-50'
                      : 'border-slate-600/20 hover:border-slate-600/40'
                      }`}
                    onClick={() => setSelectedConversation(conversation.id)}
                  >
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-[#1e3a8a] to-[#1e40af] rounded-full flex items-center justify-center text-white text-sm font-semibold">
                              {conversation.customer.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold text-gray-900">{conversation.customer}</span>
                                <Badge className={getStatusColor(conversation.status)} variant="outline">
                                  {getStatusIcon(conversation.status)}
                                  <span className="ml-1">{conversation.status}</span>
                                </Badge>
                                <Badge className={getPriorityColor(conversation.priority)} variant="outline">
                                  {conversation.priority}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600 mb-1">{conversation.topic}</p>
                              <div className="flex items-center gap-4 text-xs text-gray-500">
                                <span>Agent: {conversation.agent}</span>
                                <span>{conversation.language}</span>
                                <span>{conversation.platform}</span>
                                <span>{conversation.location}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-4 mb-2">
                              <span className="text-sm text-gray-600">{conversation.startTime}</span>
                              <span className="text-sm font-medium text-gray-900">{conversation.duration}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                {conversation.messageCount} msgs
                              </Badge>
                              {conversation.satisfaction && (
                                <div className="flex items-center gap-1">
                                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                  <span className="text-xs">{conversation.satisfaction}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded italic">
                          "{conversation.lastMessage}"
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Conversation Details */}
        <Card className="bg-white/80 backdrop-blur-sm border-slate-600/20 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-slate-600/10 to-slate-700/10 border-b border-slate-600/20">
            <CardTitle className="text-lg">Conversation details</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {selectedConversation ? (
              <div className="space-y-4">
                {(() => {
                  const conv = conversationData.find(c => c.id === selectedConversation);
                  if (!conv) return null;

                  return (
                    <>
                      <div className="text-center pb-4 border-b border-gray-200">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#1e3a8a] to-[#1e40af] rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-3">
                          {conv.customer.split(' ').map(n => n[0]).join('')}
                        </div>
                        <h3 className="font-semibold text-gray-900">{conv.customer}</h3>
                        <p className="text-sm text-gray-600">{conv.id}</p>
                        <p className="text-xs text-gray-500">{conv.location}</p>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Status:</span>
                          <Badge className={getStatusColor(conv.status)}>
                            {conv.status}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Priority:</span>
                          <Badge className={getPriorityColor(conv.priority)}>
                            {conv.priority}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Agent:</span>
                          <span className="text-sm font-medium">{conv.agent}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Plateform:</span>
                          <span className="text-sm">{conv.platform}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Language:</span>
                          <span className="text-sm">{conv.language}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Duration:</span>
                          <span className="text-sm font-medium">{conv.duration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Messages:</span>
                          <span className="text-sm">{conv.messageCount}</span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-gray-200">
                        <p className="text-sm font-medium text-gray-900 mb-2">Topic:</p>
                        <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                          {conv.topic}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Button className="w-full bg-gradient-to-r from-slate-600 to-slate-700">
                          <Eye className="w-4 h-4 mr-2" />
                         View full conversation
                        </Button>
                        <Button variant="outline" className="w-full border-slate-600/30">
                          <Users className="w-4 h-4 mr-2" />
                          Assign an agent
                        </Button>
                        <Button variant="outline" className="w-full border-slate-600/30">
                          <Globe className="w-4 h-4 mr-2" />
                          Translate conversation
                        </Button>
                        {conv.status === 'active' && (
                          <Button variant="outline" className="w-full border-red-300 text-red-600 hover:bg-red-50">
                            <AlertTriangle className="w-4 h-4 mr-2" />
                            Escalate
                          </Button>
                        )}
                      </div>
                    </>
                  );
                })()}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Select a conversation to view details</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}