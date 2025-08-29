import { useState } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { Header } from '../shared/Header';
import { ToggleableSidebar } from '../shared/ToggleableSidebar';
import { Button } from '../ui/button';
import { OverviewAnalyticsTab } from './OverviewAnalyticsTab';
import { ConversationsTab } from './ConversationsTab';
import { AgentsTab } from './AgentsTab';
import { CustomersTab } from './CustomersTab';
import { TrainingTab } from './TrainingTab';
import { SettingsTab } from './SettingsTab';
import {LayoutDashboard, MessageSquare, Users, UserCheck, Brain, Settings, Shield } from 'lucide-react';
import { cn } from '../ui/utils';

interface User {
  email: string;
  name: string;
  role: 'admin' | 'agent' | null;
  permissions: string[];
}

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

function AdminDashboardContent({ user, onLogout }: AdminDashboardProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const navigationItems = [
    { id: 'overview', path: '/admin', label: 'Overview & Analytics', icon: LayoutDashboard, description: 'System metrics and insights' },
    { id: 'conversations', path: '/admin/conversations', label: 'Conversations', icon: MessageSquare, description: 'Manage AI conversations' },
    { id: 'agents', path: '/admin/agents', label: 'Support Agents', icon: UserCheck, description: 'Manage support agents' },
    { id: 'customers', path: '/admin/customers', label: 'Customers', icon: Users, description: 'Customer management' },
    { id: 'training', path: '/admin/training', label: 'AI Training', icon: Brain, description: 'Train AI models' },
    { id: 'settings', path: '/admin/settings', label: 'Settings', icon: Settings, description: 'System configuration' }
  ];

  const sidebarContent = (
    <div className="flex h-full w-full flex-col bg-[#000A2B]">
      {/* Sidebar Header */}
      <div className="border-b border-white/20 px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C89F3C]">
            <Shield className="h-5 w-5 text-black" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Admin Panel</h3>
            <p className="text-sm text-white/70">System Management</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <nav className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || 
                           (item.path === '/admin' && location.pathname === '/admin/');
            return (
              <Link
                key={item.id}
                to={item.path}
                className={cn(
                  'group flex w-full items-start gap-3 rounded-xl px-4 py-3 text-left transition-all duration-200',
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

      {/* User Info - At Bottom */}
      <div className="border-t border-white/20 px-6 py-4">
        <div className="space-y-3">
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start border-white/30 text-black hover:bg-[#C89F3C] hover:border-white/50"
            onClick={() => navigate('/')}
          >
            ← Back to Customer Portal
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start border-white/30 text-black hover:bg-[#C89F3C] hover:border-white/50"
            onClick={() => navigate('/agent')}
          >
            Access Agent Dashboard
          </Button>
        </div>
        <div className="flex items-center gap-3 mt-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C89F3C]">
            <span className="text-xs font-medium text-black">
              {user.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user.name}</p>
            <p className="text-xs text-white/70">Administrator</p>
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
          title="Admin Dashboard"
          subtitle="System Management & Analytics"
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
              <Route path="/" element={<OverviewAnalyticsTab />} />
              <Route path="/conversations" element={<ConversationsTab />} />
              <Route path="/agents" element={<AgentsTab />} />
              <Route path="/customers" element={<CustomersTab />} />
              <Route path="/training" element={<TrainingTab />} />
              <Route path="/settings" element={<SettingsTab />} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
}

export function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  return <AdminDashboardContent user={user} onLogout={onLogout} />;
}