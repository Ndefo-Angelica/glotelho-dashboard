import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { 
  MessageCircle, 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  Star, 
  Phone,
  CheckCircle,
  AlertTriangle,
  BarChart3,
  Activity,
  UserCheck} from 'lucide-react';

// Mock data for charts
const dailyMetrics = [
  { day: 'Mon', conversations: 245, resolved: 220, calls: 85, satisfaction: 4.5 },
  { day: 'Tue', conversations: 280, resolved: 265, calls: 92, satisfaction: 4.6 },
  { day: 'Wed', conversations: 320, resolved: 295, calls: 105, satisfaction: 4.4 },
  { day: 'Thu', conversations: 290, resolved: 275, calls: 88, satisfaction: 4.7 },
  { day: 'Fri', conversations: 350, resolved: 330, calls: 120, satisfaction: 4.8 },
  { day: 'Sat', conversations: 180, resolved: 165, calls: 65, satisfaction: 4.5 },
  { day: 'Sun', conversations: 120, resolved: 110, calls: 45, satisfaction: 4.6 }
];

const agentPerformance = [
  { name: 'Sarah Wilson', conversations: 45, resolved: 42, rating: 4.8, efficiency: 95 },
  { name: 'Mike Johnson', conversations: 38, resolved: 35, rating: 4.6, efficiency: 92 },
  { name: 'Lisa Chen', conversations: 52, resolved: 48, rating: 4.9, efficiency: 96 },
  { name: 'James Brown', conversations: 41, resolved: 39, rating: 4.5, efficiency: 88 },
  { name: 'Emma Davis', conversations: 47, resolved: 44, rating: 4.7, efficiency: 94 }
];

const issueCategories = [
  { name: 'Order Issues', value: 35, color: '#3B82F6' },
  { name: 'Payment', value: 25, color: '#10B981' },
  { name: 'Technical', value: 20, color: '#F59E0B' },
  { name: 'Returns', value: 15, color: '#EF4444' },
  { name: 'Other', value: 5, color: '#8B5CF6' }
];

const monthlyTrends = [
  { month: 'Jan', conversations: 1800, agents: 12, satisfaction: 4.2 },
  { month: 'Feb', conversations: 2100, agents: 14, satisfaction: 4.4 },
  { month: 'Mar', conversations: 2400, agents: 16, satisfaction: 4.6 },
  { month: 'Apr', conversations: 2200, agents: 15, satisfaction: 4.3 },
  { month: 'May', conversations: 2600, agents: 18, satisfaction: 4.7 },
  { month: 'Jun', conversations: 2900, agents: 20, satisfaction: 4.8 }
];



export function OverviewAnalyticsTab() {
  const kpis = [
    {
      title: 'Total Conversations',
      value: '2,847',
      change: '+12.5%',
      trend: 'up',
      icon: MessageCircle,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Active Agents',
      value: '18',
      change: '+2',
      trend: 'up',
      icon: UserCheck,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Resolution Rate',
      value: '94.2%',
      change: '+2.1%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    {
      title: 'Avg Response Time',
      value: '2.3m',
      change: '-18%',
      trend: 'up',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Customer Satisfaction',
      value: '4.7/5',
      change: '+0.2',
      trend: 'up',
      icon: Star,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      title: 'Calls Handled',
      value: '1,245',
      change: '+8.3%',
      trend: 'up',
      icon: Phone,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  const alertsAndNotifications = [
    {
      type: 'warning',
      title: 'High Queue Volume',
      message: '15+ customers waiting in queue',
      time: '2 min ago'
    },
    {
      type: 'info',
      title: 'New Agent Online',
      message: 'Sarah Wilson started her shift',
      time: '5 min ago'
    },
    {
      type: 'success',
      title: 'SLA Target Met',
      message: '95% response time target achieved',
      time: '10 min ago'
    }
  ];

  return (
    <div className="p-6 space-y-6 max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">System Overview & Analytics</h2>
          <p className="text-gray-600 mt-1">Real-time insights and performance metrics</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm">
            <Activity className="h-4 w-4 mr-2" />
            Live Data
          </Button>
          <Button variant="outline" size="sm">
            Export Report
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <Card key={index} className="border border-gray-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-lg ${kpi.bgColor}`}>
                    <Icon className={`h-4 w-4 ${kpi.color}`} />
                  </div>
                  <div className="flex items-center gap-1">
                    {kpi.trend === 'up' ? (
                      <TrendingUp className="h-3 w-3 text-green-600" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-600" />
                    )}
                    <span className={`text-xs font-medium ${
                      kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {kpi.change}
                    </span>
                  </div>
                </div>
                <h3 className="text-xs font-medium text-gray-600 mb-1">{kpi.title}</h3>
                <p className="text-lg font-bold text-gray-900">{kpi.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Performance */}
        <Card className="col-span-1">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              Daily Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dailyMetrics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="conversations" fill="#3B82F6" name="Conversations" />
                <Bar dataKey="resolved" fill="#10B981" name="Resolved" />
                <Bar dataKey="calls" fill="#F59E0B" name="Calls" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Issue Categories */}
        <Card className="col-span-1">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5 text-green-600" />
              Issue Categories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={issueCategories}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {issueCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              {issueCategories.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-sm text-gray-600">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Secondary Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trends */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-purple-600" />
              Monthly Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="conversations" 
                  stackId="1"
                  stroke="#8884d8" 
                  fill="#8884d8" 
                  name="Conversations"
                />
                <Area 
                  type="monotone" 
                  dataKey="satisfaction" 
                  stackId="2"
                  stroke="#82ca9d" 
                  fill="#82ca9d" 
                  name="Satisfaction"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Satisfaction Trend */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-600" />
              Customer Satisfaction Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailyMetrics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis domain={[4.0, 5.0]} />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="satisfaction" 
                  stroke="#F59E0B" 
                  strokeWidth={3}
                  name="Rating"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Performing Agents */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-blue-600" />
              Top Performing Agents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {agentPerformance.map((agent, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#C89F3C] rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-black">
                        {agent.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{agent.name}</p>
                      <p className="text-sm text-gray-600">{agent.conversations} conversations</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="font-medium">{agent.rating}</span>
                    </div>
                    <p className="text-sm text-gray-600">{agent.efficiency}% efficiency</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Live Alerts */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              Live Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {alertsAndNotifications.map((alert, index) => (
                <div key={index} className="flex gap-3 p-3 rounded-lg border border-gray-200">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    alert.type === 'warning' ? 'bg-orange-500' :
                    alert.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                  }`}></div>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{alert.title}</h4>
                    <p className="text-xs text-gray-600">{alert.message}</p>
                    <p className="text-xs text-gray-400 mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}