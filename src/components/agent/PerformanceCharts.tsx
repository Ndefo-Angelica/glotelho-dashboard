import {  BarChart,  Bar,  XAxis,  YAxis,  CartesianGrid, Tooltip, 
  Legend,  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import {  TrendingUp,  TrendingDown,  Clock,  MessageCircle,  Star, Phone, Target, Award} from 'lucide-react';

const weeklyData = [
  { day: 'Mon', conversations: 24, calls: 8, resolved: 22, avgTime: 12 },
  { day: 'Tue', conversations: 28, calls: 12, resolved: 26, avgTime: 10 },
  { day: 'Wed', conversations: 32, calls: 15, resolved: 30, avgTime: 8 },
  { day: 'Thu', conversations: 26, calls: 9, resolved: 24, avgTime: 14 },
  { day: 'Fri', conversations: 35, calls: 18, resolved: 33, avgTime: 9 },
  { day: 'Sat', conversations: 18, calls: 6, resolved: 16, avgTime: 11 },
  { day: 'Sun', conversations: 12, calls: 4, resolved: 11, avgTime: 13 }
];

const resolutionData = [
  { name: 'Resolved', value: 142, color: '#10B981' },
  { name: 'Escalated', value: 23, color: '#F59E0B' },
  { name: 'Pending', value: 8, color: '#EF4444' }
];

const monthlyTrend = [
  { month: 'Jan', satisfaction: 4.2, conversations: 180 },
  { month: 'Feb', satisfaction: 4.4, conversations: 195 },
  { month: 'Mar', satisfaction: 4.6, conversations: 210 },
  { month: 'Apr', satisfaction: 4.3, conversations: 205 },
  { month: 'May', satisfaction: 4.7, conversations: 225 },
  { month: 'Jun', satisfaction: 4.8, conversations: 240 }
];

export function PerformanceCharts() {
  const kpis = [
    {
      title: 'Total Conversations',
      value: '173',
      change: '+12%',
      trend: 'up',
      icon: MessageCircle,
      color: 'text-blue-600'
    },
    {
      title: 'Resolution Rate',
      value: '94%',
      change: '+2%',
      trend: 'up',
      icon: Target,
      color: 'text-green-600'
    },
    {
      title: 'Avg Response Time',
      value: '2.3m',
      change: '-15%',
      trend: 'up',
      icon: Clock,
      color: 'text-orange-600'
    },
    {
      title: 'Customer Rating',
      value: '4.8',
      change: '+0.2',
      trend: 'up',
      icon: Star,
      color: 'text-yellow-600'
    },
    {
      title: 'Calls Handled',
      value: '72',
      change: '+8%',
      trend: 'up',
      icon: Phone,
      color: 'text-purple-600'
    },
    {
      title: 'Performance Score',
      value: '96',
      change: '+3%',
      trend: 'up',
      icon: Award,
      color: 'text-[#C89F3C]'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">Performance Dashboard</h2>
        <p className="text-gray-600 mt-1">Track your performance metrics and achievements</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <Card key={index} className="border border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className={`h-5 w-5 ${kpi.color}`} />
                    <span className="text-sm font-medium text-gray-600">{kpi.title}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {kpi.trend === 'up' ? (
                      <TrendingUp className="h-3 w-3 text-green-600" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-600" />
                    )}
                    <span className={`text-xs ${
                      kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {kpi.change}
                    </span>
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900 mt-2">{kpi.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="h-5 w-5 text-blue-600" />
              Weekly Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="conversations" fill="#3B82F6" name="Conversations" />
                <Bar dataKey="calls" fill="#10B981" name="Calls" />
                <Bar dataKey="resolved" fill="#F59E0B" name="Resolved" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Resolution Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5 text-green-600" />
              Resolution Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={resolutionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {resolutionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-4">
              {resolutionData.map((item, index) => (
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Satisfaction Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-600" />
              Customer Satisfaction Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[3.5, 5]} />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="satisfaction" 
                  stroke="#F59E0B" 
                  strokeWidth={2}
                  name="Satisfaction Rating"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Response Time Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-orange-600" />
              Response Time Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="avgTime" 
                  stroke="#EF4444" 
                  strokeWidth={2}
                  name="Avg Response Time (min)"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Performance Goals */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-blue-600" />
            Performance Goals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <h4 className="font-medium">Monthly Conversation Target</h4>
                <p className="text-sm text-gray-600">Target: 200 conversations</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-[#C89F3C] h-2 rounded-full" style={{ width: '87%' }}></div>
                </div>
                <Badge className="bg-[#C89F3C]/10 text-[#C89F3C]">87%</Badge>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <h4 className="font-medium">Customer Satisfaction Goal</h4>
                <p className="text-sm text-gray-600">Target: 4.5/5.0 rating</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '96%' }}></div>
                </div>
                <Badge className="bg-green-100 text-green-800">96%</Badge>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <h4 className="font-medium">Resolution Rate Goal</h4>
                <p className="text-sm text-gray-600">Target: 90% resolution rate</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                </div>
                <Badge className="bg-blue-100 text-blue-800">94%</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}