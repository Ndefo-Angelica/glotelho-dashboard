import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useParams, Link, useLocation } from 'react-router-dom';
import { Header } from '../shared/Header';
import { ChatInterface } from './ChatInterface';
import { RecentOrdersTable } from './RecentOrdersTable';
import { RecentTransactionsTable } from './RecentTransactionsTable';
import { ReturnAssistanceTab } from './ReturnAssistanceTab';
import { LanguagePreferencesTab } from './LanguagePreferencesTab';
import { ToggleableSidebar } from '../shared/ToggleableSidebar';
import { CustomerLoginForm } from '../auth/CustomerLoginForm';
import { 
  MessageCircle, 
  Package, 
  CreditCard, 
  RotateCcw, 
  Settings,
  Shield,
  UserCog,
  User,
  History,
  LogIn,
  LogOut,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../ui/utils';


interface Customer {
  name: string;
  email: string;
  phone: string;
  isAuthenticated: boolean;
  joinDate?: string;
}

interface ChatSession {
  id: string;
  title: string;
  date: string;
}

// Chat Session Component for handling session routes
function ChatSessionView({ customer }: { customer: Customer | null }) {
  const { sessionId } = useParams();
  
  const handleConnectToAgent = () => {
    console.log('Connecting to agent...');
  };

  const handleRequestCall = () => {
    console.log('Requesting call...');
  };

  return (
    <ChatInterface 
      customer={customer}
      onConnectToAgent={handleConnectToAgent}
      onRequestCall={handleRequestCall}
      selectedSession={sessionId}
    />
  );
}

// Main Customer Dashboard Component
function CustomerDashboardContent() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [isChatHistoryOpen, setIsChatHistoryOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleCustomerLogin = (userData: any) => {
    setCustomer(userData);
    // Navigate back to the current page after login
    const currentPath = location.pathname;
    if (currentPath !== '/') {
      navigate(currentPath);
    }
  };

  const handleCustomerLogout = () => {
    setCustomer(null);
    setChatSessions([]);
    navigate('/');
  };

  const handleConnectToAgent = () => {
    console.log('Connecting to agent...');
  };

  const handleRequestCall = () => {
    console.log('Requesting call...');
  };

  // Fetch chat sessions for authenticated user
  useEffect(() => {
    if (customer?.isAuthenticated) {
      const mockSessions: ChatSession[] = [
        { id: '1', title: 'Order #1234 Issue', date: '2025-08-25' },
        { id: '2', title: 'Return Request', date: '2025-08-24' },
      ];
      setChatSessions(mockSessions);
    } else {
      setChatSessions([]);
    }
  }, [customer]);

  const baseNavigationItems = [
    { id: 'chat', path: '/', label: 'AI Chat Support', icon: MessageCircle, description: 'Get instant help from our AI assistant' },
  ];

  const authenticatedNavigationItems = [
    { id: 'orders', path: '/orders', label: 'Order Tracking', icon: Package, description: 'Track your recent orders' },
    { id: 'transactions', path: '/transactions', label: 'Payment History', icon: CreditCard, description: 'View transaction history' },
    { id: 'returns', path: '/returns', label: 'Return Assistance', icon: RotateCcw, description: 'Initiate product returns' },
    { id: 'chat-history', path: '/chat-history', label: 'Chat History', icon: History, description: 'View your conversation history' },
    { id: 'settings', path: '/settings', label: 'Settings & Preferences', icon: Settings, description: 'Customize your experience' },
  ];

  const navigationItems = customer?.isAuthenticated 
    ? [...baseNavigationItems, ...authenticatedNavigationItems]
    : baseNavigationItems;

  const sidebarContent = (
    <div className="flex h-full w-full flex-col bg-[#000A2B]">
      <div className="border-b border-white/20 p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C89F3C]">
            <MessageCircle className="h-5 w-5 text-black" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Customer Support</h3>
            <p className="text-sm text-white/70">AI-Powered</p>
          </div>
        </div>
      </div>

      <div className="border-b border-white/20 p-6">
        {customer?.isAuthenticated ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C89F3C]">
                <User className="h-4 w-4 text-black" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{customer.name}</p>
                <p className="text-xs text-white/70">{customer.email}</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start border-white/30 text-black hover:bg-white/50 hover:border-white/50"
              onClick={handleCustomerLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-white/70">Access more features with an account</p>
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start border-white/30 text-black hover:bg-[#C89F3C] hover:border-white/50"
              onClick={() => navigate('/customer-login')}
            >
              <LogIn className="mr-2 h-4 w-4" />
              Sign In / Register
            </Button>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <nav className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            const isDisabled = !customer?.isAuthenticated && item.id !== 'chat';

            return (
              <div key={item.id}>
                {item.id === 'chat-history' ? (
                  <button
                    onClick={() => {
                      if (!isDisabled) {
                        setIsChatHistoryOpen(!isChatHistoryOpen);
                      } else {
                        navigate('/customer-login');
                      }
                    }}
                    className={cn(
                      'group flex w-full items-start gap-3 rounded-xl p-4 text-left transition-all duration-200',
                      isActive
                        ? 'bg-[#C89F3C] text-black shadow-lg'
                        : isDisabled
                        ? 'text-white/50 hover:bg-white/5'
                        : 'text-white hover:bg-white/10 hovered:text-white'
                    )}
                  >
                    <Icon
                      className={cn(
                        'mt-0.5 h-5 w-5',
                        isActive 
                          ? 'text-black' 
                          : isDisabled
                          ? 'text-white/30'
                          : 'text-white/70 group-hover:text-white'
                      )}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <p className={cn(
                          'text-sm font-medium', 
                          isActive 
                            ? 'text-black' 
                            : isDisabled
                            ? 'text-white/50'
                            : 'text-white'
                        )}>
                          {item.label}
                          {isDisabled && <span className="ml-1 text-xs">(Login Required)</span>}
                        </p>
                        {customer?.isAuthenticated && (
                          isChatHistoryOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                        )}
                      </div>
                      <p className={cn(
                        'text-xs', 
                        isActive 
                          ? 'text-black/70' 
                          : isDisabled
                          ? 'text-white/30'
                          : 'text-white/50'
                      )}>
                        {item.description}
                      </p>
                    </div>
                  </button>
                ) : (
                  <Link
                    to={isDisabled ? '/customer-login' : item.path}
                    className={cn(
                      'group flex w-full items-start gap-3 rounded-xl p-4 text-left transition-all duration-200',
                      isActive
                        ? 'bg-[#C89F3C] text-black shadow-lg'
                        : isDisabled
                        ? 'text-white/50 hover:bg-white/5'
                        : 'text-white hover:bg-white/10 hovered:text-white'
                    )}
                  >
                    <Icon
                      className={cn(
                        'mt-0.5 h-5 w-5',
                        isActive 
                          ? 'text-black' 
                          : isDisabled
                          ? 'text-white/30'
                          : 'text-white/70 group-hover:text-white'
                      )}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <p className={cn(
                          'text-sm font-medium', 
                          isActive 
                            ? 'text-black' 
                            : isDisabled
                            ? 'text-white/50'
                            : 'text-white'
                        )}>
                          {item.label}
                          {isDisabled && <span className="ml-1 text-xs">(Login Required)</span>}
                        </p>
                      </div>
                      <p className={cn(
                        'text-xs', 
                        isActive 
                          ? 'text-black/70' 
                          : isDisabled
                          ? 'text-white/30'
                          : 'text-white/50'
                      )}>
                        {item.description}
                      </p>
                    </div>
                  </Link>
                )}

                {item.id === 'chat-history' && isChatHistoryOpen && customer?.isAuthenticated && (
                  <div className="ml-6 mt-2 space-y-1">
                    {chatSessions.length > 0 ? (
                      chatSessions.map((session) => (
                        <Link
                          key={session.id}
                          to={`/chat/${session.id}`}
                          className={cn(
                            'block w-full text-left px-4 py-2 rounded-lg text-sm',
                            location.pathname === `/chat/${session.id}`
                              ? 'bg-[#C89F3C] text-black'
                              : 'text-white/70 hover:bg-white/10'
                          )}
                          onClick={() => setIsChatHistoryOpen(false)}
                        >
                          <div className="flex items-center justify-between">
                            <span>{session.title}</span>
                            <span className="text-xs text-white/50">{session.date}</span>
                          </div>
                        </Link>
                      ))
                    ) : (
                      <div className="px-4 py-2 text-sm text-white/50">No chat history available</div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-white/20 p-6">
        <div className="space-y-3">
          <h4 className="text-xs font-medium uppercase tracking-wide text-white/50">System Access</h4>
          <div className="space-y-2">
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start border-white/30 text-black hover:bg-[#C89F3C] hover:border-white/50"
              onClick={() => navigate('/admin')}
            >
              <Shield className="mr-2 h-4 w-4" />
              Admin Dashboard
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start border-white/30 text-black hover:bg-[#C89F3C] hover:border-white/50"
              onClick={() => navigate('/agent')}
            >
              <UserCog className="mr-2 h-4 w-4" />
              Agent Dashboard
            </Button>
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
          title="Customer Portal"
          subtitle="AI-Powered Support Experience"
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
              {/* Default chat route */}
              <Route 
                path="/" 
                element={
                  <ChatInterface 
                    customer={customer}
                    onConnectToAgent={handleConnectToAgent}
                    onRequestCall={handleRequestCall}
                    selectedSession={null}
                  />
                } 
              />
              
              {/* Customer login route */}
              <Route 
                path="/customer-login" 
                element={
                  <CustomerLoginForm
                    onLogin={handleCustomerLogin}
                    onBack={() => navigate('/')}
                    onGuestContinue={() => navigate('/')}
                  />
                } 
              />
              
              {/* Chat with session ID */}
              <Route path="/chat/:sessionId" element={<ChatSessionView customer={customer} />} />
              
              {/* Protected routes - require authentication */}
              <Route 
                path="/orders" 
                element={
                  customer?.isAuthenticated ? (
                    <RecentOrdersTable />
                  ) : (
                    <div className="p-6">
                      <p className="text-gray-600">Please log in to view orders</p>
                      <Button 
                        onClick={() => navigate('/customer-login')} 
                        className="mt-4"
                      >
                        Sign In
                      </Button>
                    </div>
                  )
                } 
              />
              
              <Route 
                path="/transactions" 
                element={
                  customer?.isAuthenticated ? (
                    <RecentTransactionsTable />
                  ) : (
                    <div className="p-6">
                      <p className="text-gray-600">Please log in to view transactions</p>
                      <Button 
                        onClick={() => navigate('/customer-login')} 
                        className="mt-4"
                      >
                        Sign In
                      </Button>
                    </div>
                  )
                } 
              />
              
              <Route 
                path="/returns" 
                element={
                  customer?.isAuthenticated ? (
                    <ReturnAssistanceTab />
                  ) : (
                    <div className="p-6">
                      <p className="text-gray-600">Please log in to access returns</p>
                      <Button 
                        onClick={() => navigate('/customer-login')} 
                        className="mt-4"
                      >
                        Sign In
                      </Button>
                    </div>
                  )
                } 
              />
              
              <Route 
                path="/settings" 
                element={
                  customer?.isAuthenticated ? (
                    <LanguagePreferencesTab />
                  ) : (
                    <div className="p-6">
                      <p className="text-gray-600">Please log in to access settings</p>
                      <Button 
                        onClick={() => navigate('/customer-login')} 
                        className="mt-4"
                      >
                        Sign In
                      </Button>
                    </div>
                  )
                } 
              />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
}

// Main export component that wraps with necessary context
export function CustomerDashboard() {
  return <CustomerDashboardContent />;
}