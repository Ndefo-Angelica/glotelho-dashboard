import { useState } from 'react';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/seperator';
import { Badge } from '../ui/badge';
import { 
  Globe, 
  Bell, 
  Moon, 
  Sun, 
  Volume2, 
  VolumeX,
  Smartphone,
  Mail,
  MessageSquare,
  Shield,
  Palette,
  Save
} from 'lucide-react';

export function LanguagePreferencesTab() {
  const [settings, setSettings] = useState({
    language: 'en',
    timezone: 'UTC',
    theme: 'light',
    notifications: {
      email: true,
      sms: false,
      push: true,
      sound: true
    },
    privacy: {
      dataSharing: false,
      analytics: true,
      marketing: false
    },
    accessibility: {
      highContrast: false,
      largeText: false,
      reducedMotion: false
    },
    communication: {
      preferredChannel: 'chat',
      autoTranslate: true,
      voiceEnabled: true
    }
  });

  const handleSettingChange = (section: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [key]: value
      }
    }));
  };

  const handleDirectChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSavePreferences = () => {
    console.log('All preferences saved:', settings);
    // Show success toast or notification
  };

  const languages = [
    { value: 'en', label: '🇺🇸 English', region: 'United States' },
    { value: 'pt', label: '🇵🇹 Portuguese', region: 'Angola' },
    { value: 'fr', label: '🇫🇷 French', region: 'France' },
    { value: 'es', label: '🇪🇸 Spanish', region: 'Spain' },
    { value: 'de', label: '🇩🇪 German', region: 'Germany' },
    { value: 'it', label: '🇮🇹 Italian', region: 'Italy' }
  ];

  const timezones = [
    { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
    { value: 'GMT+1', label: 'GMT+1 (Central European Time)' },
    { value: 'GMT-5', label: 'GMT-5 (Eastern Standard Time)' },
    { value: 'GMT-8', label: 'GMT-8 (Pacific Standard Time)' },
    { value: 'GMT+8', label: 'GMT+8 (China Standard Time)' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Settings & Preferences</h2>
            <p className="text-gray-600 mt-1">Customize your experience with Glotelho AI Support</p>
          </div>
          <Button onClick={handleSavePreferences} className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90">
            <Save className="h-4 w-4 mr-2" />
            Save All Changes
          </Button>
        </div>

        {/* Language & Region Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-blue-600" />
              Language & Region
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="language">Primary Language</Label>
                <Select value={settings.language} onValueChange={(value) => handleDirectChange('language', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang.value} value={lang.value}>
                        <div className="flex items-center gap-2">
                          <span>{lang.label}</span>
                          <Badge variant="outline" className="text-xs">{lang.region}</Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="timezone">Timezone</Label>
                <Select value={settings.timezone} onValueChange={(value) => handleDirectChange('timezone', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {timezones.map((tz) => (
                      <SelectItem key={tz.value} value={tz.value}>
                        {tz.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Auto-Translate Messages</Label>
                <p className="text-sm text-gray-600">Automatically translate messages to your preferred language</p>
              </div>
              <Switch 
                checked={settings.communication.autoTranslate}
                onCheckedChange={(checked) => handleSettingChange('communication', 'autoTranslate', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Appearance Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-purple-600" />
              Appearance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Theme Preference</Label>
                <p className="text-sm text-gray-600">Choose your preferred color theme</p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={settings.theme === 'light' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleDirectChange('theme', 'light')}
                >
                  <Sun className="h-4 w-4 mr-1" />
                  Light
                </Button>
                <Button
                  variant={settings.theme === 'dark' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleDirectChange('theme', 'dark')}
                >
                  <Moon className="h-4 w-4 mr-1" />
                  Dark
                </Button>
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h4 className="font-medium">Accessibility Options</h4>
              
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>High Contrast Mode</Label>
                  <p className="text-sm text-gray-600">Increase contrast for better visibility</p>
                </div>
                <Switch 
                  checked={settings.accessibility.highContrast}
                  onCheckedChange={(checked) => handleSettingChange('accessibility', 'highContrast', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Large Text</Label>
                  <p className="text-sm text-gray-600">Increase text size for better readability</p>
                </div>
                <Switch 
                  checked={settings.accessibility.largeText}
                  onCheckedChange={(checked) => handleSettingChange('accessibility', 'largeText', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Reduced Motion</Label>
                  <p className="text-sm text-gray-600">Minimize animations and transitions</p>
                </div>
                <Switch 
                  checked={settings.accessibility.reducedMotion}
                  onCheckedChange={(checked) => handleSettingChange('accessibility', 'reducedMotion', checked)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-orange-600" />
              Notification Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-600" />
                <div className="space-y-1">
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-gray-600">Receive updates via email</p>
                </div>
              </div>
              <Switch 
                checked={settings.notifications.email}
                onCheckedChange={(checked) => handleSettingChange('notifications', 'email', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-green-600" />
                <div className="space-y-1">
                  <Label>SMS Notifications</Label>
                  <p className="text-sm text-gray-600">Receive text message alerts</p>
                </div>
              </div>
              <Switch 
                checked={settings.notifications.sms}
                onCheckedChange={(checked) => handleSettingChange('notifications', 'sms', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-purple-600" />
                <div className="space-y-1">
                  <Label>Push Notifications</Label>
                  <p className="text-sm text-gray-600">Browser and app notifications</p>
                </div>
              </div>
              <Switch 
                checked={settings.notifications.push}
                onCheckedChange={(checked) => handleSettingChange('notifications', 'push', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {settings.notifications.sound ? (
                  <Volume2 className="h-4 w-4 text-yellow-600" />
                ) : (
                  <VolumeX className="h-4 w-4 text-gray-400" />
                )}
                <div className="space-y-1">
                  <Label>Sound Notifications</Label>
                  <p className="text-sm text-gray-600">Play sounds for new messages</p>
                </div>
              </div>
              <Switch 
                checked={settings.notifications.sound}
                onCheckedChange={(checked) => handleSettingChange('notifications', 'sound', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Communication Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-green-600" />
              Communication Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Preferred Communication Channel</Label>
              <Select 
                value={settings.communication.preferredChannel} 
                onValueChange={(value) => handleSettingChange('communication', 'preferredChannel', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="chat">💬 Live Chat</SelectItem>
                  <SelectItem value="email">📧 Email</SelectItem>
                  <SelectItem value="phone">📞 Phone Call</SelectItem>
                  <SelectItem value="video">📹 Video Call</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Voice Interaction</Label>
                <p className="text-sm text-gray-600">Enable voice commands and responses</p>
              </div>
              <Switch 
                checked={settings.communication.voiceEnabled}
                onCheckedChange={(checked) => handleSettingChange('communication', 'voiceEnabled', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Privacy Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-red-600" />
              Privacy & Data
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Data Sharing</Label>
                <p className="text-sm text-gray-600">Share data with third-party services</p>
              </div>
              <Switch 
                checked={settings.privacy.dataSharing}
                onCheckedChange={(checked) => handleSettingChange('privacy', 'dataSharing', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Analytics & Insights</Label>
                <p className="text-sm text-gray-600">Help improve our service with usage data</p>
              </div>
              <Switch 
                checked={settings.privacy.analytics}
                onCheckedChange={(checked) => handleSettingChange('privacy', 'analytics', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Marketing Communications</Label>
                <p className="text-sm text-gray-600">Receive promotional offers and updates</p>
              </div>
              <Switch 
                checked={settings.privacy.marketing}
                onCheckedChange={(checked) => handleSettingChange('privacy', 'marketing', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button 
            onClick={handleSavePreferences}
            size="lg"
            className="bg-[#C89F3C] text-black hover:bg-[#C89F3C]/90 px-8"
          >
            <Save className="h-5 w-5 mr-2" />
            Save All Preferences
          </Button>
        </div>
      </div>
    </div>
  );
}