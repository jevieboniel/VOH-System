import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  FileText, 
  Download, 
  Printer, 
  Calendar as CalendarIcon,
  TrendingUp,
  Users,
  GraduationCap,
  Stethoscope,
  DollarSign,
  AlertTriangle,
  Filter,
  Eye
} from 'lucide-react';
import type { Child, Alert, UserRole } from '../App';

interface ReportsProps {
  children: Child[];
  alerts: Alert[];
  userRole: UserRole;
}

export function Reports({ children, alerts, userRole }: ReportsProps) {
  const [selectedReport, setSelectedReport] = useState('overview');
  const [dateRange, setDateRange] = useState('month');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  // Mock data for charts
  const ageDistribution = [
    { ageGroup: '0-5', count: 8, percentage: 19 },
    { ageGroup: '6-10', count: 15, percentage: 36 },
    { ageGroup: '11-15', count: 12, percentage: 29 },
    { ageGroup: '16-18', count: 7, percentage: 17 }
  ];

  const healthStatus = [
    { name: 'Good', value: 35, color: '#10B981' },
    { name: 'Fair', value: 6, color: '#F59E0B' },
    { name: 'Needs Attention', value: 1, color: '#EF4444' }
  ];

  const educationProgress = [
    { month: 'Jan', enrolled: 38, graduated: 0 },
    { month: 'Feb', enrolled: 39, graduated: 0 },
    { month: 'Mar', enrolled: 40, graduated: 0 },
    { month: 'Apr', enrolled: 41, graduated: 2 },
    { month: 'May', enrolled: 42, graduated: 1 },
    { month: 'Jun', enrolled: 42, graduated: 0 }
  ];

  const donationData = [
    { month: 'Jan', amount: 12500, donors: 25 },
    { month: 'Feb', amount: 8200, donors: 18 },
    { month: 'Mar', amount: 15600, donors: 32 },
    { month: 'Apr', amount: 11200, donors: 22 },
    { month: 'May', amount: 18900, donors: 28 },
    { month: 'Jun', amount: 22800, donors: 35 }
  ];

  const reportTypes = [
    { id: 'overview', name: 'Overview Report', description: 'General facility statistics' },
    { id: 'children', name: 'Children Report', description: 'Detailed child information' },
    { id: 'health', name: 'Health Report', description: 'Medical and health statistics' },
    { id: 'education', name: 'Education Report', description: 'Academic progress and achievements' },
    { id: 'financial', name: 'Financial Report', description: 'Donations and expenses', adminOnly: true },
    { id: 'alerts', name: 'Alerts Report', description: 'Pending tasks and reminders' }
  ];

  const availableReports = reportTypes.filter(report => 
    !report.adminOnly || userRole === 'admin'
  );

  const generatePrintableReport = () => {
    window.print();
  };

  const exportReport = (format: 'pdf' | 'excel') => {
    // In a real application, this would generate and download the report
    alert(`Exporting ${selectedReport} report as ${format.toUpperCase()}`);
  };

  const renderOverviewReport = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Children</p>
                <p className="text-2xl">{children.length}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">In School</p>
                <p className="text-2xl">38</p>
              </div>
              <GraduationCap className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Health: Good</p>
                <p className="text-2xl">35</p>
              </div>
              <Stethoscope className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Alerts</p>
                <p className="text-2xl">{alerts.filter(a => a.status === 'pending').length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Age Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ageDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="ageGroup" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Health Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={healthStatus}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {healthStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderChildrenReport = () => (
    <Card>
      <CardHeader>
        <CardTitle>Children Details</CardTitle>
        <CardDescription>Complete list of children with key information</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Age</TableHead>
              <TableHead>House</TableHead>
              <TableHead>Education</TableHead>
              <TableHead>Health Status</TableHead>
              <TableHead>Social Worker</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {children.map((child) => (
              <TableRow key={child.id}>
                <TableCell className="font-medium">{child.name}</TableCell>
                <TableCell>{child.age}</TableCell>
                <TableCell>{child.currentHouse}</TableCell>
                <TableCell>{child.educationLevel}</TableCell>
                <TableCell>
                  <Badge 
                    className={
                      child.healthStatus === 'Good' ? 'bg-green-50 text-green-700' : 
                      child.healthStatus === 'Fair' ? 'bg-yellow-50 text-yellow-700' :
                      'bg-red-50 text-red-700'
                    }
                  >
                    {child.healthStatus}
                  </Badge>
                </TableCell>
                <TableCell>{child.socialWorker}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  const renderHealthReport = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Health Status Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {healthStatus.map((status) => (
                <div key={status.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: status.color }}
                    />
                    <span>{status.name}</span>
                  </div>
                  <Badge variant="secondary">{status.value} children</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Medical Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {alerts.filter(a => a.type === 'medical').map((alert) => (
                <div key={alert.id} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{alert.title}</p>
                      <p className="text-sm text-gray-600">{alert.childName}</p>
                    </div>
                    <Badge 
                      className={
                        alert.priority === 'high' ? 'bg-red-50 text-red-700' :
                        alert.priority === 'medium' ? 'bg-yellow-50 text-yellow-700' :
                        'bg-blue-50 text-blue-700'
                      }
                    >
                      {alert.priority}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderEducationReport = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Education Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={educationProgress}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="enrolled" stroke="#3B82F6" name="Enrolled" />
              <Line type="monotone" dataKey="graduated" stroke="#10B981" name="Graduated" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl text-blue-600 mb-1">38</div>
            <p className="text-sm text-gray-600">Currently Enrolled</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl text-green-600 mb-1">3</div>
            <p className="text-sm text-gray-600">Graduated This Year</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl text-purple-600 mb-1">85%</div>
            <p className="text-sm text-gray-600">Average Performance</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderFinancialReport = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Donation Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={donationData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" fill="#3B82F6" name="Amount ($)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl text-green-600 mb-1">$89,450</div>
            <p className="text-sm text-gray-600">Total Raised (YTD)</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl text-blue-600 mb-1">160</div>
            <p className="text-sm text-gray-600">Total Donors</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl text-purple-600 mb-1">$558</div>
            <p className="text-sm text-gray-600">Average Donation</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderAlertsReport = () => (
    <Card>
      <CardHeader>
        <CardTitle>Active Alerts & Reminders</CardTitle>
        <CardDescription>Tasks requiring attention organized by priority</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Child</TableHead>
              <TableHead>Alert Type</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {alerts.map((alert) => (
              <TableRow key={alert.id}>
                <TableCell className="font-medium">{alert.childName}</TableCell>
                <TableCell className="capitalize">{alert.type}</TableCell>
                <TableCell>{alert.title}</TableCell>
                <TableCell>{new Date(alert.dueDate).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Badge 
                    className={
                      alert.priority === 'high' ? 'bg-red-50 text-red-700' :
                      alert.priority === 'medium' ? 'bg-yellow-50 text-yellow-700' :
                      'bg-blue-50 text-blue-700'
                    }
                  >
                    {alert.priority}
                  </Badge>
                </TableCell>
                <TableCell>{alert.assignedTo}</TableCell>
                <TableCell>
                  <Badge 
                    variant={alert.status === 'pending' ? 'destructive' : 'default'}
                  >
                    {alert.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  const renderReportContent = () => {
    switch (selectedReport) {
      case 'overview': return renderOverviewReport();
      case 'children': return renderChildrenReport();
      case 'health': return renderHealthReport();
      case 'education': return renderEducationReport();
      case 'financial': return renderFinancialReport();
      case 'alerts': return renderAlertsReport();
      default: return renderOverviewReport();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl text-gray-900 mb-2">Reports & Analytics</h1>
          <p className="text-gray-600">Generate comprehensive reports and track facility metrics</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button variant="outline" onClick={generatePrintableReport}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button variant="outline" onClick={() => exportReport('pdf')}>
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline" onClick={() => exportReport('excel')}>
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
        </div>
      </div>

      {/* Report Selection and Filters */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[200px]">
              <Label htmlFor="report-type" className="text-sm font-medium mb-2 block">Report Type</Label>
              <Select value={selectedReport} onValueChange={setSelectedReport}>
                <SelectTrigger>
                  <SelectValue placeholder="Select report type" />
                </SelectTrigger>
                <SelectContent>
                  {availableReports.map((report) => (
                    <SelectItem key={report.id} value={report.id}>
                      <div>
                        <div className="font-medium">{report.name}</div>
                        <div className="text-xs text-gray-500">{report.description}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="min-w-[150px]">
              <Label htmlFor="date-range" className="text-sm font-medium mb-2 block">Date Range</Label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="quarter">This Quarter</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="min-w-[150px]">
              <Label className="text-sm font-medium mb-2 block">Custom Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start">
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    {selectedDate.toLocaleDateString()}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => date && setSelectedDate(date)}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report Content */}
      <div className="print:shadow-none">
        {renderReportContent()}
      </div>
    </div>
  );
}