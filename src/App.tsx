import React, { useState, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { RegistrationForm } from './components/RegistrationForm';
import { Dashboard } from './components/Dashboard';
import { ChildProfile } from './components/ChildProfile';
import { DonationPortal } from './components/DonationPortal';
import { Reports } from './components/Reports';
import { Navigation } from './components/Navigation';
import { AlertSystem } from './components/AlertSystem';

export type UserRole = 'admin' | 'staff' | 'house_parent' | 'social_worker';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
}

export interface Child {
  id: string;
  name: string;
  age: number;
  dateOfBirth: string;
  dateOfAdmission: string;
  currentHouse: string;
  houseParent: string;
  socialWorker: string;
  healthStatus: string;
  educationLevel: string;
  profileImage?: string;
  medicalHistory: MedicalRecord[];
  educationHistory: EducationRecord[];
  developmentMilestones: Milestone[];
  documents: Document[];
  status: 'active' | 'transferred' | 'reintegrated';
}

export interface MedicalRecord {
  id: string;
  date: string;
  type: string;
  description: string;
  provider: string;
  nextCheckup?: string;
}

export interface EducationRecord {
  id: string;
  year: string;
  grade: string;
  school: string;
  performance: string;
  achievements?: string;
}

export interface Milestone {
  id: string;
  category: 'physical' | 'emotional' | 'social' | 'educational';
  title: string;
  description: string;
  dateAchieved: string;
  assessedBy: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  size: string;
}

export interface Alert {
  id: string;
  childId: string;
  childName: string;
  type: 'medical' | 'education' | 'transfer' | 'followup';
  title: string;
  description: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  assignedTo: string;
  status: 'pending' | 'completed';
}

export interface Donation {
  id: string;
  donorName: string;
  donorEmail: string;
  amount: number;
  currency: string;
  type: 'one-time' | 'monthly';
  purpose: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

// Mock data
const mockChildren: Child[] = [
  {
    id: '1',
    name: 'Maria Santos',
    age: 8,
    dateOfBirth: '2016-03-15',
    dateOfAdmission: '2020-01-10',
    currentHouse: 'Sunrise House',
    houseParent: 'Sarah Johnson',
    socialWorker: 'Dr. Emily Rodriguez',
    healthStatus: 'Good',
    educationLevel: 'Grade 3',
    status: 'active',
    medicalHistory: [
      {
        id: '1',
        date: '2024-08-15',
        type: 'Annual Checkup',
        description: 'Routine physical examination. All vital signs normal.',
        provider: 'Dr. James Wilson',
        nextCheckup: '2025-08-15'
      }
    ],
    educationHistory: [
      {
        id: '1',
        year: '2024',
        grade: 'Grade 3',
        school: 'Hope Elementary School',
        performance: 'Excellent',
        achievements: 'Math competition winner'
      }
    ],
    developmentMilestones: [
      {
        id: '1',
        category: 'educational',
        title: 'Reading Proficiency',
        description: 'Achieved grade-level reading skills',
        dateAchieved: '2024-06-10',
        assessedBy: 'Ms. Thompson'
      }
    ],
    documents: [
      {
        id: '1',
        name: 'Birth Certificate',
        type: 'PDF',
        uploadDate: '2020-01-10',
        size: '1.2 MB'
      }
    ]
  },
  {
    id: '2',
    name: 'James Ochieng',
    age: 12,
    dateOfBirth: '2012-07-22',
    dateOfAdmission: '2018-05-15',
    currentHouse: 'Rainbow House',
    houseParent: 'Michael Brown',
    socialWorker: 'Dr. Emily Rodriguez',
    healthStatus: 'Good',
    educationLevel: 'Grade 7',
    status: 'active',
    medicalHistory: [],
    educationHistory: [],
    developmentMilestones: [],
    documents: []
  }
];

const mockAlerts: Alert[] = [
  {
    id: '1',
    childId: '1',
    childName: 'Maria Santos',
    type: 'medical',
    title: 'Vaccination Due',
    description: 'Annual vaccination required',
    dueDate: '2024-09-15',
    priority: 'high',
    assignedTo: 'Dr. Emily Rodriguez',
    status: 'pending'
  },
  {
    id: '2',
    childId: '2',
    childName: 'James Ochieng',
    type: 'education',
    title: 'School Enrollment',
    description: 'Enroll in new grade level',
    dueDate: '2024-09-01',
    priority: 'medium',
    assignedTo: 'Sarah Johnson',
    status: 'pending'
  }
];

const mockUsers: User[] = [
  { id: '1', name: 'Admin User', role: 'admin', email: 'admin@villageofhope.org' },
  { id: '2', name: 'Sarah Johnson', role: 'house_parent', email: 'sarah@villageofhope.org' },
  { id: '3', name: 'Dr. Emily Rodriguez', role: 'social_worker', email: 'emily@villageofhope.org' },
  { id: '4', name: 'Staff Member', role: 'staff', email: 'staff@villageofhope.org' }
];

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [currentView, setCurrentView] = useState<'dashboard' | 'child-profile' | 'donations' | 'reports'>('dashboard');
  const [selectedChild, setSelectedChild] = useState<Child | null>(null);
  const [children] = useState<Child[]>(mockChildren);
  const [alerts] = useState<Alert[]>(mockAlerts);
  const [registeredUsers, setRegisteredUsers] = useState<User[]>(mockUsers);

  // Handle authentication
  const handleLogin = (role: UserRole) => {
    const user = registeredUsers.find(u => u.role === role) || registeredUsers[0];
    setCurrentUser(user);
  };

  // Handle registration
  const handleRegister = (userData: {
    name: string;
    email: string;
    password: string;
    role: UserRole;
  }) => {
    // In a real app, this would call an API to create the user
    const newUser: User = {
      id: `user_${Date.now()}`,
      name: userData.name,
      email: userData.email,
      role: userData.role
    };

    // Add to registered users list
    setRegisteredUsers(prev => [...prev, newUser]);
    
    // Auto-login the new user
    setCurrentUser(newUser);
    setAuthMode('login');
  };

  const handleShowRegister = () => {
    setAuthMode('register');
  };

  const handleBackToLogin = () => {
    setAuthMode('login');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAuthMode('login');
    setCurrentView('dashboard');
    setSelectedChild(null);
  };

  const handleViewChild = (child: Child) => {
    setSelectedChild(child);
    setCurrentView('child-profile');
  };

  const handleNavigation = (view: 'dashboard' | 'child-profile' | 'donations' | 'reports') => {
    setCurrentView(view);
    if (view !== 'child-profile') {
      setSelectedChild(null);
    }
  };

  if (!currentUser) {
    if (authMode === 'register') {
      return (
        <RegistrationForm 
          onRegister={handleRegister}
          onBackToLogin={handleBackToLogin}
        />
      );
    }
    return (
      <LoginScreen 
        onLogin={handleLogin} 
        onShowRegister={handleShowRegister}
        registeredUsers={registeredUsers.map(user => ({
          email: user.email,
          password: 'registered_user_password', // In real app, this would be handled securely
          role: user.role,
          name: user.name
        }))}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation 
        user={currentUser} 
        currentView={currentView}
        onNavigate={handleNavigation}
        onLogout={handleLogout}
      />
      
      <div className="pt-16">
        <AlertSystem alerts={alerts} userRole={currentUser.role} />
        
        {currentView === 'dashboard' && (
          <Dashboard 
            user={currentUser} 
            children={children}
            alerts={alerts}
            onViewChild={handleViewChild}
          />
        )}
        
        {currentView === 'child-profile' && selectedChild && (
          <ChildProfile 
            child={selectedChild}
            userRole={currentUser.role}
          />
        )}
        
        {currentView === 'donations' && (
          <DonationPortal />
        )}
        
        {currentView === 'reports' && (
          <Reports 
            children={children}
            alerts={alerts}
            userRole={currentUser.role}
          />
        )}
      </div>
    </div>
  );
}