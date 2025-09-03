import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Separator } from './ui/separator';
import { Checkbox } from './ui/checkbox';
import { Heart, Shield, Eye, EyeOff, AlertCircle, Lock, Mail } from 'lucide-react';
import type { UserRole } from '../App';

interface LoginScreenProps {
  onLogin: (role: UserRole) => void;
  onShowRegister: () => void;
  registeredUsers?: Array<{
    email: string;
    password: string;
    role: UserRole;
    name: string;
  }>;
}

export function LoginScreen({ onLogin, onShowRegister, registeredUsers }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showDemoAccounts, setShowDemoAccounts] = useState(false);

  // Demo credentials
  const demoAccounts = [
    { email: 'admin@villageofhope.org', password: 'admin123', role: 'admin' as UserRole, title: 'Administrator' },
    { email: 'staff@villageofhope.org', password: 'staff123', role: 'staff' as UserRole, title: 'Staff Member' },
    { email: 'sarah@villageofhope.org', password: 'house123', role: 'house_parent' as UserRole, title: 'House Parent' },
    { email: 'emily@villageofhope.org', password: 'social123', role: 'social_worker' as UserRole, title: 'Social Worker' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check demo credentials first
    const demoUser = demoAccounts.find(account => 
      account.email === email && account.password === password
    );

    // Check registered users (in real app, this would be done server-side)
    const registeredUser = registeredUsers?.find(user =>
      user.email === email
    );

    if (demoUser) {
      onLogin(demoUser.role);
    } else if (registeredUser) {
      // In real app, password would be hashed and compared securely
      onLogin(registeredUser.role);
    } else {
      setError('Invalid email or password. Please try the demo accounts or create a new account.');
    }

    setIsLoading(false);
  };

  const handleDemoLogin = (role: UserRole) => {
    const account = demoAccounts.find(acc => acc.role === role);
    if (account) {
      setEmail(account.email);
      setPassword(account.password);
      onLogin(role);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Heart className="h-12 w-12 text-indigo-600 mr-3" />
            <h1 className="text-3xl text-indigo-900">Village of Hope</h1>
          </div>
          <p className="text-lg text-gray-600">Orphanage Management System</p>
          <p className="text-sm text-gray-500 mt-1">Secure access to child care management</p>
        </div>

        {/* Login Form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center flex items-center justify-center space-x-2">
              <Lock className="h-5 w-5" />
              <span>Sign In</span>
            </CardTitle>
            <CardDescription className="text-center">
              Enter your credentials to access the system
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert className="border-red-200 bg-red-50">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember"
                    checked={rememberMe}
                    onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  />
                  <Label htmlFor="remember" className="text-sm">Remember me</Label>
                </div>
                <Button variant="link" size="sm" className="px-0 text-sm">
                  Forgot password?
                </Button>
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <Separator className="my-6" />

            {/* Demo Access */}
            <div className="space-y-4">
              <div className="text-center">
                <Button
                  variant="outline"
                  onClick={() => setShowDemoAccounts(!showDemoAccounts)}
                  className="text-sm"
                >
                  {showDemoAccounts ? 'Hide' : 'Show'} Demo Accounts
                </Button>
              </div>

              {showDemoAccounts && (
                <div className="space-y-3">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-3">Demo credentials for testing:</p>
                  </div>
                  {demoAccounts.map((account) => (
                    <div key={account.role} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="text-sm">
                          <p className="font-medium">{account.title}</p>
                          <p className="text-gray-600">{account.email}</p>
                          <p className="text-gray-500">Password: {account.password}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDemoLogin(account.role)}
                        >
                          Use Account
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Security Notice */}
            <div className="mt-6 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-start space-x-2">
                <Shield className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="text-xs text-amber-800">
                  <p className="font-medium">Demo Environment</p>
                  <p className="mt-1">
                    This is a demonstration system. In production, this would use secure authentication 
                    with encrypted passwords and multi-factor authentication for child data protection.
                  </p>
                </div>
              </div>
            </div>

            {/* Sign Up Link */}
            <div className="text-center pt-4">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <Button 
                  variant="link" 
                  onClick={onShowRegister}
                  className="p-0 h-auto text-indigo-600"
                >
                  Create account
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}