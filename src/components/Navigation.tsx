import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Home, 
  Users, 
  Heart, 
  DollarSign, 
  FileText, 
  Bell, 
  LogOut,
  Shield,
  HeartHandshake
} from 'lucide-react';
import type { User } from '../App';

interface NavigationProps {
  user: User;
  currentView: string;
  onNavigate: (view: 'dashboard' | 'child-profile' | 'donations' | 'reports') => void;
  onLogout: () => void;
}

export function Navigation({ user, currentView, onNavigate, onLogout }: NavigationProps) {
  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return Shield;
      case 'staff': return Users;
      case 'house_parent': return Heart;
      case 'social_worker': return HeartHandshake;
      default: return Users;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-50 text-red-700 border-red-200';
      case 'staff': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'house_parent': return 'bg-green-50 text-green-700 border-green-200';
      case 'social_worker': return 'bg-purple-50 text-purple-700 border-purple-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, allowed: ['admin', 'staff', 'house_parent', 'social_worker'] },
    { id: 'donations', label: 'Donations', icon: DollarSign, allowed: ['admin', 'staff'] },
    { id: 'reports', label: 'Reports', icon: FileText, allowed: ['admin', 'staff', 'social_worker'] }
  ];

  const allowedItems = navItems.filter(item => item.allowed.includes(user.role));
  const RoleIcon = getRoleIcon(user.role);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-indigo-600" />
              <span className="text-xl text-indigo-900 hidden sm:block">Village of Hope</span>
            </div>
          </div>

          {/* Navigation Items */}
          <div className="flex items-center space-x-1">
            {allowedItems.map(({ id, label, icon: Icon }) => (
              <Button
                key={id}
                variant={currentView === id ? "secondary" : "ghost"}
                size="sm"
                onClick={() => onNavigate(id as any)}
                className="flex items-center space-x-2"
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{label}</span>
              </Button>
            ))}
          </div>

          {/* User Info and Logout */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className={`p-1.5 rounded-lg ${getRoleColor(user.role)}`}>
                <RoleIcon className="h-4 w-4" />
              </div>
              <div className="hidden sm:block">
                <div className="text-sm">{user.name}</div>
                <div className="text-xs text-gray-500 capitalize">{user.role.replace('_', ' ')}</div>
              </div>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={onLogout}
              className="flex items-center space-x-1"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}