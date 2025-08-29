import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { Separator } from '../ui/seperator';
import {
  Settings,
  Save,
  RefreshCw,
  Bell,
  Shield,
  Globe,
  Mail,
  Phone,
  Clock,
  Zap,
  Eye,
  EyeOff,
  Server,
  Monitor,
  Wallet
} from 'lucide-react';

interface SystemSettings {
  general: {
    companyName: string;
    supportEmail: string;
    supportPhone: string;
    timezone: string;
    language: string;
    currency: string;
    businessHours: {
      start: string;
      end: string;
      timezone: string;
    };
  };
  ai: {
    enabled: boolean;
    model: string;
    responseTime: number;
    confidenceThreshold: number;
    fallbackToAgent: boolean;
    learningMode: boolean;
    customPrompts: boolean;
    maxTokens: number;
  };
  notifications: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    pushNotifications: boolean;
    agentAlerts: boolean;
    systemAlerts: boolean;
    customerUpdates: boolean;
    maintenanceMode: boolean;
  };
  security: {
    twoFactorAuth: boolean;
    sessionTimeout: number;
    passwordPolicy: {
      minLength: number;
      requireUppercase: boolean;
      requireNumbers: boolean;
      requireSymbols: boolean;
    };
    ipWhitelist: string[];
    auditLogging: boolean;
    dataEncryption: boolean;
  };
  integration: {
    glotelhoPay: {
      enabled: boolean;
      apiKey: string;
      webhookUrl: string;
      testMode: boolean;
    };
    mobileMoney: {
      enabled: boolean;
      providers: string[];
    };
    emailService: {
      provider: string;
      apiKey: string;
      fromAddress: string;
    };
    analytics: {
      enabled: boolean;
      trackingId: string;
      anonymization: boolean;
    };
  };
  performance: {
    cachingEnabled: boolean;
    cdnEnabled: boolean;
    compressionEnabled: boolean;
    maxConcurrentUsers: number;
    responseTimeout: number;
    autoScaling: boolean;
    monitoringEnabled: boolean;
  };
}

export function SettingsTab() {
  const [settings, setSettings] = useState<SystemSettings>({
    general: {
      companyName: 'Glotelho',
      supportEmail: 'support@glotelho.com',
      supportPhone: '+237 6 22 33 44 55',
      timezone: 'Africa/Douala',
      language: 'en',
      currency: 'XAF',
      businessHours: {
        start: '08:00',
        end: '18:00',
        timezone: 'Africa/Douala'
      }
    },
    ai: {
      enabled: true,
      model: 'gpt-4',
      responseTime: 2000,
      confidenceThreshold: 0.8,
      fallbackToAgent: true,
      learningMode: true,
      customPrompts: true,
      maxTokens: 1000
    },
    notifications: {
      emailNotifications: true,
      smsNotifications: true,
      pushNotifications: true,
      agentAlerts: true,
      systemAlerts: true,
      customerUpdates: true,
      maintenanceMode: false
    },
    security: {
      twoFactorAuth: true,
      sessionTimeout: 3600,
      passwordPolicy: {
        minLength: 8,
        requireUppercase: true,
        requireNumbers: true,
        requireSymbols: true
      },
      ipWhitelist: ['192.168.1.0/24'],
      auditLogging: true,
      dataEncryption: true
    },
    integration: {
      glotelhoPay: {
        enabled: true,
        apiKey: 'glp_live_********************************',
        webhookUrl: 'https://api.glotelho.com/webhooks/payments',
        testMode: false
      },
      mobileMoney: {
        enabled: true,
        providers: ['orange-money', 'mtn-momo']
      },
      emailService: {
        provider: 'sendgrid',
        apiKey: 'SG.*****************************',
        fromAddress: 'noreply@glotelho.com'
      },
      analytics: {
        enabled: true,
        trackingId: 'GA-XXXXXX-X',
        anonymization: true
      }
    },
    performance: {
      cachingEnabled: true,
      cdnEnabled: true,
      compressionEnabled: true,
      maxConcurrentUsers: 1000,
      responseTimeout: 30000,
      autoScaling: true,
      monitoringEnabled: true
    }
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showApiKeys, setShowApiKeys] = useState(false);
  const [unsavedChanges, setUnsavedChanges] = useState(false);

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
      let current: Record<string, any> = newSettings;

      for (let i = 0; i < path.length - 1; i++) {
        current = current[path[i]] as Record<string, any>;
      }

      current[path[path.length - 1]] = value;
      return newSettings;
    });

  };

  return (
    <div className="p-6 space-y-6 custom-scrollbar">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">System Settings</h2>
          <p className="text-gray-600 mt-1">Configure system-wide settings and preferences</p>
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

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="general" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            General
          </TabsTrigger>
          <TabsTrigger value="ai" className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            AI & Bot
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Security
          </TabsTrigger>
          <TabsTrigger value="integration" className="flex items-center gap-2">
            <Globe className="h-4 w-4" />
            Integrations
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center gap-2">
            <Server className="h-4 w-4" />
            Performance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                General Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input
                    id="companyName"
                    value={settings.general.companyName}
                    onChange={(e) => updateSetting(['general', 'companyName'], e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="currency">Currency</Label>
                  <Select
                    value={settings.general.currency}
                    onValueChange={(value) => updateSetting(['general', 'currency'], value)}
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
                  <Label htmlFor="supportEmail">Support Email</Label>
                  <Input
                    id="supportEmail"
                    type="email"
                    value={settings.general.supportEmail}
                    onChange={(e) => updateSetting(['general', 'supportEmail'], e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="supportPhone">Support Phone</Label>
                  <Input
                    id="supportPhone"
                    value={settings.general.supportPhone}
                    onChange={(e) => updateSetting(['general', 'supportPhone'], e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select
                    value={settings.general.timezone}
                    onValueChange={(value) => updateSetting(['general', 'timezone'], value)}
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
                  <Label htmlFor="language">Default Language</Label>
                  <Select
                    value={settings.general.language}
                    onValueChange={(value) => updateSetting(['general', 'language'], value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="text-sm font-medium mb-3">Business Hours</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="startTime">Start Time</Label>
                    <Input
                      id="startTime"
                      type="time"
                      value={settings.general.businessHours.start}
                      onChange={(e) => updateSetting(['general', 'businessHours', 'start'], e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="endTime">End Time</Label>
                    <Input
                      id="endTime"
                      type="time"
                      value={settings.general.businessHours.end}
                      onChange={(e) => updateSetting(['general', 'businessHours', 'end'], e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="businessTimezone">Timezone</Label>
                    <Select
                      value={settings.general.businessHours.timezone}
                      onValueChange={(value) => updateSetting(['general', 'businessHours', 'timezone'], value)}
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
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                AI Assistant Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="aiEnabled">Enable AI Assistant</Label>
                  <p className="text-sm text-gray-600">Allow AI to handle customer inquiries</p>
                </div>
                <Switch
                  id="aiEnabled"
                  checked={settings.ai.enabled}
                  onCheckedChange={(checked) => updateSetting(['ai', 'enabled'], checked)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="aiModel">AI Model</Label>
                  <Select
                    value={settings.ai.model}
                    onValueChange={(value) => updateSetting(['ai', 'model'], value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gpt-4">GPT-4 (Recommended)</SelectItem>
                      <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                      <SelectItem value="claude-3">Claude 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="maxTokens">Max Tokens per Response</Label>
                  <Input
                    id="maxTokens"
                    type="number"
                    value={settings.ai.maxTokens}
                    onChange={(e) => updateSetting(['ai', 'maxTokens'], parseInt(e.target.value))}
                  />
                </div>

                <div>
                  <Label htmlFor="responseTime">Max Response Time (ms)</Label>
                  <Input
                    id="responseTime"
                    type="number"
                    value={settings.ai.responseTime}
                    onChange={(e) => updateSetting(['ai', 'responseTime'], parseInt(e.target.value))}
                  />
                </div>

                <div>
                  <Label htmlFor="confidenceThreshold">Confidence Threshold</Label>
                  <Input
                    id="confidenceThreshold"
                    type="number"
                    step="0.1"
                    min="0"
                    max="1"
                    value={settings.ai.confidenceThreshold}
                    onChange={(e) => updateSetting(['ai', 'confidenceThreshold'], parseFloat(e.target.value))}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Fallback to Agent</Label>
                    <p className="text-sm text-gray-600">Transfer to human agent when AI confidence is low</p>
                  </div>
                  <Switch
                    checked={settings.ai.fallbackToAgent}
                    onCheckedChange={(checked) => updateSetting(['ai', 'fallbackToAgent'], checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Learning Mode</Label>
                    <p className="text-sm text-gray-600">Allow AI to learn from interactions</p>
                  </div>
                  <Switch
                    checked={settings.ai.learningMode}
                    onCheckedChange={(checked) => updateSetting(['ai', 'learningMode'], checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Custom Prompts</Label>
                    <p className="text-sm text-gray-600">Enable custom prompt engineering</p>
                  </div>
                  <Switch
                    checked={settings.ai.customPrompts}
                    onCheckedChange={(checked) => updateSetting(['ai', 'customPrompts'], checked)}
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
                    <p className="text-sm text-gray-600">Send notifications via email</p>
                  </div>
                  <Switch
                    checked={settings.notifications.emailNotifications}
                    onCheckedChange={(checked) => updateSetting(['notifications', 'emailNotifications'], checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>SMS Notifications</Label>
                    <p className="text-sm text-gray-600">Send notifications via SMS</p>
                  </div>
                  <Switch
                    checked={settings.notifications.smsNotifications}
                    onCheckedChange={(checked) => updateSetting(['notifications', 'smsNotifications'], checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Push Notifications</Label>
                    <p className="text-sm text-gray-600">Send browser push notifications</p>
                  </div>
                  <Switch
                    checked={settings.notifications.pushNotifications}
                    onCheckedChange={(checked) => updateSetting(['notifications', 'pushNotifications'], checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Agent Alerts</Label>
                    <p className="text-sm text-gray-600">Notify agents of new conversations</p>
                  </div>
                  <Switch
                    checked={settings.notifications.agentAlerts}
                    onCheckedChange={(checked) => updateSetting(['notifications', 'agentAlerts'], checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>System Alerts</Label>
                    <p className="text-sm text-gray-600">Notify admins of system issues</p>
                  </div>
                  <Switch
                    checked={settings.notifications.systemAlerts}
                    onCheckedChange={(checked) => updateSetting(['notifications', 'systemAlerts'], checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Customer Updates</Label>
                    <p className="text-sm text-gray-600">Send updates to customers</p>
                  </div>
                  <Switch
                    checked={settings.notifications.customerUpdates}
                    onCheckedChange={(checked) => updateSetting(['notifications', 'customerUpdates'], checked)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Maintenance Mode</Label>
                    <p className="text-sm text-gray-600">Enable maintenance mode notifications</p>
                  </div>
                  <Switch
                    checked={settings.notifications.maintenanceMode}
                    onCheckedChange={(checked) => updateSetting(['notifications', 'maintenanceMode'], checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <Alert>
                <Shield className="h-4 w-4" />
                <AlertDescription>
                  Security settings affect all users. Please review changes carefully before saving.
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Two-Factor Authentication</Label>
                    <p className="text-sm text-gray-600">Require 2FA for all admin accounts</p>
                  </div>
                  <Switch
                    checked={settings.security.twoFactorAuth}
                    onCheckedChange={(checked) => updateSetting(['security', 'twoFactorAuth'], checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Audit Logging</Label>
                    <p className="text-sm text-gray-600">Log all administrative actions</p>
                  </div>
                  <Switch
                    checked={settings.security.auditLogging}
                    onCheckedChange={(checked) => updateSetting(['security', 'auditLogging'], checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Data Encryption</Label>
                    <p className="text-sm text-gray-600">Encrypt sensitive data at rest</p>
                  </div>
                  <Switch
                    checked={settings.security.dataEncryption}
                    onCheckedChange={(checked) => updateSetting(['security', 'dataEncryption'], checked)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="sessionTimeout">Session Timeout (seconds)</Label>
                <Input
                  id="sessionTimeout"
                  type="number"
                  value={settings.security.sessionTimeout}
                  onChange={(e) => updateSetting(['security', 'sessionTimeout'], parseInt(e.target.value))}
                />
              </div>

              <div>
                <h4 className="text-sm font-medium mb-3">Password Policy</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="minLength">Minimum Length</Label>
                    <Input
                      id="minLength"
                      type="number"
                      min="6"
                      max="32"
                      value={settings.security.passwordPolicy.minLength}
                      onChange={(e) => updateSetting(['security', 'passwordPolicy', 'minLength'], parseInt(e.target.value))}
                    />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label>Require Uppercase</Label>
                      <Switch
                        checked={settings.security.passwordPolicy.requireUppercase}
                        onCheckedChange={(checked) => updateSetting(['security', 'passwordPolicy', 'requireUppercase'], checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Require Numbers</Label>
                      <Switch
                        checked={settings.security.passwordPolicy.requireNumbers}
                        onCheckedChange={(checked) => updateSetting(['security', 'passwordPolicy', 'requireNumbers'], checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Require Symbols</Label>
                      <Switch
                        checked={settings.security.passwordPolicy.requireSymbols}
                        onCheckedChange={(checked) => updateSetting(['security', 'passwordPolicy', 'requireSymbols'], checked)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integration" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                External Integrations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                  <Wallet className="h-4 w-4" />
                  Glotelho Pay
                </h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Enable Glotelho Pay</Label>
                      <p className="text-sm text-gray-600">Accept payments through Glotelho Pay</p>
                    </div>
                    <Switch
                      checked={settings.integration.glotelhoPay.enabled}
                      onCheckedChange={(checked) => updateSetting(['integration', 'glotelhoPay', 'enabled'], checked)}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="gloteloApiKey">API Key</Label>
                      <div className="relative">
                        <Input
                          id="gloteloApiKey"
                          type={showApiKeys ? 'text' : 'password'}
                          value={settings.integration.glotelhoPay.apiKey}
                          onChange={(e) => updateSetting(['integration', 'glotelhoPay', 'apiKey'], e.target.value)}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                          onClick={() => setShowApiKeys(!showApiKeys)}
                        >
                          {showApiKeys ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="webhookUrl">Webhook URL</Label>
                      <Input
                        id="webhookUrl"
                        value={settings.integration.glotelhoPay.webhookUrl}
                        onChange={(e) => updateSetting(['integration', 'glotelhoPay', 'webhookUrl'], e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Test Mode</Label>
                      <p className="text-sm text-gray-600">Use sandbox environment for testing</p>
                    </div>
                    <Switch
                      checked={settings.integration.glotelhoPay.testMode}
                      onCheckedChange={(checked) => updateSetting(['integration', 'glotelhoPay', 'testMode'], checked)}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Mobile Money
                </h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Enable Mobile Money</Label>
                      <p className="text-sm text-gray-600">Accept Mobile Money payments</p>
                    </div>
                    <Switch
                      checked={settings.integration.mobileMoney.enabled}
                      onCheckedChange={(checked) => updateSetting(['integration', 'mobileMoney', 'enabled'], checked)}
                    />
                  </div>

                  <div>
                    <Label>Supported Providers</Label>
                    <div className="flex gap-2 mt-2">
                      {['orange-money', 'mtn-momo'].map((provider) => (
                        <Badge key={provider} variant="outline" className="capitalize">
                          {provider.replace('-', ' ')}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email Service
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="emailProvider">Provider</Label>
                    <Select
                      value={settings.integration.emailService.provider}
                      onValueChange={(value) => updateSetting(['integration', 'emailService', 'provider'], value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sendgrid">SendGrid</SelectItem>
                        <SelectItem value="mailgun">Mailgun</SelectItem>
                        <SelectItem value="ses">Amazon SES</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="fromAddress">From Address</Label>
                    <Input
                      id="fromAddress"
                      type="email"
                      value={settings.integration.emailService.fromAddress}
                      onChange={(e) => updateSetting(['integration', 'emailService', 'fromAddress'], e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="h-5 w-5" />
                Performance Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Caching</Label>
                    <p className="text-sm text-gray-600">Enable response caching for better performance</p>
                  </div>
                  <Switch
                    checked={settings.performance.cachingEnabled}
                    onCheckedChange={(checked) => updateSetting(['performance', 'cachingEnabled'], checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>CDN</Label>
                    <p className="text-sm text-gray-600">Use Content Delivery Network for static assets</p>
                  </div>
                  <Switch
                    checked={settings.performance.cdnEnabled}
                    onCheckedChange={(checked) => updateSetting(['performance', 'cdnEnabled'], checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Compression</Label>
                    <p className="text-sm text-gray-600">Enable gzip compression for responses</p>
                  </div>
                  <Switch
                    checked={settings.performance.compressionEnabled}
                    onCheckedChange={(checked) => updateSetting(['performance', 'compressionEnabled'], checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto Scaling</Label>
                    <p className="text-sm text-gray-600">Automatically scale based on demand</p>
                  </div>
                  <Switch
                    checked={settings.performance.autoScaling}
                    onCheckedChange={(checked) => updateSetting(['performance', 'autoScaling'], checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Performance Monitoring</Label>
                    <p className="text-sm text-gray-600">Monitor system performance metrics</p>
                  </div>
                  <Switch
                    checked={settings.performance.monitoringEnabled}
                    onCheckedChange={(checked) => updateSetting(['performance', 'monitoringEnabled'], checked)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="maxUsers">Max Concurrent Users</Label>
                  <Input
                    id="maxUsers"
                    type="number"
                    value={settings.performance.maxConcurrentUsers}
                    onChange={(e) => updateSetting(['performance', 'maxConcurrentUsers'], parseInt(e.target.value))}
                  />
                </div>

                <div>
                  <Label htmlFor="responseTimeout">Response Timeout (ms)</Label>
                  <Input
                    id="responseTimeout"
                    type="number"
                    value={settings.performance.responseTimeout}
                    onChange={(e) => updateSetting(['performance', 'responseTimeout'], parseInt(e.target.value))}
                  />
                </div>
              </div>

              <Alert>
                <Monitor className="h-4 w-4" />
                <AlertDescription>
                  Performance changes may require a system restart to take effect.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}