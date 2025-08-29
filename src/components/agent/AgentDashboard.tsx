import { useState } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { Header } from '../shared/Header';
import { ToggleableSidebar } from '../shared/ToggleableSidebar';
import { Button } from '../ui/button';
import { ActiveConversationsTable } from './ActiveConversationsTable';
import { ConversationHistoryTable } from './ConversationHistoryTable';
import { CallManagement } from './CallManagement';
import { CallHistoryTable } from './CallHistoryTable';
import { LiveConversationView } from './LiveConversationView';
import { PerformanceCharts } from './PerformanceCharts';
import { 
  MessageCircle, 
  History, 
  Phone, 
  Users, 
  BarChart3,
  UserCog,
  PhoneCall
} from 'lucide-react';
import { cn } from '../ui/utils';

interface User {
  email: string;
  name: string;
  role: 'admin' | 'agent' | null;
  permissions: string[];
}

interface AgentDashboardProps {
  user: User;
  onLogout: () => void;
}

function AgentDashboardContent({ user, onLogout }: AgentDashboardProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const navigationItems = [
    { id: 'active-conversations', path: '/agent', label: 'Active Conversations', icon: MessageCircle, description: 'Manage live customer chats' },
    { id: 'conversation-history', path: '/agent/history', label: 'Conversation History', icon: History, description: 'View past conversations' },
    { id: 'call-management', path: '/agent/calls', label: 'Call Management', icon: Phone, description: 'Handle voice calls' },
    { id: 'call-history', path: '/agent/call-history', label: 'Call History', icon: PhoneCall, description: 'Review call records' },
    { id: 'live-conversation', path: '/agent/live', label: 'Live Conversation', icon: Users, description: 'Active conversation view' },
    { id: 'performance', path: '/agent/performance', label: 'Performance', icon: BarChart3, description: 'Your performance metrics' }
  ];

  const handleJoinConversation = (conversationId: string) => {
    console.log('Joining conversation:', conversationId);
    navigate(`/agent/live/${conversationId}`);
  };

  const handleJoinCall = (customerId: string) => {
    console.log('Joining call with customer:', customerId);
    navigate(`/agent/calls/${customerId}`);
  };

  const handleCallCustomer = (phone: string) => {
    console.log('Calling customer:', phone);
    navigate('/agent/calls');
  };

  const sidebarContent = (
    <div className="flex h-full w-full flex-col bg-[#000A2B]">
      {/* Sidebar Header */}
      <div className="border-b border-white/20 p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C89F3C]">
            <UserCog className="h-5 w-5 text-black" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Agent Panel</h3>
            <p className="text-sm text-white/70">Customer Support</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 overflow-y-auto p-6">
        <nav className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || 
                           (item.path === '/agent' && location.pathname === '/agent/');
            return (
              <Link
                key={item.id}
                to={item.path}
                className={cn(
                  'group flex w-full items-start gap-3 rounded-xl p-4 text-left transition-all duration-200',
                  isActive
                    ? 'bg-[#C89F3C] text-black shadow-lg'
                    : 'text-white hover:bg-white/10 hover:text-white'
                )}
              >
                <Icon
                  className={cn(
                    'mt-0.5 h-5 w-5',
                    isActive ? 'text-black' : 'text-white/70 group-hover:text-white'
                  )}
                />
                <div className="min-w-0 flex-1">
                  <p className={cn('text-sm font-medium', isActive ? 'text-black' : 'text-white')}>
                    {item.label}
                  </p>
                  <p className={cn('text-xs', isActive ? 'text-black/70' : 'text-white/50')}>
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Agent Status */}
      <div className="border-t border-white/20 p-6">
        <div className="space-y-3">
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start border-white/30 text-black hover:bg-[#C89F3C] hover:border-white/50"
            onClick={() => navigate('/')}
          >
            ← Back to Customer Portal
          </Button>
        </div>
        <div className="flex items-center justify-between mb-3 mt-3">
          <span className="text-sm font-medium text-white">Status</span>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-400"></div>
            <span className="text-xs text-white/70">Online</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C89F3C]">
            <span className="text-xs font-medium text-black">
              {user.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user.name}</p>
            <p className="text-xs text-white/70">Support Agent</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen bg-white overflow-hidden">
      <div
        className={cn(
          'transition-all duration-300 ease-in-out',
          isSidebarOpen ? 'ml-72' : 'ml-0'
        )}
      >
        <Header
          title="Agent Dashboard"
          subtitle="Customer Support Management"
          user={user}
          onLogout={onLogout}
          showBackButton={false}
          isSidebarOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
        />
        <div className="flex min-h-[calc(100vh-4rem)]">
          <ToggleableSidebar side="left" isOpen={isSidebarOpen} toggleSidebar={toggleSidebar}>
            {sidebarContent}
          </ToggleableSidebar>
          <main className="flex-1 overflow-hidden">
            <Routes>
              <Route 
                path="/" 
                element={
                  <ActiveConversationsTable
                    onJoinConversation={handleJoinConversation}
                    onJoinCall={handleJoinCall}
                  />
                } 
              />
              <Route path="/history" element={<ConversationHistoryTable />} />
              <Route path="/calls" element={<CallManagement />} />
              <Route path="/calls/:customerId" element={<CallManagement />} />
              <Route 
                path="/call-history" 
                element={<CallHistoryTable onCallCustomer={handleCallCustomer} />} 
              />
              <Route path="/live" element={<LiveConversationView />} />
              <Route path="/live/:conversationId" element={<LiveConversationView />} />
              <Route path="/performance" element={<PerformanceCharts />} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
}

export function AgentDashboard({ user, onLogout }: AgentDashboardProps) {
  return <AgentDashboardContent user={user} onLogout={onLogout} />;
}