import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Send, Paperclip, Bot, User, UserCheck, Phone, MessageSquare } from 'lucide-react';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai' | 'system' | 'agent';
  timestamp: Date;
  typing?: boolean;
}

interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
}

interface ChatInterfaceProps {
  customer?: {
    name: string;
    email: string;
    phone: string;
    isAuthenticated: boolean;
  } | null;
  onConnectToAgent?: () => void;
  onRequestCall?: () => void;
  selectedSession?: string | null;
}

const initialMessages: Message[] = [
  {
    id: '1',
    content: "Bonjour! I'm your Glotelho AI assistant. I can help you with orders, payments, deliveries, returns, and product inquiries. How can I assist you today?",
    sender: 'ai',
    timestamp: new Date(),
  },
];

export function ChatInterface({ customer, onConnectToAgent, onRequestCall, selectedSession }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isCollectingInfo, setIsCollectingInfo] = useState(false);
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    name: '',
    email: '',
    phone: '',
  });
  const [pendingAction, setPendingAction] = useState<'agent' | 'call' | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mock function to fetch messages for a session
  const fetchMessages = async (sessionId: string) => {
    // Replace with actual API call
    const mockMessages: Message[] = sessionId === '1' ? [
      {
        id: 'm1',
        content: 'I have an issue with my order #1234',
        sender: 'user',
        timestamp: new Date('2025-08-25T10:00:00'),
      },
      {
        id: 'm2',
        content: "I'm here to help! Can you provide more details about the issue?",
        sender: 'ai',
        timestamp: new Date('2025-08-25T10:01:00'),
      },
    ] : [
      {
        id: 'm3',
        content: 'How do I return an item?',
        sender: 'user',
        timestamp: new Date('2025-08-24T14:00:00'),
      },
      {
        id: 'm4',
        content: 'Please provide the order number to start the return process.',
        sender: 'ai',
        timestamp: new Date('2025-08-24T14:01:00'),
      },
    ];
    return mockMessages;
  };

  // Load messages when selectedSession changes
  useEffect(() => {
    if (selectedSession) {
      fetchMessages(selectedSession).then((fetchedMessages) => {
        setMessages(fetchedMessages);
      });
    } else {
      setMessages(initialMessages);
    }
  }, [selectedSession]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const messageContent = inputValue.toLowerCase();
    setInputValue('');
    setIsTyping(true);

    const needsAgent = messageContent.includes('agent') || messageContent.includes('speak') || messageContent.includes('human');
    const needsCall = messageContent.includes('call') || messageContent.includes('phone') || messageContent.includes('appel');

    setTimeout(() => {
      let aiResponse = "I understand you need help. Let me assist you with that. Our team is here to provide the best support possible.";

      if (needsAgent || needsCall) {
        if (!customer?.isAuthenticated) {
          aiResponse = "I'd be happy to connect you with our support team. To ensure we provide you with the best service, could you please provide your contact information?";
          setPendingAction(needsCall ? 'call' : 'agent');
          setTimeout(() => {
            setIsCollectingInfo(true);
          }, 500);
        } else {
          aiResponse = needsCall
            ? "I'll connect you with an agent for a phone call. Please wait a moment..."
            : "I'll connect you with a live agent. Please wait a moment...";

          setTimeout(() => {
            if (needsCall && onRequestCall) {
              onRequestCall();
            } else if (onConnectToAgent) {
              onConnectToAgent();
            }
          }, 1000);
        }
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponse,
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleConnectToAgent = () => {
    if (!customer?.isAuthenticated) {
      setPendingAction('agent');
      setIsCollectingInfo(true);
    } else if (onConnectToAgent) {
      onConnectToAgent();
    }
  };

  const handleRequestCall = () => {
    if (!customer?.isAuthenticated) {
      setPendingAction('call');
      setIsCollectingInfo(true);
    } else if (onRequestCall) {
      onRequestCall();
    }
  };

  const handleSubmitCustomerInfo = () => {
    if (customerInfo.name && customerInfo.email && customerInfo.phone) {
      const systemMessage: Message = {
        id: Date.now().toString(),
        content: `Thank you, ${customerInfo.name}. I have your information. ${pendingAction === 'call'
            ? 'An agent will call you shortly at ' + customerInfo.phone
            : 'Connecting you to a live agent now...'
          }`,
        sender: 'system',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, systemMessage]);
      setIsCollectingInfo(false);

      setTimeout(() => {
        if (pendingAction === 'call' && onRequestCall) {
          onRequestCall();
        } else if (onConnectToAgent) {
          onConnectToAgent();
        }
        setPendingAction(null);
      }, 2000);
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col bg-white  mx-auto">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message) => (
          <div key={message.id}>
            {message.sender === 'system' ? (
              <div className="text-center">
                <p className="text-sm text-gray-500 bg-white rounded-full px-4 py-2 inline-block shadow-sm max-w-full break-words">
                  {message.content}
                </p>
              </div>
            ) : (
              <div className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {message.sender !== 'user' && (
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <AvatarFallback
                      className={
                        message.sender === 'ai' ? 'bg-[#C89F3C] text-black' : 'bg-blue-100 text-blue-600'
                      }
                    >
                      {message.sender === 'ai' ? (
                        <Bot className="h-4 w-4" />
                      ) : (
                        <UserCheck className="h-4 w-4" />
                      )}
                    </AvatarFallback>
                  </Avatar>
                )}

                <div className={`max-w-[70%] ${message.sender === 'user' ? 'order-2' : ''}`}>
                  <div
                    className={`rounded-2xl px-4 py-3 shadow-sm break-words ${message.sender === 'user'
                        ? 'bg-[#C89F3C] text-black'
                        : message.sender === 'ai'
                          ? 'bg-white border border-gray-200'
                          : 'bg-blue-50 border border-blue-200'
                      }`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>
                  <p
                    className={`text-xs text-gray-500 mt-1 ${message.sender === 'user' ? 'text-right' : 'text-left'
                      }`}
                  >
                    {formatTime(message.timestamp)}
                  </p>
                </div>

                {message.sender === 'user' && (
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <AvatarFallback className="bg-gray-100 text-gray-600">
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            )}
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex gap-3 justify-start">
            <Avatar className="h-8 w-8 flex-shrink-0">
              <AvatarFallback className="bg-[#C89F3C] text-black">
                <Bot className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: '0.1s' }}
                ></div>
                <div
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: '0.2s' }}
                ></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}

      <div className="p-4 bg-white border-t border-gray-200">
        <div className="flex gap-2 items-center">
          <div className="flex-1 relative">
            <Textarea
              placeholder="Type your message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              className="resize-none pr-12 min-w-0 max-w-5xl h-8 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 focus:outline-none focus:ring-2 focus:ring-[#C89F3C] bg-white border-gray-300"
              rows={1}
            />
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
            >
              <Paperclip className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim()}
              className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90 "
              size="sm"
            >
              <Send className="h-4 w-4" />
            </Button>
            <Button
              onClick={handleConnectToAgent}
              variant="outline"
              size="sm"
              className="border-[#C89F3C] text-[#C89F3C] hover:bg-[#C89F3C]/10"
            >
              <MessageSquare className="h-4 w-4 mr-1" />
              Agent
            </Button>
            <Button
              onClick={handleRequestCall}
              variant="outline"
              size="sm"
              className="border-[#C89F3C] text-[#C89F3C] hover:bg-[#C89F3C]/10"
            >
              <Phone className="h-4 w-4 mr-1" />
              Call
            </Button>
          </div>
        </div>
      </div>

      {/* Customer Info Collection Dialog */}
      <Dialog open={isCollectingInfo} onOpenChange={setIsCollectingInfo}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-[#C89F3C]" />
              Contact Information
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              To {pendingAction === 'call' ? 'schedule a call' : 'connect you with an agent'}, please provide
              your contact information:
            </p>

            <div className="space-y-3">
              <div>
                <Label htmlFor="customerName">Full Name</Label>
                <Input
                  id="customerName"
                  placeholder="Nkomo Mbah"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div>
                <Label htmlFor="customerEmail">Email Address</Label>
                <Input
                  id="customerEmail"
                  type="email"
                  placeholder="nkomo.mbah@example.com"
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo((prev) => ({ ...prev, email: e.target.value }))}
                />
              </div>

              <div>
                <Label htmlFor="customerPhone">Phone Number</Label>
                <Input
                  id="customerPhone"
                  type="tel"
                  placeholder="+237 6 75 45 23 12"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo((prev) => ({ ...prev, phone: e.target.value }))}
                />
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setIsCollectingInfo(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleSubmitCustomerInfo}
                disabled={!customerInfo.name || !customerInfo.email || !customerInfo.phone}
                className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90"
              >
                {pendingAction === 'call' ? 'Schedule Call' : 'Connect to Agent'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}