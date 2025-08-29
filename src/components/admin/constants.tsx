import { 
  MessageCircle, Brain, Zap, TrendingUp, Users, 
  Settings, BarChart, 
} from 'lucide-react';

export const conversationData = [
  { name: 'Mon', chats: 245, calls: 62, resolved: 298 },
  { name: 'Tue', chats: 312, calls: 78, resolved: 356 },
  { name: 'Wed', chats: 198, calls: 45, resolved: 234 },
  { name: 'Thu', chats: 389, calls: 89, resolved: 445 },
  { name: 'Fri', chats: 434, calls: 112, resolved: 501 },
  { name: 'Sat', chats: 167, calls: 34, resolved: 189 },
  { name: 'Sun', chats: 123, calls: 28, resolved: 145 }
];

export const languageDistribution = [
  { name: 'English', value: 45, color: '#1e3a8a' },
  { name: 'Portuguese', value: 35, color: '#f59e0b' },
  { name: 'French', value: 15, color: '#6b7280' },
  { name: 'Spanish', value: 5, color: '#ef4444' }
];

export const systemMetrics = [
  { id: 1, metric: 'Total Conversations', value: '12,847', change: '+23%', trend: 'up', icon: MessageCircle, color: 'blue' },
  { id: 2, metric: 'AI Resolution Rate', value: '94.7%', change: '+5%', trend: 'up', icon: Brain, color: 'amber' },
  { id: 3, metric: 'Average Response Time', value: '0.8s', change: '-0.4s', trend: 'down', icon: Zap, color: 'slate' },
  { id: 4, metric: 'Customer Satisfaction', value: '4.8/5', change: '+0.3', trend: 'up', icon: TrendingUp, color: 'green' }
];

export const activeAgents = [
  { id: 1, name: 'Maria Silva', status: 'online', activeChats: 4, callsToday: 18, efficiency: 98 },
  { id: 2, name: 'João Santos', status: 'online', activeChats: 3, callsToday: 22, efficiency: 95 },
  { id: 3, name: 'Ana Costa', status: 'busy', activeChats: 5, callsToday: 16, efficiency: 92 },
  { id: 4, name: 'Pedro Lima', status: 'away', activeChats: 0, callsToday: 14, efficiency: 88 }
];

export const customerData = [
  { 
    id: 'CUST-001', 
    name: 'John ', 
    email: 'john@email.com', 
    status: 'active',
    totalOrders: 15,
    totalSpent: 'XAF2,450.00',
    lastActivity: '2024-01-20',
    supportTickets: 3,
    satisfaction: 4.5,
    preferredLanguage: 'English'
  },
  { 
    id: 'CUST-002', 
    name: 'Maria', 
    email: 'maria@email.com', 
    status: 'active',
    totalOrders: 8,
    totalSpent: 'XAF1,200.00',
    lastActivity: '2024-01-19',
    supportTickets: 1,
    satisfaction: 5.0,
    preferredLanguage: 'Portuguese'
  },
  { 
    id: 'CUST-003', 
    name: 'Carl', 
    email: 'carl@email.com', 
    status: 'inactive',
    totalOrders: 23,
    totalSpent: 'XAF4,100.00',
    lastActivity: '2024-01-15',
    supportTickets: 5,
    satisfaction: 4.2,
    preferredLanguage: 'Portuguese'
  },
  { 
    id: 'CUST-004', 
    name: 'Sophie', 
    email: 'sophie@email.com', 
    status: 'active',
    totalOrders: 12,
    totalSpent: 'XAF1,850.00',
    lastActivity: '2024-01-20',
    supportTickets: 2,
    satisfaction: 4.8,
    preferredLanguage: 'French'
  }
];

export const recentTraining = [
  { id: 1, topic: 'Payment Processing', date: '2024-01-19', accuracy: '96%', status: 'completed' },
  { id: 2, topic: 'Return Policies', date: '2024-01-18', accuracy: '93%', status: 'completed' },
  { id: 3, topic: 'Product Catalog', date: '2024-01-17', accuracy: '98%', status: 'completed' },
  { id: 4, topic: 'Multilingual Support', date: '2024-01-16', accuracy: '91%', status: 'training' }
];

export const navigationItems = [
  { id: 'overview', label: 'Overview', icon: TrendingUp },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'conversations', label: 'Conversations', icon: MessageCircle },
  { id: 'agents', label: 'Agents', icon: Users },
  { id: 'training', label: 'AI Training', icon: Brain },
  { id: 'analytics', label: 'Analytics', icon: BarChart },
  { id: 'settings', label: 'Settings', icon: Settings }
];