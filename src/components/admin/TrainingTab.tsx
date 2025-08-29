import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Label } from '../ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import {
  Brain, Upload, Download, Plus, Trash2, Edit, Eye,
  Database, Settings, Target,
  TrendingUp, Zap,
  Cpu
} from 'lucide-react';
import { recentTraining } from './constants';

interface TrainingData {
  id: string;
  question: string;
  answer: string;
  category: string;
  language: string;
  confidence: number;
  lastUpdated: string;
  status: 'active' | 'pending' | 'archived';
}

interface TrainingModel {
  id: string;
  name: string;
  version: string;
  accuracy: number;
  trainingData: number;
  lastTrained: string;
  status: 'active' | 'training' | 'draft';
  language: string;
  category: string;
}

const mockTrainingData: TrainingData[] = [
  {
    id: 'TD-001',
    question: 'How can I track my order?',
    answer: 'You can track your order using the tracking number provided in your confirmation email. Visit our tracking page or use the Glotelho mobile app.',
    category: 'Orders',
    language: 'English',
    confidence: 95,
    lastUpdated: '2024-01-25',
    status: 'active'
  },
  {
    id: 'TD-002',
    question: 'What payment methods are accepted?',
    answer: 'We accept credit cards (Visa, Mastercard), Mobile Money (MTN, Orange), bank transfers, and cash on delivery in certain areas.',
    category: 'Payments',
    language: 'English',
    confidence: 98,
    lastUpdated: '2024-01-24',
    status: 'active'
  },
  {
    id: 'TD-003',
    question: 'How can I return a product?',
    answer: 'To return a product, contact our customer service within 14 days of receipt. We will provide you with a free return label.',
    category: 'Returns',
    language: 'English',
    confidence: 92,
    lastUpdated: '2024-01-23',
    status: 'active'
  }
];

const mockModels: TrainingModel[] = [
  {
    id: 'MODEL-001',
    name: 'Glotelho Assistant v3.2',
    version: '3.2.1',
    accuracy: 94.5,
    trainingData: 15420,
    lastTrained: '2024-01-25',
    status: 'active',
    language: 'English',
    category: 'General'
  },
  {
    id: 'MODEL-002',
    name: 'Payment Specialist',
    version: '2.1.0',
    accuracy: 97.2,
    trainingData: 3480,
    lastTrained: '2024-01-20',
    status: 'active',
    language: 'English',
    category: 'Payments'
  },
  {
    id: 'MODEL-003',
    name: 'Order Support Bot',
    version: '1.8.3',
    accuracy: 89.1,
    trainingData: 8920,
    lastTrained: '2024-01-18',
    status: 'training',
    language: 'English',
    category: 'Orders'
  }
];

export function TrainingTab() {
  const [botTrainingText, setBotTrainingText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('english');
  const [trainingData, setTrainingData] = useState<TrainingData[]>(mockTrainingData);
  const [models, setModels] = useState<TrainingModel[]>(mockModels);
  const [isTraining, setIsTraining] = useState(false);
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [isCreateDataDialogOpen, setIsCreateDataDialogOpen] = useState(false);
  const [newDataForm, setNewDataForm] = useState({
    question: '',
    answer: '',
    category: '',
    language: 'English'
  });

  const handleTrainModel = async () => {
    if (!botTrainingText.trim() || !selectedCategory) return;

    setIsTraining(true);

    // Simulate training process
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Add new training session
    const newSession = {
      id: `TRAIN-${Date.now()}`,
      topic: selectedCategory,
      date: new Date().toLocaleDateString('en-US'),
      status: 'completed' as const,
      accuracy: `${(Math.random() * 10 + 90).toFixed(1)}%`
    };

    setBotTrainingText('');
    setSelectedCategory('');
    setIsTraining(false);

    console.log('New training session created:', newSession);
  };

  const handleBulkUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv,.json,.txt';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        console.log('Bulk upload file:', file.name);
        // Simulate file processing
      }
    };
    input.click();
  };

  const handleCreateTrainingData = () => {
    const newData: TrainingData = {
      id: `TD-${Date.now()}`,
      question: newDataForm.question,
      answer: newDataForm.answer,
      category: newDataForm.category,
      language: newDataForm.language,
      confidence: Math.floor(Math.random() * 20 + 80),
      lastUpdated: new Date().toISOString().split('T')[0],
      status: 'pending'
    };

    setTrainingData(prev => [newData, ...prev]);
    setNewDataForm({ question: '', answer: '', category: '', language: 'English' });
    setIsCreateDataDialogOpen(false);
  };

  const handleDeleteTrainingData = (id: string) => {
    setTrainingData(prev => prev.filter(item => item.id !== id));
  };

  const handleExportTrainingData = () => {
    const csv = [
      'ID,Question,Answer,Category,Language,Confidence,LastUpdated,Status',
      ...trainingData.map(item =>
        `${item.id},"${item.question}","${item.answer}",${item.category},${item.language},${item.confidence},${item.lastUpdated},${item.status}`
      )
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `training_data_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 space-y-6 max-w-full overflow-x-hidden">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Train Chatbot</h2>
        <p className="text-gray-600 mt-1">Improve AI responses with new data</p>
      </div>
      <Tabs defaultValue="training" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="training">AI Training</TabsTrigger>
          <TabsTrigger value="data">Training Data</TabsTrigger>
          <TabsTrigger value="models">Models</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="training" className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* AI Training Interface */}
            <Card className="bg-white/80 backdrop-blur-sm border-slate-600/20 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-slate-600/10 to-slate-700/10 border-b border-slate-600/20">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-slate-600 to-slate-700 rounded-xl flex items-center justify-center">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="text-xl text-gray-900">Train Chatbot</span>
                    <p className="text-sm text-slate-600 font-normal">Improve AI responses with new data</p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
                  <div>
                    <Label className="text-sm font-semibold text-gray-700 mb-3">Training Language</Label>
                    <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                      <SelectTrigger className="bg-white border-slate-600/30 focus:border-slate-600 h-12">
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="french">French</SelectItem>
                        <SelectItem value="ewondo">Ewondo</SelectItem>
                        <SelectItem value="bamileke">Bamileke</SelectItem>
                        <SelectItem value="fulfulde">Fulfulde</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-semibold text-gray-700 mb-3">Training Topic</Label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="bg-white border-slate-600/30 focus:border-slate-600 h-12">
                        <SelectValue placeholder="Select topic" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="products">Product Information</SelectItem>
                        <SelectItem value="orders">Order Management</SelectItem>
                        <SelectItem value="payments">Payment Processing</SelectItem>
                        <SelectItem value="returns">Returns and Refunds</SelectItem>
                        <SelectItem value="delivery">Delivery Information</SelectItem>
                        <SelectItem value="support">Technical Support</SelectItem>
                        <SelectItem value="account">Account Management</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-semibold text-gray-700 mb-3">Training Content</Label>
                    <Textarea
                      placeholder="Enter training data, FAQ, or conversation examples..."
                      value={botTrainingText}
                      onChange={(e) => setBotTrainingText(e.target.value)}
                      className="min-h-32 max-w-lg bg-white border-slate-600/30 focus:border-slate-600"
                      maxLength={256}
                    />
                    <div className="text-xs text-gray-500 mt-1">
                      {botTrainingText.length}/256 characters
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      className="flex-1 bg-gradient-to-r from-[#C89F3C] to-[#B8903A] text-black hover:from-[#B8903A] hover:to-[#A68234]"
                      onClick={handleTrainModel}
                      disabled={isTraining || !botTrainingText.trim() || !selectedCategory}
                    >
                      {isTraining ? (
                        <>
                          <Cpu className="w-4 h-4 mr-2 animate-spin" />
                          Training in progress...
                        </>
                      ) : (
                        <>
                          <Brain className="w-4 h-4 mr-2" />
                          Train AI Model
                        </>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      className="border-slate-600/30 hover:bg-slate-50"
                      onClick={handleBulkUpload}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Import File
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Training History */}
            <Card className="bg-white/80 backdrop-blur-sm border-slate-600/20 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-slate-600/10 to-slate-700/10 border-b border-slate-600/20">
                <CardTitle className="text-xl text-gray-900">Recent Training Sessions</CardTitle>
                <CardDescription className="text-slate-600">AI training history and accuracy</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {recentTraining.map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-slate-600 to-slate-700 rounded-lg flex items-center justify-center">
                          <Brain className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{session.topic}</p>
                          <p className="text-sm text-gray-600">{session.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={session.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}>
                          {session.accuracy}
                        </Badge>
                        <p className="text-xs text-gray-500 mt-1">{session.status === 'completed' ? 'Completed' : 'In Progress'}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <Button variant="outline" className="w-full border-slate-600/30 hover:bg-slate-50">
                    <Download className="w-4 h-4 mr-2" />
                    Export Training Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="data" className="space-y-6">
          <Card className="bg-white/80 backdrop-blur-sm border-slate-600/20 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-slate-600/10 to-slate-700/10 border-b border-slate-600/20">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-3">
                    <Database className="w-6 h-6 text-slate-600" />
                    Training Data
                  </CardTitle>
                  <CardDescription>Manage question-answer pairs for AI training</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleExportTrainingData}
                  >
                    <Download className="w-4 h-4 mr-1" />
                    Export
                  </Button>
                  <Button
                    size="sm"
                    className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90"
                    onClick={() => setIsCreateDataDialogOpen(true)}
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar">
                {trainingData.map((item) => (
                  <Card key={item.id} className="border border-gray-200">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">
                              {item.category}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {item.language}
                            </Badge>
                            <Badge
                              className={`text-xs ${item.status === 'active'
                                ? 'bg-green-100 text-green-800'
                                : item.status === 'pending'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-gray-100 text-gray-800'
                                }`}
                            >
                              {item.status}
                            </Badge>
                          </div>
                          <p className="font-medium text-gray-900 mb-1">{item.question}</p>
                          <p className="text-sm text-gray-600 mb-2">{item.answer}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span>Confidence: {item.confidence}%</span>
                            <span>Updated: {item.lastUpdated}</span>
                          </div>
                        </div>
                        <div className="flex gap-1 ml-4">
                          <Button size="sm" variant="ghost">
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDeleteTrainingData(item.id)}
                          >
                            <Trash2 className="w-3 h-3 text-red-600" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="models" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {models.map((model) => (
              <Card
                key={model.id}
                className={`bg-white/80 backdrop-blur-sm border-slate-600/20 shadow-xl cursor-pointer transition-all ${selectedModel === model.id ? 'ring-2 ring-[#C89F3C]' : ''
                  }`}
                onClick={() => setSelectedModel(model.id)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{model.name}</CardTitle>
                    <Badge
                      className={
                        model.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : model.status === 'training'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-800'
                      }
                    >
                      {model.status}
                    </Badge>
                  </div>
                  <CardDescription>Version {model.version}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Accuracy</span>
                        <span className="font-medium">{model.accuracy}%</span>
                      </div>
                      <Progress value={model.accuracy} className="h-2" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Data</p>
                        <p className="font-medium">{model.trainingData.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Category</p>
                        <p className="font-medium">{model.category}</p>
                      </div>
                    </div>

                    <div className="text-xs text-gray-500">
                      Last trained: {model.lastTrained}
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Settings className="w-3 h-3 mr-1" />
                        Configure
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Eye className="w-3 h-3 mr-1" />
                        Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-white/80 backdrop-blur-sm border-slate-600/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Average Accuracy</p>
                    <p className="text-2xl font-bold text-gray-900">93.6%</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="w-3 h-3 text-green-600 mr-1" />
                      <span className="text-sm text-green-600">+2.1%</span>
                    </div>
                  </div>
                  <Target className="w-8 h-8 text-slate-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-slate-600/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Training Data</p>
                    <p className="text-2xl font-bold text-gray-900">27,820</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="w-3 h-3 text-green-600 mr-1" />
                      <span className="text-sm text-green-600">+1,245</span>
                    </div>
                  </div>
                  <Database className="w-8 h-8 text-slate-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-slate-600/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Active Models</p>
                    <p className="text-2xl font-bold text-gray-900">12</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="w-3 h-3 text-green-600 mr-1" />
                      <span className="text-sm text-green-600">+3</span>
                    </div>
                  </div>
                  <Cpu className="w-8 h-8 text-slate-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-slate-600/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Response Time</p>
                    <p className="text-2xl font-bold text-gray-900">0.8s</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="w-3 h-3 text-green-600 mr-1" />
                      <span className="text-sm text-green-600">-0.2s</span>
                    </div>
                  </div>
                  <Zap className="w-8 h-8 text-slate-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-white/80 backdrop-blur-sm border-slate-600/20">
            <CardHeader>
              <CardTitle>Model Performance by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { category: 'Payments', accuracy: 97.2, trend: '+1.5%' },
                  { category: 'Orders', accuracy: 94.8, trend: '+0.8%' },
                  { category: 'Returns', accuracy: 92.1, trend: '+2.1%' },
                  { category: 'Technical Support', accuracy: 89.5, trend: '-0.5%' },
                  { category: 'Products', accuracy: 95.7, trend: '+1.2%' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">{item.category}</span>
                        <span className="text-sm text-gray-600">{item.accuracy}%</span>
                      </div>
                      <Progress value={item.accuracy} className="h-2" />
                    </div>
                    <span className="text-sm text-green-600 ml-4">{item.trend}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Create Training Data Dialog */}
      <Dialog open={isCreateDataDialogOpen} onOpenChange={setIsCreateDataDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add Training Data</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="question">Question</Label>
              <Input
                id="question"
                placeholder="Enter customer question..."
                value={newDataForm.question}
                onChange={(e) => setNewDataForm({ ...newDataForm, question: e.target.value })}
                maxLength={256}
              />
            </div>
            <div>
              <Label htmlFor="answer">Answer</Label>
              <Textarea
                id="answer"
                placeholder="Enter appropriate response..."
                value={newDataForm.answer}
                onChange={(e) => setNewDataForm({ ...newDataForm, answer: e.target.value })}
                maxLength={256}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category">Category</Label>
                <Select onValueChange={(value) => setNewDataForm({ ...newDataForm, category: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Orders">Orders</SelectItem>
                    <SelectItem value="Payments">Payments</SelectItem>
                    <SelectItem value="Returns">Returns</SelectItem>
                    <SelectItem value="Support">Support</SelectItem>
                    <SelectItem value="Products">Products</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="language">Language</Label>
                <Select
                  value={newDataForm.language}
                  onValueChange={(value) => setNewDataForm({ ...newDataForm, language: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="French">French</SelectItem>
                    <SelectItem value="Ewondo">Ewondo</SelectItem>
                    <SelectItem value="Bamileke">Bamileke</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setIsCreateDataDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90"
                onClick={handleCreateTrainingData}
              >
                Create
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}