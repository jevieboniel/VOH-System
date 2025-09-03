import React, { useState } from 'react';
import { Alert, AlertDescription } from './ui/alert';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  X, 
  Calendar,
  Stethoscope,
  GraduationCap,
  ArrowRight,
  Bell
} from 'lucide-react';
import type { Alert as AlertType, UserRole } from '../App';

interface AlertSystemProps {
  alerts: AlertType[];
  userRole: UserRole;
}

export function AlertSystem({ alerts, userRole }: AlertSystemProps) {
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);
  const [showAllAlerts, setShowAllAlerts] = useState(false);

  // Filter alerts based on user role and assignment
  const userAlerts = alerts.filter(alert => {
    if (userRole === 'admin') return true;
    if (userRole === 'social_worker' && (alert.type === 'medical' || alert.type === 'followup')) return true;
    if (userRole === 'house_parent' && (alert.type === 'education' || alert.type === 'transfer')) return true;
    if (userRole === 'staff') return true;
    return false;
  });

  const activeAlerts = userAlerts.filter(alert => 
    alert.status === 'pending' && !dismissedAlerts.includes(alert.id)
  );

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'medical': return Stethoscope;
      case 'education': return GraduationCap;
      case 'transfer': return ArrowRight;
      case 'followup': return Calendar;
      default: return Bell;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-yellow-200 bg-yellow-50';
      case 'low': return 'border-blue-200 bg-blue-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getPriorityBadgeColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const dismissAlert = (alertId: string) => {
    setDismissedAlerts(prev => [...prev, alertId]);
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  if (activeAlerts.length === 0) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
      {/* Quick Alert Banner */}
      <div className="mb-4">
        <Alert className="border-amber-200 bg-amber-50">
          <Bell className="h-4 w-4 text-amber-600" />
          <AlertDescription className="flex items-center justify-between">
            <span className="text-amber-800">
              You have {activeAlerts.length} pending {activeAlerts.length === 1 ? 'alert' : 'alerts'}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAllAlerts(!showAllAlerts)}
              className="text-amber-800 hover:text-amber-900"
            >
              {showAllAlerts ? 'Hide Details' : 'View Details'}
            </Button>
          </AlertDescription>
        </Alert>
      </div>

      {/* Detailed Alerts */}
      {showAllAlerts && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bell className="h-5 w-5" />
              <span>Active Alerts & Reminders</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activeAlerts.map((alert) => {
                const IconComponent = getAlertIcon(alert.type);
                const overdue = isOverdue(alert.dueDate);
                
                return (
                  <div
                    key={alert.id}
                    className={`p-4 rounded-lg border ${getPriorityColor(alert.priority)} ${
                      overdue ? 'ring-2 ring-red-300' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-white rounded-lg">
                          <IconComponent className="h-5 w-5 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="text-sm font-medium">{alert.title}</h4>
                            <Badge className={getPriorityBadgeColor(alert.priority)}>
                              {alert.priority}
                            </Badge>
                            {overdue && (
                              <Badge className="bg-red-100 text-red-800">
                                Overdue
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{alert.description}</p>
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span>Child: {alert.childName}</span>
                            <span>Due: {new Date(alert.dueDate).toLocaleDateString()}</span>
                            <span>Assigned to: {alert.assignedTo}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-green-600 hover:text-green-700"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Complete
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => dismissAlert(alert.id)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}