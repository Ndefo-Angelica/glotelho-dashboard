import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Progress } from '../ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { 
  Users, Search, Edit, Eye, Star, 
  TrendingUp, 
  UserPlus, Settings, Activity, 
  Languages
} from 'lucide-react';
import { getStatusColor } from './helpers';

const agentData = [
  {
    id: 'AGT-001',
    name: 'Marie Ngo',
    email: 'marie.ngo@glotelho.cm',
    phone: '+237 690 123 456',
    status: 'online',
    role: 'Senior Agent',
    languages: ['French', 'English', 'Spanish'],
    hireDate: '2023-05-15',
    location: 'Yaoundé, Cameroun',
    activeChats: 4,
    queuedCalls: 2,
    todayStats: {
      chatsHandled: 24,
      callsHandled: 12,
      avgResponseTime: '1.2m',
      customerSatisfaction: 4.8,
      resolutionRate: 96
    },
    weeklyStats: {
      totalInteractions: 156,
      avgSatisfaction: 4.7,
      resolutionRate: 94,
      efficiency: 98
    },
    specialties: ['Payment issues', 'Order Support', 'Technical Support'],
    avatar: 'MN'
  },
  {
    id: 'AGT-002',
    name: 'Joseph Kameni',
    email: 'joseph.kameni@glotelho.cm',
    phone: '+237 677 234 567',
    status: 'online',
    role: 'Agent',
    languages: ['French', 'English', 'Chinese'],
    hireDate: '2023-08-20',
    location: 'Douala, Cameroun',
    activeChats: 3,
    queuedCalls: 1,
    todayStats: {
      chatsHandled: 22,
      callsHandled: 15,
      avgResponseTime: '1.5m',
      customerSatisfaction: 4.6,
      resolutionRate: 92
    },
    weeklyStats: {
      totalInteractions: 142,
      avgSatisfaction: 4.5,
      resolutionRate: 91,
      efficiency: 95
    },
    specialties: ['Order Support', 'Return Requests'],
    avatar: 'JK'
  },
  {
    id: 'AGT-003',
    name: 'Anne Mbong',
    email: 'anne.mbong@glotelho.cm',
    phone: '+237 650 345 678',
    status: 'busy',
    role: 'Senior Agent',
    languages: ['French', 'English', 'Japanese'],
    hireDate: '2023-03-10',
    location: 'Douala, Cameroun',
    activeChats: 5,
    queuedCalls: 3,
    todayStats: {
      chatsHandled: 28,
      callsHandled: 10,
      avgResponseTime: '1.1m',
      customerSatisfaction: 4.9,
      resolutionRate: 98
    },
    weeklyStats: {
      totalInteractions: 168,
      avgSatisfaction: 4.8,
      resolutionRate: 97,
      efficiency: 99
    },
    specialties: ['Technical Support', 'Payment issues', 'VIP Support'],
    avatar: 'AM'
  },
  {
    id: 'AGT-004',
    name: 'Paul Essomba',
    email: 'paul.essomba@glotelho.cm',
    phone: '+237 695 456 789',
    status: 'away',
    role: 'Agent',
    languages: ['French', 'Roman', 'English'],
    hireDate: '2023-11-05',
    location: 'Yaoundé, Cameroun',
    activeChats: 0,
    queuedCalls: 0,
    todayStats: {
      chatsHandled: 18,
      callsHandled: 8,
      avgResponseTime: '1.8m',
      customerSatisfaction: 4.4,
      resolutionRate: 88
    },
    weeklyStats: {
      totalInteractions: 98,
      avgSatisfaction: 4.3,
      resolutionRate: 87,
      efficiency: 88
    },
    specialties: ['Order Support', 'General requests'],
    avatar: 'PE'
  },
  {
    id: 'AGT-005',
    name: 'Aminata Fofana',
    email: 'aminata.fofana@glotelho.cm',
    phone: '+237 681 567 890',
    status: 'online',
    role: 'Team Lead',
    languages: ['French', 'English', 'Arab'],
    hireDate: '2022-12-01',
    location: 'Maroua, Cameroun',
    activeChats: 2,
    queuedCalls: 1,
    todayStats: {
      chatsHandled: 16,
      callsHandled: 6,
      avgResponseTime: '0.9m',
      customerSatisfaction: 4.9,
      resolutionRate: 99
    },
    weeklyStats: {
      totalInteractions: 89,
      avgSatisfaction: 4.9,
      resolutionRate: 98,
      efficiency: 97
    },
    specialties: ['Team Management', 'VIP Support', 'Escalations'],
    avatar: 'AF'
  }
];

const teamMetrics = [
  { label: 'Total Active Agents', value: '24', change: '+2', trend: 'up' },
  { label: 'Average Response Time', value: '1.3m', change: '-0.2m', trend: 'down' },
  { label: 'Team Satisfaction Score', value: '4.7/5', change: '+0.1', trend: 'up' },
  { label: 'Overall Efficiency', value: '95.4%', change: '+1.2%', trend: 'up' }
];

export function AgentsTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [isAddAgentDialogOpen, setIsAddAgentDialogOpen] = useState(false);
  const [newAgentData, setNewAgentData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: '',
    languages: [] as string[],
    specialties: [] as string[],
    location: ''
  });

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Team Lead': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Senior Agent': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Agent': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 95) return 'text-green-600';
    if (efficiency >= 90) return 'text-yellow-600';
    return 'text-red-600';
  };

  const filteredAgents = agentData.filter(agent => {
    const matchesSearch = searchQuery === '' || 
      agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = selectedStatus === 'all' || agent.status === selectedStatus;
    const matchesRole = selectedRole === 'all' || agent.role === selectedRole;
    
    return matchesSearch && matchesStatus && matchesRole;
  });

  const handleAddAgent = () => {
    // Simulate adding new agent
    console.log('Adding new agent:', newAgentData);
    setIsAddAgentDialogOpen(false);
    // Reset form
    setNewAgentData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      role: '',
      languages: [],
      specialties: [],
      location: ''
    });
  };

  return (
   <div className="p-6 space-y-6 max-w-full overflow-x-hidden">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Manage Agents</h2>
        <p className="text-gray-600 mt-1">Manage Agents and view interactions with customers</p>
      </div>
      {/* Team Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {teamMetrics.map((metric, index) => (
          <Card key={index} className="bg-white/80 backdrop-blur-sm border-slate-600/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{metric.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="w-3 h-3 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">{metric.change}</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-slate-600/10 to-slate-700/10 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-slate-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Agent Management */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Agents List */}
        <Card className="xl:col-span-2 bg-white/80 backdrop-blur-sm border-slate-600/20 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-slate-600/10 to-slate-700/10 border-b border-slate-600/20">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-slate-600 to-slate-700 rounded-xl flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl text-gray-900">Support Agents</span>
                </CardTitle>
                <CardDescription className="text-slate-600">Manage team members and monitor their performance</CardDescription>
              </div>
              <Button 
                className="bg-gradient-to-r from-[#C89F3C] to-[#B8903A] text-black hover:from-[#B8903A] hover:to-[#A68234]"
                onClick={() => setIsAddAgentDialogOpen(true)}
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Add Agent
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-6">
              {/* Enhanced Filters */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Input
                  placeholder="Search agents..."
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
                    <SelectItem value="online">Online</SelectItem>
                    <SelectItem value="busy">Busy</SelectItem>
                    <SelectItem value="away">Absent</SelectItem>
                    <SelectItem value="offline">Offline</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedRole} onValueChange={setSelectedRole}>
                  <SelectTrigger className="bg-white border-slate-600/30">
                    <SelectValue placeholder="Tous les rôles" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All roles</SelectItem>
                    <SelectItem value="Chef d'équipe">Team Lead</SelectItem>
                    <SelectItem value="Agent Senior">Senior Agent</SelectItem>
                    <SelectItem value="Agent">Agent</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="bg-gradient-to-r from-slate-600 to-slate-700">
                  <Search className="w-4 h-4 mr-2" />
                  Research
                </Button>
              </div>

              {/* Agents List */}
              <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar">
                {filteredAgents.map((agent) => (
                  <Card 
                    key={agent.id} 
                    className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                      selectedAgent === agent.id 
                        ? 'border-slate-600 bg-slate-50' 
                        : 'border-slate-600/20 hover:border-slate-600/40'
                    }`}
                    onClick={() => setSelectedAgent(agent.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-[#1e3a8a] to-[#1e40af] rounded-full flex items-center justify-center text-white text-sm font-semibold">
                            {agent.avatar}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-gray-900">{agent.name}</h3>
                              <Badge className={getStatusColor(agent.status)} variant="outline">
                                <Activity className="w-3 h-3 mr-1" />
                                {agent.status}
                              </Badge>
                              <Badge className={getRoleColor(agent.role)} variant="outline">
                                {agent.role}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">{agent.email}</p>
                            <p className="text-xs text-gray-500 mb-1">{agent.phone}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span>Languages: {agent.languages.join(', ')}</span>
                              <span>Hired: {agent.hireDate}</span>
                            </div>
                            <p className="text-xs text-gray-500">{agent.location}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-4 mb-2">
                            <div className="text-center">
                              <div className="text-sm font-medium text-gray-900">{agent.activeChats}</div>
                              <div className="text-xs text-gray-500">Active</div>
                            </div>
                            <div className="text-center">
                              <div className="text-sm font-medium text-gray-900">{agent.queuedCalls}</div>
                              <div className="text-xs text-gray-500">Queue</div>
                            </div>
                            <div className="text-center">
                              <div className={`text-sm font-medium ${getEfficiencyColor(agent.weeklyStats.efficiency)}`}>
                                {agent.weeklyStats.efficiency}%
                              </div>
                              <div className="text-xs text-gray-500">Effectiveness</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm">{agent.todayStats.customerSatisfaction}/5</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Agent Details */}
        <Card className="bg-white/80 backdrop-blur-sm border-slate-600/20 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-slate-600/10 to-slate-700/10 border-b border-slate-600/20">
            <CardTitle className="text-lg">Agent details</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {selectedAgent ? (
              <div className="space-y-6">
                {(() => {
                  const agent = agentData.find(a => a.id === selectedAgent);
                  if (!agent) return null;
                  
                  return (
                    <>
                      {/* Agent Profile */}
                      <div className="text-center pb-4 border-b border-gray-200">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#1e3a8a] to-[#1e40af] rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-3">
                          {agent.avatar}
                        </div>
                        <h3 className="font-semibold text-gray-900">{agent.name}</h3>
                        <p className="text-sm text-gray-600">{agent.role}</p>
                        <p className="text-xs text-gray-500">{agent.location}</p>
                        <div className="flex justify-center mt-2">
                          <Badge className={getStatusColor(agent.status)}>
                            {agent.status}
                          </Badge>
                        </div>
                      </div>

                      {/* Today's Performance */}
                      <div>
                        <h4 className="font-medium text-gray-900 mb-3">Today's performance</h4>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="text-center p-3 bg-gray-50 rounded-lg">
                            <div className="text-lg font-bold text-gray-900">{agent.todayStats.chatsHandled}</div>
                            <div className="text-xs text-gray-600">Chats</div>
                          </div>
                          <div className="text-center p-3 bg-gray-50 rounded-lg">
                            <div className="text-lg font-bold text-gray-900">{agent.todayStats.callsHandled}</div>
                            <div className="text-xs text-gray-600">Calls</div>
                          </div>
                          <div className="text-center p-3 bg-gray-50 rounded-lg">
                            <div className="text-lg font-bold text-gray-900">{agent.todayStats.avgResponseTime}</div>
                            <div className="text-xs text-gray-600">Av response</div>
                          </div>
                          <div className="text-center p-3 bg-gray-50 rounded-lg">
                            <div className="text-lg font-bold text-gray-900">{agent.todayStats.resolutionRate}%</div>
                            <div className="text-xs text-gray-600">Resolutions</div>
                          </div>
                        </div>
                      </div>

                      {/* Weekly Stats */}
                      <div>
                        <h4 className="font-medium text-gray-900 mb-3">Weekly overview</h4>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span>Effectiveness</span>
                              <span className={getEfficiencyColor(agent.weeklyStats.efficiency)}>
                                {agent.weeklyStats.efficiency}%
                              </span>
                            </div>
                            <Progress value={agent.weeklyStats.efficiency} className="h-2" />
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span>Resolution rate</span>
                              <span>{agent.weeklyStats.resolutionRate}%</span>
                            </div>
                            <Progress value={agent.weeklyStats.resolutionRate} className="h-2" />
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span>Client Satisfaction</span>
                              <span>{agent.weeklyStats.avgSatisfaction}/5</span>
                            </div>
                            <Progress value={(agent.weeklyStats.avgSatisfaction / 5) * 100} className="h-2" />
                          </div>
                        </div>
                      </div>

                      {/* Specialties */}
                      <div>
                        <h4 className="font-medium text-gray-900 mb-3">Specialities</h4>
                        <div className="flex flex-wrap gap-2">
                          {agent.specialties.map((specialty) => (
                            <Badge key={specialty} variant="outline" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Languages */}
                      <div>
                        <h4 className="font-medium text-gray-900 mb-3">Languages</h4>
                        <div className="flex flex-wrap gap-2">
                          {agent.languages.map((language) => (
                            <Badge key={language} variant="outline" className="text-xs">
                              <Languages className="w-3 h-3 mr-1" />
                              {language}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="space-y-2">
                        <Button className="w-full bg-gradient-to-r from-slate-600 to-slate-700">
                          <Eye className="w-4 h-4 mr-2" />
                        View Full Profile
                        </Button>
                        <Button variant="outline" className="w-full border-slate-600/30">
                          <Edit className="w-4 h-4 mr-2" />
                          Modify Agent
                        </Button>
                        <Button variant="outline" className="w-full border-slate-600/30">
                          <Settings className="w-4 h-4 mr-2" />
                        Manage Schedule
                        </Button>
                      </div>
                    </>
                  );
                })()}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Select an agent to view details</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Add Agent Dialog */}
      <Dialog open={isAddAgentDialogOpen} onOpenChange={setIsAddAgentDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add a new agent </DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">Surname</Label>
                <Input 
                  id="firstName" 
                  placeholder="Enter surname"
                  value={newAgentData.firstName}
                  onChange={(e) => setNewAgentData({...newAgentData, firstName: e.target.value})}
                  maxLength={256}
                />
              </div>
              <div>
                <Label htmlFor="lastName">Name</Label>
                <Input 
                  id="lastName" 
                  placeholder="Entrez name"
                  value={newAgentData.lastName}
                  onChange={(e) => setNewAgentData({...newAgentData, lastName: e.target.value})}
                  maxLength={256}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="exemple@glotelho.cm"
                value={newAgentData.email}
                onChange={(e) => setNewAgentData({...newAgentData, email: e.target.value})}
                maxLength={256}
              />
            </div>
            <div>
              <Label htmlFor="phone">Téléphone</Label>
              <Input 
                id="phone" 
                placeholder="+237 6XX XXX XXX"
                value={newAgentData.phone}
                onChange={(e) => setNewAgentData({...newAgentData, phone: e.target.value})}
                maxLength={256}
              />
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Select onValueChange={(value) => setNewAgentData({...newAgentData, location: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Yaoundé, Cameroun">Yaoundé, Cameroun</SelectItem>
                  <SelectItem value="Douala, Cameroun">Douala, Cameroun</SelectItem>
                  <SelectItem value="Bafoussam, Cameroun">Bafoussam, Cameroun</SelectItem>
                  <SelectItem value="Bamenda, Cameroun">Bamenda, Cameroun</SelectItem>
                  <SelectItem value="Garoua, Cameroun">Garoua, Cameroun</SelectItem>
                  <SelectItem value="Maroua, Cameroun">Maroua, Cameroun</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="role">Rôle</Label>
              <Select onValueChange={(value) => setNewAgentData({...newAgentData, role: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Agent">Agent</SelectItem>
                  <SelectItem value="Agent Senior">Senior Agent</SelectItem>
                  <SelectItem value="Chef d'équipe">Team Lead</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="specialties">Specialty</Label>
              <Textarea 
                id="specialties" 
                placeholder="Order support, Payment issues, Technical support..."
                maxLength={256}
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setIsAddAgentDialogOpen(false)}>
                Annuler
              </Button>
              <Button 
                className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90"
                onClick={handleAddAgent}
              >
                Créer l'agent
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}