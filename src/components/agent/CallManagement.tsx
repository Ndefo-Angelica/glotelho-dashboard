import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Alert, AlertDescription } from '../ui/alert';
import { Separator } from '../ui/seperator';
import {
  Phone, PhoneCall, PhoneOff, Mic, MicOff, Volume2,
  VolumeX, User, MessageSquare, FileText, Calendar, Star, UserPlus, Pause, Play, Square,
  Share, RefreshCw, XCircle, Info, Plus, MoreHorizontal, Headphones, Flag, Send, Save, Eye, BarChart3
} from 'lucide-react';

interface CallSession {
  id: string;
  customer: {
    name: string;
    phone: string;
    email: string;
    avatar?: string;
    location?: string;
    previousCalls: number;
  };
  status: 'incoming' | 'ongoing' | 'on-hold' | 'ended' | 'missed';
  startTime: Date;
  duration: string;
  notes: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: string;
  quality: 'excellent' | 'good' | 'fair' | 'poor';
}

const currentCall: CallSession = {
  id: 'CALL-001',
  customer: {
    name: 'Nkomo Mbah',
    phone: '+237 6 75 45 23 12',
    email: 'nkomo.mbah@example.com',
    location: 'Douala, Cameroon',
    previousCalls: 3
  },
  status: 'ongoing',
  startTime: new Date(Date.now() - 8 * 60 * 1000), // 8 minutes ago
  duration: '08:23',
  notes: '',
  priority: 'medium',
  category: 'Payment Issue',
  quality: 'excellent'
};

export function CallManagement() {
  const [call, setCall] = useState<CallSession>(currentCall);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isOnHold, setIsOnHold] = useState(false);
  const [showTransferDialog, setShowTransferDialog] = useState(false);
  const [showNotesDialog, setShowNotesDialog] = useState(false);
  const [transferAgent, setTransferAgent] = useState('');
  const [callNotes, setCallNotes] = useState('');
  const [callRating, setCallRating] = useState<number>(0);
  const [callTags, setCallTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');

  // Timer for call duration
  useEffect(() => {
    const interval = setInterval(() => {
      if (call.status === 'ongoing' && !isOnHold) {
        const elapsed = Date.now() - call.startTime.getTime();
        const minutes = Math.floor(elapsed / 60000);
        const seconds = Math.floor((elapsed % 60000) / 1000);
        setCall(prev => ({
          ...prev,
          duration: `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
        }));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [call.startTime, call.status, isOnHold]);

  const handleAnswerCall = () => {
    setCall(prev => ({ ...prev, status: 'ongoing' }));
  };

  const handleEndCall = () => {
    setCall(prev => ({ ...prev, status: 'ended' }));
    setShowNotesDialog(true);
  };

  const handleHoldCall = () => {
    setIsOnHold(!isOnHold);
    setCall(prev => ({
      ...prev,
      status: isOnHold ? 'ongoing' : 'on-hold'
    }));
  };

  const handleTransferCall = () => {
    if (transferAgent) {
      setCall(prev => ({ ...prev, status: 'ended' }));
      setShowTransferDialog(false);
      setTransferAgent('');
    }
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
  };

  const handleSpeakerToggle = () => {
    setIsSpeakerOn(!isSpeakerOn);
  };

  const handleRecordingToggle = () => {
    setIsRecording(!isRecording);
  };

  const handleSaveNotes = () => {
    setCall(prev => ({ ...prev, notes: callNotes }));
    setShowNotesDialog(false);
  };

  const addTag = () => {
    if (newTag && !callTags.includes(newTag)) {
      setCallTags(prev => [...prev, newTag]);
      setNewTag('');
    }
  };

  const removeTag = (tag: string) => {
    setCallTags(prev => prev.filter(t => t !== tag));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'incoming':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'ongoing':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'on-hold':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'ended':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'missed':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="h-full overflow-auto bg-gray-50 custom-scrollbar">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Call Management</h2>
            <p className="text-gray-600 mt-1">Active call session with customer</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={`${getStatusColor(call.status)} border animate-pulse`}>
              {call.status === 'ongoing' && <div className="w-2 h-2 rounded-full bg-current mr-1" />}
              {call.status.charAt(0).toUpperCase() + call.status.slice(1).replace('-', ' ')}
            </Badge>
            <Badge className={`${getPriorityColor(call.priority)} border`}>
              {call.priority.charAt(0).toUpperCase() + call.priority.slice(1)} Priority
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Main Call Interface */}
          <div className="xl:col-span-2 space-y-6">
            {/* Customer Info Card */}
            <Card className="shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="bg-[#C89F3C] text-black text-lg">
                        {call.customer.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{call.customer.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {call.customer.phone}
                        </span>
                        {call.customer.location && (
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {call.customer.location}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{call.customer.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">{call.duration}</div>
                    <p className="text-sm text-gray-600">Call Duration</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Category:</span>
                    <p className="font-medium">{call.category}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Call Quality:</span>
                    <Badge variant="outline" className="mt-1 capitalize">
                      {call.quality}
                    </Badge>
                  </div>
                  <div>
                    <span className="text-gray-600">Previous Calls:</span>
                    <p className="font-medium">{call.customer.previousCalls}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Started:</span>
                    <p className="font-medium">{call.startTime.toLocaleTimeString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Call Controls */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Headphones className="h-5 w-5" />
                  Call Controls
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {/* Primary Controls */}
                  {call.status === 'incoming' ? (
                    <Button
                      onClick={handleAnswerCall}
                      className="h-16 bg-green-600 hover:bg-green-700 text-white flex flex-col items-center gap-1"
                    >
                      <PhoneCall className="h-6 w-6" />
                      Answer Call
                    </Button>
                  ) : (
                    <Button
                      onClick={handleEndCall}
                      className="h-16 bg-red-600 hover:bg-red-700 text-white flex flex-col items-center gap-1"
                    >
                      <PhoneOff className="h-6 w-6" />
                      End Call
                    </Button>
                  )}

                  <Button
                    onClick={handleHoldCall}
                    variant={isOnHold ? "default" : "outline"}
                    className={`h-16 flex flex-col items-center gap-1 ${isOnHold ? 'bg-yellow-600 hover:bg-yellow-700 text-white' : ''
                      }`}
                  >
                    {isOnHold ? <Play className="h-6 w-6" /> : <Pause className="h-6 w-6" />}
                    {isOnHold ? 'Resume' : 'Hold'}
                  </Button>

                  <Button
                    onClick={handleMuteToggle}
                    variant={isMuted ? "default" : "outline"}
                    className={`h-16 flex flex-col items-center gap-1 ${isMuted ? 'bg-red-600 hover:bg-red-700 text-white' : ''
                      }`}
                  >
                    {isMuted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
                    {isMuted ? 'Unmute' : 'Mute'}
                  </Button>

                  <Button
                    onClick={handleSpeakerToggle}
                    variant={isSpeakerOn ? "default" : "outline"}
                    className={`h-16 flex flex-col items-center gap-1 ${isSpeakerOn ? 'bg-blue-600 hover:bg-blue-700 text-white' : ''
                      }`}
                  >
                    {isSpeakerOn ? <Volume2 className="h-6 w-6" /> : <VolumeX className="h-6 w-6" />}
                    Speaker
                  </Button>

                  {/* Secondary Controls */}
                  <Button
                    onClick={handleRecordingToggle}
                    variant={isRecording ? "default" : "outline"}
                    className={`h-16 flex flex-col items-center gap-1 ${isRecording ? 'bg-red-600 hover:bg-red-700 text-white animate-pulse' : ''
                      }`}
                  >
                    <Square className="h-6 w-6" />
                    {isRecording ? 'Recording' : 'Record'}
                  </Button>

                  <Button
                    onClick={() => setShowTransferDialog(true)}
                    variant="outline"
                    className="h-16 flex flex-col items-center gap-1"
                  >
                    <Share className="h-6 w-6" />
                    Transfer
                  </Button>

                  <Button
                    onClick={() => setShowNotesDialog(true)}
                    variant="outline"
                    className="h-16 flex flex-col items-center gap-1"
                  >
                    <FileText className="h-6 w-6" />
                    Notes
                  </Button>

                  <Button
                    variant="outline"
                    className="h-16 flex flex-col items-center gap-1"
                    onClick={() => console.log('Add participant')}
                  >
                    <UserPlus className="h-6 w-6" />
                    Add Participant
                  </Button>
                </div>

                {/* Quick Actions Row */}
                <Separator className="my-6" />
                <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
                  <Button size="sm" variant="outline" onClick={() => console.log('Send SMS')}>
                    <MessageSquare className="h-4 w-4 mr-1" />
                    Send SMS
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => console.log('Schedule callback')}>
                    <Calendar className="h-4 w-4 mr-1" />
                    Schedule Callback
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => console.log('Create ticket')}>
                    <Plus className="h-4 w-4 mr-1" />
                    Create Ticket
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => console.log('Send email')}>
                    <Send className="h-4 w-4 mr-1" />
                    Send Email
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => console.log('Flag call')}>
                    <Flag className="h-4 w-4 mr-1" />
                    Flag Call
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => console.log('More actions')}>
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Call Quality & Feedback */}
            {call.status === 'ended' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5" />
                    Call Feedback
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Call Rating</Label>
                    <div className="flex items-center gap-1 mt-2">
                      {Array.from({ length: 5 }, (_, i) => (
                        <button
                          key={i}
                          onClick={() => setCallRating(i + 1)}
                          className={`p-1 transition-colors ${callRating > i ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-200'}`}
                        >
                          <Star className="h-6 w-6 fill-current" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="callTags">Tags</Label>
                    <div className="flex gap-2 mt-2 mb-2">
                      {callTags.map((tag) => (
                        <Badge key={tag} variant="outline" className="flex items-center gap-1">
                          {tag}
                          <button onClick={() => removeTag(tag)}>
                            <XCircle className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Add tag..."
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addTag()}
                      />
                      <Button onClick={addTag} size="sm">Add</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar - Customer Info & Tools */}
          <div className="space-y-6">
            {/* Customer Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Customer Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Email</Label>
                  <p className="text-sm">{call.customer.email}</p>
                </div>
                <div>
                  <Label>Phone</Label>
                  <p className="text-sm font-mono">{call.customer.phone}</p>
                </div>
                {call.customer.location && (
                  <div>
                    <Label>Location</Label>
                    <p className="text-sm">{call.customer.location}</p>
                  </div>
                )}
                <div>
                  <Label>Previous Calls</Label>
                  <p className="text-sm">{call.customer.previousCalls} calls</p>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  <Eye className="h-4 w-4 mr-2" />
                  View Full Profile
                </Button>
              </CardContent>
            </Card>

            {/* Quick Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Quick Notes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Add call notes..."
                  value={callNotes}
                  onChange={(e) => setCallNotes(e.target.value)}
                  className="min-h-[100px]"
                />
                <div className="flex gap-2 mt-3">
                  <Button size="sm" onClick={() => setCallNotes('')}>
                    <RefreshCw className="h-4 w-4 mr-1" />
                    Clear
                  </Button>
                  <Button size="sm" variant="outline">
                    <Save className="h-4 w-4 mr-1" />
                    Auto-Save: On
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Call Statistics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Session Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Quality Score</span>
                  <Badge variant="outline" className="capitalize">
                    {call.quality}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Connection</span>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-sm">Stable</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Recording</span>
                  <Badge variant={isRecording ? "default" : "outline"} className="text-xs">
                    {isRecording ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Transfer Dialog */}
        <Dialog open={showTransferDialog} onOpenChange={setShowTransferDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Share className="h-5 w-5" />
                Transfer Call
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="transferAgent">Transfer to Agent</Label>
                <Select value={transferAgent} onValueChange={setTransferAgent}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select an agent" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="agent1">Kone Asante - Available</SelectItem>
                    <SelectItem value="agent2">Marie Dipanda - Available</SelectItem>
                    <SelectItem value="agent3">Jean Essomba - Busy</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="transferNotes">Transfer Notes</Label>
                <Textarea
                  placeholder="Add notes for the receiving agent..."
                  className="min-h-[80px]"
                />
              </div>

              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  The customer will be transferred to the selected agent. Make sure to provide context in the notes.
                </AlertDescription>
              </Alert>

              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setShowTransferDialog(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={handleTransferCall}
                  disabled={!transferAgent}
                  className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90"
                >
                  <Share className="h-4 w-4 mr-2" />
                  Transfer Call
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Notes Dialog */}
        <Dialog open={showNotesDialog} onOpenChange={setShowNotesDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Call Summary & Notes
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Call Rating</Label>
                <div className="flex items-center gap-1 mt-2">
                  {Array.from({ length: 5 }, (_, i) => (
                    <button
                      key={i}
                      onClick={() => setCallRating(i + 1)}
                      className={`p-1 transition-colors ${callRating > i ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-200'}`}
                    >
                      <Star className="h-6 w-6 fill-current" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="finalNotes">Call Summary</Label>
                <Textarea
                  id="finalNotes"
                  placeholder="Summarize the call outcome, issues resolved, and any follow-up actions needed..."
                  value={callNotes}
                  onChange={(e) => setCallNotes(e.target.value)}
                  className="min-h-[120px]"
                />
              </div>

              <div>
                <Label>Resolution Status</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select resolution status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="resolved">Issue Resolved</SelectItem>
                    <SelectItem value="partial">Partially Resolved</SelectItem>
                    <SelectItem value="escalated">Escalated</SelectItem>
                    <SelectItem value="follow-up">Follow-up Required</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setShowNotesDialog(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveNotes}
                  className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save & Close
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}