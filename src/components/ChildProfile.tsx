import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { 
  User, 
  Calendar, 
  MapPin, 
  Heart, 
  GraduationCap,
  Stethoscope,
  FileText,
  Download,
  Upload,
  Edit,
  Plus,
  Award,
  TrendingUp,
  Clock,
  AlertTriangle,
  X
} from 'lucide-react';
import type { Child, UserRole } from '../App';

interface ChildProfileProps {
  child: Child;
  userRole: UserRole;
}

export function ChildProfile({ child, userRole }: ChildProfileProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const canEdit = userRole === 'admin' || userRole === 'social_worker' || 
                  (userRole === 'house_parent' && child.houseParent.includes('Johnson'));

  const calculateAge = (birthDate: string) => {
    const birth = new Date(birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const getDaysInCare = (admissionDate: string) => {
    const admission = new Date(admissionDate);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - admission.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getHealthStatusColor = (status: string) => {
    switch (status) {
      case 'Good': return 'bg-green-50 text-green-700 border-green-200';
      case 'Fair': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'Poor': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="text-lg">
                {child.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl text-gray-900">{child.name}</h1>
              <p className="text-gray-600">
                Age {calculateAge(child.dateOfBirth)} • {child.currentHouse}
              </p>
            </div>
          </div>
          {canEdit && (
            <Button className="flex items-center space-x-2">
              <Edit className="h-4 w-4" />
              <span>Edit Profile</span>
            </Button>
          )}
        </div>
      </div>

      {/* Key Information Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Days in Care</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{getDaysInCare(child.dateOfAdmission)}</div>
            <p className="text-xs text-muted-foreground">
              Since {new Date(child.dateOfAdmission).toLocaleDateString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Health Status</CardTitle>
            <Stethoscope className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <Badge className={getHealthStatusColor(child.healthStatus)}>
              {child.healthStatus}
            </Badge>
            <p className="text-xs text-muted-foreground mt-1">Last checkup: Aug 15</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Education</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg">{child.educationLevel}</div>
            <p className="text-xs text-muted-foreground">Hope Elementary School</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Milestones</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{child.developmentMilestones.length}</div>
            <p className="text-xs text-muted-foreground">Achievements recorded</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabbed Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="medical">Medical</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
          <TabsTrigger value="development">Development</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>Basic Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-500">Date of Birth</label>
                    <p>{new Date(child.dateOfBirth).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Age</label>
                    <p>{calculateAge(child.dateOfBirth)} years old</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Date of Admission</label>
                    <p>{new Date(child.dateOfAdmission).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Status</label>
                    <Badge className="capitalize">{child.status}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Care Team */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Heart className="h-5 w-5" />
                  <span>Care Team</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm text-gray-500">Current House</label>
                  <p className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span>{child.currentHouse}</span>
                  </p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">House Parent</label>
                  <p>{child.houseParent}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Social Worker</label>
                  <p>{child.socialWorker}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="medical" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <Stethoscope className="h-5 w-5" />
                  <span>Medical History</span>
                </CardTitle>
                <CardDescription>Health records and medical appointments</CardDescription>
              </div>
              {canEdit && (
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Record
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {child.medicalHistory.length > 0 ? (
                <div className="space-y-4">
                  {child.medicalHistory.map((record) => (
                    <div key={record.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="font-medium">{record.type}</h4>
                            <Badge variant="outline">{new Date(record.date).toLocaleDateString()}</Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{record.description}</p>
                          <p className="text-xs text-gray-500">Provider: {record.provider}</p>
                          {record.nextCheckup && (
                            <div className="flex items-center space-x-1 mt-2">
                              <Clock className="h-3 w-3 text-blue-500" />
                              <span className="text-xs text-blue-600">
                                Next checkup: {new Date(record.nextCheckup).toLocaleDateString()}
                              </span>
                            </div>
                          )}
                        </div>
                        {canEdit && (
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Stethoscope className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No medical records yet</p>
                  {canEdit && <p className="text-sm">Add the first medical record above</p>}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="education" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <GraduationCap className="h-5 w-5" />
                  <span>Education History</span>
                </CardTitle>
                <CardDescription>Academic progress and achievements</CardDescription>
              </div>
              {canEdit && (
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Record
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {child.educationHistory.length > 0 ? (
                <div className="space-y-4">
                  {child.educationHistory.map((record) => (
                    <div key={record.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="font-medium">{record.grade} - {record.year}</h4>
                            <Badge 
                              className={
                                record.performance === 'Excellent' ? 'bg-green-50 text-green-700' :
                                record.performance === 'Good' ? 'bg-blue-50 text-blue-700' :
                                'bg-yellow-50 text-yellow-700'
                              }
                            >
                              {record.performance}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">{record.school}</p>
                          {record.achievements && (
                            <div className="flex items-center space-x-1">
                              <Award className="h-3 w-3 text-yellow-500" />
                              <span className="text-xs text-gray-600">{record.achievements}</span>
                            </div>
                          )}
                        </div>
                        {canEdit && (
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <GraduationCap className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No education records yet</p>
                  {canEdit && <p className="text-sm">Add the first education record above</p>}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="development" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>Development Milestones</span>
                </CardTitle>
                <CardDescription>Physical, emotional, social, and educational progress</CardDescription>
              </div>
              {canEdit && (
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Milestone
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {child.developmentMilestones.length > 0 ? (
                <div className="space-y-4">
                  {child.developmentMilestones.map((milestone) => (
                    <div key={milestone.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="font-medium">{milestone.title}</h4>
                            <Badge 
                              variant="outline"
                              className={
                                milestone.category === 'physical' ? 'border-green-200 text-green-700' :
                                milestone.category === 'emotional' ? 'border-purple-200 text-purple-700' :
                                milestone.category === 'social' ? 'border-blue-200 text-blue-700' :
                                'border-orange-200 text-orange-700'
                              }
                            >
                              {milestone.category}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{milestone.description}</p>
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>Achieved: {new Date(milestone.dateAchieved).toLocaleDateString()}</span>
                            <span>Assessed by: {milestone.assessedBy}</span>
                          </div>
                        </div>
                        {canEdit && (
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <TrendingUp className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No milestones recorded yet</p>
                  {canEdit && <p className="text-sm">Add the first milestone above</p>}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>Documents</span>
                </CardTitle>
                <CardDescription>Important documents and files</CardDescription>
              </div>
              {canEdit && (
                <Button size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Document
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {child.documents.length > 0 ? (
                <div className="space-y-3">
                  {child.documents.map((document) => (
                    <div key={document.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-50 rounded-lg">
                          <FileText className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium">{document.name}</p>
                          <p className="text-sm text-gray-500">
                            {document.type} • {document.size} • Uploaded {new Date(document.uploadDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        {canEdit && (
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No documents uploaded yet</p>
                  {canEdit && <p className="text-sm">Upload the first document above</p>}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}