import { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Textarea } from '../ui/textarea';
import { 
  Send, 
  User, 
  Phone, 
  Video, 
  FileText, 
  Tag,
  AlertCircle,
  CheckCircle,
  MessageCircle,
  MoreHorizontal,
  Paperclip
} from 'lucide-react';

interface Message {
  id: string;
  content: string;
  sender: 'customer' | 'agent' | 'system';
  timestamp: Date;
  type?: 'text' | 'file' | 'system';
}

interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  accountSince: string;
  totalOrders: number;
  lastOrder: string;
  priority: 'low' | 'medium' | 'high';
}

const mockCustomer: CustomerInfo = {
  name: 'Sarah Johnson',
  email: 'sarah@example.com',
  phone: '+1 (555) 123-4567',
  accountSince: '2022-03-15',
  totalOrders: 12,
  lastOrder: '2024-01-20',
  priority: 'high'
};

const mockMessages: Message[] = [
  {
    id: '1',
    content: 'Hi, I need help with my recent order. It seems to be delayed.',
    sender: 'customer',
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    type: 'text'
  },
  {
    id: '2',
    content: 'Agent has joined the conversation',
    sender: 'system',
    timestamp: new Date(Date.now() - 9 * 60 * 1000),
    type: 'system'
  },
  {
    id: '3',
    content: 'Hello Sarah! I\'m here to help you with your order. Can you please provide me with your order number?',
    sender: 'agent',
    timestamp: new Date(Date.now() - 8 * 60 * 1000),
    type: 'text'
  },
  {
    id: '4',
    content: 'Yes, it\'s ORD-123456. I ordered it 5 days ago but haven\'t received any tracking information.',
    sender: 'customer',
    timestamp: new Date(Date.now() - 7 * 60 * 1000),
    type: 'text'
  }
];

export function LiveConversationView() {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [inputValue, setInputValue] = useState('');
  const [notes, setNotes] = useState('');
  const [tags, setTags] = useState(['Order Issue', 'Tracking']);
  const [newTag, setNewTag] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [conversationStatus, setConversationStatus] = useState<'active' | 'resolved' | 'escalated'>('active');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'agent',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags(prev => [...prev, newTag.trim()]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(prev => prev.filter(tag => tag !== tagToRemove));
  };

  const handleEscalate = () => {
    setConversationStatus('escalated');
    const systemMessage: Message = {
      id: Date.now().toString(),
      content: 'Conversation has been escalated to senior support',
      sender: 'system',
      timestamp: new Date(),
      type: 'system'
    };
    setMessages(prev => [...prev, systemMessage]);
  };

  const handleResolve = () => {
    setConversationStatus('resolved');
    const systemMessage: Message = {
      id: Date.now().toString(),
      content: 'Conversation has been marked as resolved',
      sender: 'system',
      timestamp: new Date(),
      type: 'system'
    };
    setMessages(prev => [...prev, systemMessage]);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="p-6 space-y-6 overflow-x-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)]">
        {/* Customer Info Panel */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Customer Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarFallback className="bg-[#C89F3C] text-black">
                  {mockCustomer.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold">{mockCustomer.name}</h3>
                <Badge className={getPriorityColor(mockCustomer.priority)}>
                  {mockCustomer.priority} Priority
                </Badge>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Email:</span>
                <span>{mockCustomer.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Phone:</span>
                <span>{mockCustomer.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Member Since:</span>
                <span>{new Date(mockCustomer.accountSince).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Orders:</span>
                <span>{mockCustomer.totalOrders}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Last Order:</span>
                <span>{new Date(mockCustomer.lastOrder).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="pt-4 border-t">
              <h4 className="font-medium mb-2">Quick Actions</h4>
              <div className="space-y-2">
                <Button size="sm" variant="outline" className="w-full justify-start">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Customer
                </Button>
                <Button size="sm" variant="outline" className="w-full justify-start">
                  <Video className="h-4 w-4 mr-2" />
                  Video Call
                </Button>
                <Button size="sm" variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  View Orders
                </Button>
              </div>
            </div>

            {/* Tags Section */}
            <div className="pt-4 border-t">
              <h4 className="font-medium mb-2">Tags</h4>
              <div className="flex flex-wrap gap-2 mb-2">
                {tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {tag}
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      className="ml-1 text-gray-400 hover:text-gray-600"
                    >
                      ×
                    </button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  // size="sm"
                  placeholder="Add tag..."
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                />
                <Button size="sm" onClick={handleAddTag}>
                  <Tag className="h-3 w-3" />
                </Button>
              </div>
            </div>

            {/* Notes Section */}
            <div className="pt-4 border-t">
              <h4 className="font-medium mb-2">Internal Notes</h4>
              <Textarea
                placeholder="Add internal notes..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="text-sm"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Chat Interface */}
        <Card className="lg:col-span-2 flex flex-col">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Live Conversation
                <Badge className={`ml-2 ${
                  conversationStatus === 'active' ? 'bg-green-100 text-green-800' :
                  conversationStatus === 'resolved' ? 'bg-blue-100 text-blue-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {conversationStatus}
                </Badge>
              </CardTitle>
              <div className="flex gap-2">
                {conversationStatus === 'active' && (
                  <>
                    <Button size="sm" variant="outline" onClick={handleEscalate}>
                      <AlertCircle className="h-4 w-4 mr-1" />
                      Escalate
                    </Button>
                    <Button size="sm" onClick={handleResolve} className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Resolve
                    </Button>
                  </>
                )}
                <Button size="sm" variant="ghost">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          {/* Messages */}
          <CardContent className="flex-1 flex flex-col">
            <div className="flex-1 overflow-y-auto mb-4 space-y-4">
              {messages.map((message) => (
                <div key={message.id}>
                  {message.type === 'system' ? (
                    <div className="text-center">
                      <p className="text-sm text-gray-500 bg-gray-50 rounded px-3 py-1 inline-block">
                        {message.content}
                      </p>
                    </div>
                  ) : (
                    <div className={`flex gap-3 ${message.sender === 'agent' ? 'justify-end' : 'justify-start'}`}>
                      {message.sender === 'customer' && (
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-blue-100 text-blue-600">
                            <User className="h-4 w-4" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                      
                      <div className={`max-w-[80%] ${message.sender === 'agent' ? 'order-2' : ''}`}>
                        <div
                          className={`rounded-2xl px-4 py-3 ${
                            message.sender === 'agent'
                              ? 'bg-[#C89F3C] text-black'
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                        </div>
                        <p className={`text-xs text-gray-500 mt-1 ${
                          message.sender === 'agent' ? 'text-right' : 'text-left'
                        }`}>
                          {formatTime(message.timestamp)}
                        </p>
                      </div>

                      {message.sender === 'agent' && (
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-[#C89F3C] text-black">
                            A
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            {conversationStatus === 'active' && (
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Input
                    placeholder="Type your message..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="pr-10"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                  >
                    <Paperclip className="h-4 w-4" />
                  </Button>
                </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}