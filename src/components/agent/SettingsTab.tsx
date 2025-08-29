import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { Separator } from '../ui/seperator';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { 
  Settings, 
  Save, 
  RefreshCw, 
  Bell, 
  Shield, 
  User, 
  Key,
  Clock,
  Volume2,
  Mic,
  Headphones,
  Download,
  Trash2,
  Eye,
  Camera,
  Target} from 'lucide-react';

interface AgentSettings {
  profile: {
    name: string;
    email: string;
    phone: string;
    avatar: string;
    department: string;
    title: string;
    location: string;
    bio: string;
    skills: string[];
    languages: string[];
  };
  preferences: {
    theme: 'light' | 'dark' | 'auto';
    language: string;
    timezone: string;
    dateFormat: string;
    timeFormat: '12h' | '24h';
    currency: string;
    autoSave: boolean;
    compactMode: boolean;
  };
  notifications: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    pushNotifications: boolean;
    chatAlerts: boolean;
    callAlerts: boolean;
    systemAlerts: boolean;
    soundEnabled: boolean;
    vibrationEnabled: boolean;
    quietHours: {
      enabled: boolean;
      start: string;
      end: string;
    };
  };
  audio: {
    inputDevice: string;
    outputDevice: string;
    microphoneVolume: number;
    speakerVolume: number;
    echoCancellation: boolean;
    noiseSuppression: boolean;
    autoGain: boolean;
    testMode: boolean;
  };
  display: {
    fontSize: 'small' | 'medium' | 'large';
    density: 'compact' | 'comfortable' | 'spacious';
    sidebarCollapsed: boolean;
    showCustomerPhotos: boolean;
    showTimestamps: boolean;
    animationsEnabled: boolean;
    highContrast: boolean;
  };
  security: {
    twoFactorAuth: boolean;
    sessionTimeout: number;
    autoLock: boolean;
    lockTimeout: number;
    biometricAuth: boolean;
    deviceTrust: boolean;
    ipWhitelist: string[];
  };
  performance: {
    targets: {
      dailyCalls: number;
      dailyChats: number;
      responseTime: number;
      satisfactionScore: number;
    };
    workingHours: {
      start: string;
      end: string;
      timezone: string;
      breakDuration: number;
    };
    availability: {
      status: 'available' | 'busy' | 'away' | 'offline';
      customMessage: string;
      autoStatusChange: boolean;
    };
  };
}

export function SettingsTab() {
  const [settings, setSettings] = useState<AgentSettings>({
    profile: {
      name: 'Kone Asante',
      email: 'kone.asante@glotelho.com',
      phone: '+237 6 90 12 34 56',
      avatar: '',
      department: 'Customer Support',
      title: 'Senior Support Agent',
      location: 'Douala, Cameroon',
      bio: 'Experienced customer support agent specializing in payment issues and technical support.',
      skills: ['Payment Processing', 'Technical Support', 'Account Management', 'Billing'],
      languages: ['English', 'French', 'Duala']
    },
    preferences: {
      theme: 'light',
      language: 'en',
      timezone: 'Africa/Douala',
      dateFormat: 'DD/MM/YYYY',
      timeFormat: '24h',
      currency: 'XAF',
      autoSave: true,
      compactMode: false
    },
    notifications: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      chatAlerts: true,
      callAlerts: true,
      systemAlerts: true,
      soundEnabled: true,
      vibrationEnabled: false,
      quietHours: {
        enabled: true,
        start: '22:00',
        end: '08:00'
      }
    },
    audio: {
      inputDevice: 'default',
      outputDevice: 'default',
      microphoneVolume: 75,
      speakerVolume: 80,
      echoCancellation: true,
      noiseSuppression: true,
      autoGain: true,
      testMode: false
    },
    display: {
      fontSize: 'medium',
      density: 'comfortable',
      sidebarCollapsed: false,
      showCustomerPhotos: true,
      showTimestamps: true,
      animationsEnabled: true,
      highContrast: false
    },
    security: {
      twoFactorAuth: true,
      sessionTimeout: 3600,
      autoLock: true,
      lockTimeout: 300,
      biometricAuth: false,
      deviceTrust: true,
      ipWhitelist: []
    },
    performance: {
      targets: {
        dailyCalls: 25,
        dailyChats: 40,
        responseTime: 30,
        satisfactionScore: 4.5
      },
      workingHours: {
        start: '08:00',
        end: '17:00',
        timezone: 'Africa/Douala',
        breakDuration: 60
      },
      availability: {
        status: 'available',
        customMessage: '',
        autoStatusChange: true
      }
    }
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showApiKeys, setShowApiKeys] = useState(false);
  const [unsavedChanges, setUnsavedChanges] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [newLanguage, setNewLanguage] = useState('');

  const handleSave = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    setUnsavedChanges(false);
  };

  const handleReset = () => {
    // Reset to default values
    setUnsavedChanges(false);
  };

  const updateSetting = (path: string[], value: any) => {
    setSettings(prev => {
      const newSettings = { ...prev };
      let current = newSettings;
      
      for (let i = 0; i < path.length - 1; i++) {
        current = current[path[i]];
      }
      
      current[path[path.length - 1]] = value;
      return newSettings;
    });
    setUnsavedChanges(true);
  };

  const addSkill = () => {
    if (newSkill && !settings.profile.skills.includes(newSkill)) {
      updateSetting(['profile', 'skills'], [...settings.profile.skills, newSkill]);
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    updateSetting(['profile', 'skills'], settings.profile.skills.filter(s => s !== skill));
  };

  const addLanguage = () => {
    if (newLanguage && !settings.profile.languages.includes(newLanguage)) {
      updateSetting(['profile', 'languages'], [...settings.profile.languages, newLanguage]);
      setNewLanguage('');
    }
  };

  const removeLanguage = (language: string) => {
    updateSetting(['profile', 'languages'], settings.profile.languages.filter(l => l !== language));
  };

  return (
    <div className="h-full overflow-auto bg-gray-50 custom-scrollbar">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Agent Settings</h2>
            <p className="text-gray-600 mt-1">Manage your profile, preferences, and account settings</p>
          </div>
          <div className="flex gap-2">
            {unsavedChanges && (
              <Badge variant="outline" className="bg-yellow-50 text-yellow-800 border-yellow-200">
                <Clock className="h-3 w-3 mr-1" />
                Unsaved Changes
              </Badge>
            )}
            <Button variant="outline" onClick={handleReset}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Reset
            </Button>
            <Button 
              onClick={handleSave} 
              disabled={isLoading}
              className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90"
            >
              {isLoading ? (
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              Save Changes
            </Button>
          </div>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="preferences" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Preferences
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="audio" className="flex items-center gap-2">
              <Headphones className="h-4 w-4" />
              Audio
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Security
            </TabsTrigger>
            <TabsTrigger value="performance" className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              Performance
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Profile Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Avatar Section */}
                <div className="flex items-center gap-6">
                  <Avatar className="h-24 w-24">
                    <AvatarFallback className="bg-[#C89F3C] text-black text-lg">
                      {settings.profile.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm">
                      <Camera className="h-4 w-4 mr-2" />
                      Change Photo
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Remove Photo
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={settings.profile.name}
                      onChange={(e) => updateSetting(['profile', 'name'], e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={settings.profile.email}
                      onChange={(e) => updateSetting(['profile', 'email'], e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={settings.profile.phone}
                      onChange={(e) => updateSetting(['profile', 'phone'], e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="title">Job Title</Label>
                    <Input
                      id="title"
                      value={settings.profile.title}
                      onChange={(e) => updateSetting(['profile', 'title'], e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="department">Department</Label>
                    <Select 
                      value={settings.profile.department} 
                      onValueChange={(value) => updateSetting(['profile', 'department'], value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Customer Support">Customer Support</SelectItem>
                        <SelectItem value="Technical Support">Technical Support</SelectItem>
                        <SelectItem value="Sales">Sales</SelectItem>
                        <SelectItem value="Billing">Billing</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={settings.profile.location}
                      onChange={(e) => updateSetting(['profile', 'location'], e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    placeholder="Tell us about yourself..."
                    value={settings.profile.bio}
                    onChange={(e) => updateSetting(['profile', 'bio'], e.target.value)}
                    className="min-h-[80px]"
                  />
                </div>

                <div>
                  <Label>Skills & Expertise</Label>
                  <div className="flex flex-wrap gap-2 mt-2 mb-3">
                    {settings.profile.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="flex items-center gap-1">
                        {skill}
                        <button onClick={() => removeSkill(skill)}>
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a skill..."
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                    />
                    <Button onClick={addSkill} size="sm">Add</Button>
                  </div>
                </div>

                <div>
                  <Label>Languages</Label>
                  <div className="flex flex-wrap gap-2 mt-2 mb-3">
                    {settings.profile.languages.map((language) => (
                      <Badge key={language} variant="outline" className="flex items-center gap-1">
                        {language}
                        <button onClick={() => removeLanguage(language)}>
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a language..."
                      value={newLanguage}
                      onChange={(e) => setNewLanguage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addLanguage()}
                    />
                    <Button onClick={addLanguage} size="sm">Add</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preferences" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  General Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="theme">Theme</Label>
                    <Select 
                      value={settings.preferences.theme} 
                      onValueChange={(value: any) => updateSetting(['preferences', 'theme'], value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="auto">Auto (System)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="language">Language</Label>
                    <Select 
                      value={settings.preferences.language} 
                      onValueChange={(value) => updateSetting(['preferences', 'language'], value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="fr">Français</SelectItem>
                        <SelectItem value="es">Español</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select 
                      value={settings.preferences.timezone} 
                      onValueChange={(value) => updateSetting(['preferences', 'timezone'], value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Africa/Douala">Africa/Douala</SelectItem>
                        <SelectItem value="Africa/Lagos">Africa/Lagos</SelectItem>
                        <SelectItem value="UTC">UTC</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="currency">Currency</Label>
                    <Select 
                      value={settings.preferences.currency} 
                      onValueChange={(value) => updateSetting(['preferences', 'currency'], value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="XAF">XAF - Central African Franc</SelectItem>
                        <SelectItem value="EUR">EUR - Euro</SelectItem>
                        <SelectItem value="USD">USD - US Dollar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="dateFormat">Date Format</Label>
                    <Select 
                      value={settings.preferences.dateFormat} 
                      onValueChange={(value) => updateSetting(['preferences', 'dateFormat'], value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                        <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                        <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="timeFormat">Time Format</Label>
                    <Select 
                      value={settings.preferences.timeFormat} 
                      onValueChange={(value: any) => updateSetting(['preferences', 'timeFormat'], value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="12h">12 Hour</SelectItem>
                        <SelectItem value="24h">24 Hour</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Auto-save Settings</Label>
                      <p className="text-sm text-gray-600">Automatically save changes</p>
                    </div>
                    <Switch
                      checked={settings.preferences.autoSave}
                      onCheckedChange={(checked) => updateSetting(['preferences', 'autoSave'], checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Compact Mode</Label>
                      <p className="text-sm text-gray-600">Use compact interface layout</p>
                    </div>
                    <Switch
                      checked={settings.preferences.compactMode}
                      onCheckedChange={(checked) => updateSetting(['preferences', 'compactMode'], checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-gray-600">Receive notifications via email</p>
                    </div>
                    <Switch
                      checked={settings.notifications.emailNotifications}
                      onCheckedChange={(checked) => updateSetting(['notifications', 'emailNotifications'], checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>SMS Notifications</Label>
                      <p className="text-sm text-gray-600">Receive notifications via SMS</p>
                    </div>
                    <Switch
                      checked={settings.notifications.smsNotifications}
                      onCheckedChange={(checked) => updateSetting(['notifications', 'smsNotifications'], checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Push Notifications</Label>
                      <p className="text-sm text-gray-600">Receive browser notifications</p>
                    </div>
                    <Switch
                      checked={settings.notifications.pushNotifications}
                      onCheckedChange={(checked) => updateSetting(['notifications', 'pushNotifications'], checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Chat Alerts</Label>
                      <p className="text-sm text-gray-600">Alert for new chat messages</p>
                    </div>
                    <Switch
                      checked={settings.notifications.chatAlerts}
                      onCheckedChange={(checked) => updateSetting(['notifications', 'chatAlerts'], checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Call Alerts</Label>
                      <p className="text-sm text-gray-600">Alert for incoming calls</p>
                    </div>
                    <Switch
                      checked={settings.notifications.callAlerts}
                      onCheckedChange={(checked) => updateSetting(['notifications', 'callAlerts'], checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Sound Notifications</Label>
                      <p className="text-sm text-gray-600">Play sound for notifications</p>
                    </div>
                    <Switch
                      checked={settings.notifications.soundEnabled}
                      onCheckedChange={(checked) => updateSetting(['notifications', 'soundEnabled'], checked)}
                    />
                  </div>
                </div>

                <Separator />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <Label>Quiet Hours</Label>
                      <p className="text-sm text-gray-600">Disable notifications during specific hours</p>
                    </div>
                    <Switch
                      checked={settings.notifications.quietHours.enabled}
                      onCheckedChange={(checked) => updateSetting(['notifications', 'quietHours', 'enabled'], checked)}
                    />
                  </div>

                  {settings.notifications.quietHours.enabled && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="quietStart">Start Time</Label>
                        <Input
                          id="quietStart"
                          type="time"
                          value={settings.notifications.quietHours.start}
                          onChange={(e) => updateSetting(['notifications', 'quietHours', 'start'], e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="quietEnd">End Time</Label>
                        <Input
                          id="quietEnd"
                          type="time"
                          value={settings.notifications.quietHours.end}
                          onChange={(e) => updateSetting(['notifications', 'quietHours', 'end'], e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="audio" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Headphones className="h-5 w-5" />
                  Audio Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="inputDevice">Microphone</Label>
                    <Select 
                      value={settings.audio.inputDevice} 
                      onValueChange={(value) => updateSetting(['audio', 'inputDevice'], value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="default">Default Microphone</SelectItem>
                        <SelectItem value="headset">Headset Microphone</SelectItem>
                        <SelectItem value="usb">USB Microphone</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="outputDevice">Speakers/Headphones</Label>
                    <Select 
                      value={settings.audio.outputDevice} 
                      onValueChange={(value) => updateSetting(['audio', 'outputDevice'], value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="default">Default Speakers</SelectItem>
                        <SelectItem value="headset">Headset</SelectItem>
                        <SelectItem value="bluetooth">Bluetooth Audio</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <Label>Microphone Volume: {settings.audio.microphoneVolume}%</Label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={settings.audio.microphoneVolume}
                      onChange={(e) => updateSetting(['audio', 'microphoneVolume'], parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  <div>
                    <Label>Speaker Volume: {settings.audio.speakerVolume}%</Label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={settings.audio.speakerVolume}
                      onChange={(e) => updateSetting(['audio', 'speakerVolume'], parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Echo Cancellation</Label>
                      <p className="text-sm text-gray-600">Reduce echo during calls</p>
                    </div>
                    <Switch
                      checked={settings.audio.echoCancellation}
                      onCheckedChange={(checked) => updateSetting(['audio', 'echoCancellation'], checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Noise Suppression</Label>
                      <p className="text-sm text-gray-600">Filter background noise</p>
                    </div>
                    <Switch
                      checked={settings.audio.noiseSuppression}
                      onCheckedChange={(checked) => updateSetting(['audio', 'noiseSuppression'], checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Auto Gain Control</Label>
                      <p className="text-sm text-gray-600">Automatically adjust microphone sensitivity</p>
                    </div>
                    <Switch
                      checked={settings.audio.autoGain}
                      onCheckedChange={(checked) => updateSetting(['audio', 'autoGain'], checked)}
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Mic className="h-4 w-4 mr-2" />
                    Test Microphone
                  </Button>
                  <Button variant="outline" size="sm">
                    <Volume2 className="h-4 w-4 mr-2" />
                    Test Speakers
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Security Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <Alert>
                  <Shield className="h-4 w-4" />
                  <AlertDescription>
                    These settings affect your account security. Changes may require verification.
                  </AlertDescription>
                </Alert>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Two-Factor Authentication</Label>
                      <p className="text-sm text-gray-600">Add an extra layer of security</p>
                    </div>
                    <Switch
                      checked={settings.security.twoFactorAuth}
                      onCheckedChange={(checked) => updateSetting(['security', 'twoFactorAuth'], checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Auto Lock</Label>
                      <p className="text-sm text-gray-600">Lock session when inactive</p>
                    </div>
                    <Switch
                      checked={settings.security.autoLock}
                      onCheckedChange={(checked) => updateSetting(['security', 'autoLock'], checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Device Trust</Label>
                      <p className="text-sm text-gray-600">Remember trusted devices</p>
                    </div>
                    <Switch
                      checked={settings.security.deviceTrust}
                      onCheckedChange={(checked) => updateSetting(['security', 'deviceTrust'], checked)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                    <Input
                      id="sessionTimeout"
                      type="number"
                      value={settings.security.sessionTimeout / 60}
                      onChange={(e) => updateSetting(['security', 'sessionTimeout'], parseInt(e.target.value) * 60)}
                    />
                  </div>

                  {settings.security.autoLock && (
                    <div>
                      <Label htmlFor="lockTimeout">Auto Lock Timeout (minutes)</Label>
                      <Input
                        id="lockTimeout"
                        type="number"
                        value={settings.security.lockTimeout / 60}
                        onChange={(e) => updateSetting(['security', 'lockTimeout'], parseInt(e.target.value) * 60)}
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <Button variant="outline" size="sm">
                    <Key className="h-4 w-4 mr-2" />
                    Change Password
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download Backup Codes
                  </Button>
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View Active Sessions
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Performance & Goals
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium mb-4">Daily Targets</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="dailyCalls">Daily Calls Target</Label>
                      <Input
                        id="dailyCalls"
                        type="number"
                        value={settings.performance.targets.dailyCalls}
                        onChange={(e) => updateSetting(['performance', 'targets', 'dailyCalls'], parseInt(e.target.value))}
                      />
                    </div>

                    <div>
                      <Label htmlFor="dailyChats">Daily Chats Target</Label>
                      <Input
                        id="dailyChats"
                        type="number"
                        value={settings.performance.targets.dailyChats}
                        onChange={(e) => updateSetting(['performance', 'targets', 'dailyChats'], parseInt(e.target.value))}
                      />
                    </div>

                    <div>
                      <Label htmlFor="responseTime">Response Time Target (seconds)</Label>
                      <Input
                        id="responseTime"
                        type="number"
                        value={settings.performance.targets.responseTime}
                        onChange={(e) => updateSetting(['performance', 'targets', 'responseTime'], parseInt(e.target.value))}
                      />
                    </div>

                    <div>
                      <Label htmlFor="satisfactionScore">Satisfaction Score Target</Label>
                      <Input
                        id="satisfactionScore"
                        type="number"
                        step="0.1"
                        min="1"
                        max="5"
                        value={settings.performance.targets.satisfactionScore}
                        onChange={(e) => updateSetting(['performance', 'targets', 'satisfactionScore'], parseFloat(e.target.value))}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="text-sm font-medium mb-4">Working Hours</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="workStart">Start Time</Label>
                      <Input
                        id="workStart"
                        type="time"
                        value={settings.performance.workingHours.start}
                        onChange={(e) => updateSetting(['performance', 'workingHours', 'start'], e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="workEnd">End Time</Label>
                      <Input
                        id="workEnd"
                        type="time"
                        value={settings.performance.workingHours.end}
                        onChange={(e) => updateSetting(['performance', 'workingHours', 'end'], e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="breakDuration">Break Duration (minutes)</Label>
                      <Input
                        id="breakDuration"
                        type="number"
                        value={settings.performance.workingHours.breakDuration}
                        onChange={(e) => updateSetting(['performance', 'workingHours', 'breakDuration'], parseInt(e.target.value))}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="text-sm font-medium mb-4">Availability Status</h4>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="availabilityStatus">Current Status</Label>
                      <Select 
                        value={settings.performance.availability.status} 
                        onValueChange={(value: any) => updateSetting(['performance', 'availability', 'status'], value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="available">Available</SelectItem>
                          <SelectItem value="busy">Busy</SelectItem>
                          <SelectItem value="away">Away</SelectItem>
                          <SelectItem value="offline">Offline</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="customMessage">Custom Status Message</Label>
                      <Input
                        id="customMessage"
                        placeholder="e.g., In training session..."
                        value={settings.performance.availability.customMessage}
                        onChange={(e) => updateSetting(['performance', 'availability', 'customMessage'], e.target.value)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Auto Status Change</Label>
                        <p className="text-sm text-gray-600">Automatically update status based on activity</p>
                      </div>
                      <Switch
                        checked={settings.performance.availability.autoStatusChange}
                        onCheckedChange={(checked) => updateSetting(['performance', 'availability', 'autoStatusChange'], checked)}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}