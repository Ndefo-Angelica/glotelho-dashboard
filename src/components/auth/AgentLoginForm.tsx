import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Alert, AlertDescription } from '../ui/alert';
import { Eye, EyeOff, UserCog, ArrowLeft, Lock, Mail, Globe, User } from 'lucide-react';

interface AgentLoginFormProps {
  onLogin: (userData: any) => void;
  onBack: () => void;
}

export function AgentLoginForm({ onLogin, onBack }: AgentLoginFormProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (formData.email && formData.password) {
        if (!isLogin && formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          setIsLoading(false);
          return;
        }

        const endpoint = isLogin ? '/auth/agent/login' : '/auth/agent/register';
        const payload = isLogin
          ? { email: formData.email, password: formData.password, role: 'agent' }
          : {
              email: formData.email,
              password: formData.password,
              name: formData.name,
              role: 'agent'
            };

        const response = await fetch(`${import.meta.env.VITE_API_URL}${endpoint}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to authenticate');
        }

        const { sessionId, user } = await response.json();
        localStorage.setItem('sessionId', sessionId);
        onLogin({ ...user, isAuthenticated: true });
      } else {
        setError('Please fill in all required fields');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <img
              src="/glotelho-logo.png"
              alt="Glotelho Logo"
              className="h-16 w-16 object-contain"
            />
          </div>
          <h1 className="text-2xl font-semibold text-black mb-2">Welcome to Glotelho Agent</h1>
          <p className="text-[#C89F3C]">AI-Powered Customer Support System</p>
        </div>

        <Card className="border-0 shadow-2xl ring-1 ring-gray-200/50">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-xl text-black">{isLogin ? 'Agent Sign In' : 'Agent Sign Up'}</CardTitle>
            <CardDescription>Support agent access to the system</CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            {error && (
              <Alert className="mb-6 border-red-200 bg-red-50">
                <Lock className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-700">{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-6">
              <div className="rounded-lg bg-[#C89F3C]/10 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <UserCog className="w-4 h-4 text-[#C89F3C]" />
                  <span className="text-sm font-medium text-[#C89F3C]">Support Agent Access</span>
                </div>
                <p className="text-xs text-gray-600">Customer support and conversation management</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium text-black">
                      Full Name
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="Support Agent"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="pl-10 h-12 border-gray-300 focus:border-[#C89F3C] focus:ring-[#C89F3C]"
                        required={!isLogin}
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="agent-email" className="text-sm font-medium text-black">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="agent-email"
                      type="email"
                      placeholder="agent@glotelho.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="pl-10 h-12 border-gray-300 focus:border-[#C89F3C] focus:ring-[#C89F3C]"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="agent-password" className="text-sm font-medium text-black">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="agent-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className="px-10 h-12 border-gray-300 focus:border-[#C89F3C] focus:ring-[#C89F3C]"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-sm font-medium text-black">
                      Confirm Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="confirmPassword"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        className="pl-10 h-12 border-gray-300 focus:border-[#C89F3C] focus:ring-[#C89F3C]"
                        required={!isLogin}
                      />
                    </div>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full h-12 bg-[#C89F3C] text-base font-medium text-black hover:bg-[#C89F3C]/90"
                  disabled={isLoading}
                >
                  {isLoading ? 'Processing...' : (isLogin ? 'Sign in as Agent' : 'Sign up as Agent')}
                </Button>
              </form>
            </div>

            <div className="mt-4 text-center">
              <Button
                variant="ghost"
                onClick={() => setIsLogin(!isLogin)}
                className="text-[#C89F3C] hover:text-[#C89F3C]/80"
              >
                {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
              </Button>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <Button
                variant="outline"
                onClick={onBack}
                className="w-full h-12 border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Customer Portal
              </Button>
            </div>

            <div className="mt-6 text-center">
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <Globe className="w-3 h-3" />
                <span>Supported in English, Portuguese, French & Spanish</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}