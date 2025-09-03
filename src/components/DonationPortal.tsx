import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Heart, 
  DollarSign, 
  Users, 
  Target, 
  Calendar,
  CreditCard,
  Globe,
  TrendingUp,
  Gift,
  Shield,
  CheckCircle,
  Award
} from 'lucide-react';

export function DonationPortal() {
  const [donationType, setDonationType] = useState<'one-time' | 'monthly'>('one-time');
  const [donationPurpose, setDonationPurpose] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('USD');

  // Mock data for demonstration
  const campaigns = [
    {
      id: '1',
      title: 'Back to School Campaign',
      description: 'Help provide school supplies, uniforms, and books for all children',
      goal: 5000,
      raised: 3200,
      donors: 45,
      daysLeft: 12,
      category: 'Education'
    },
    {
      id: '2',
      title: 'Medical Equipment Fund',
      description: 'Essential medical equipment for our on-site health clinic',
      goal: 8000,
      raised: 2400,
      donors: 18,
      daysLeft: 25,
      category: 'Healthcare'
    },
    {
      id: '3',
      title: 'Solar Power Project',
      description: 'Install solar panels to provide reliable electricity',
      goal: 12000,
      raised: 7800,
      donors: 32,
      daysLeft: 8,
      category: 'Infrastructure'
    }
  ];

  const impactStories = [
    {
      child: 'Maria',
      story: 'Thanks to your donations, Maria received the medical care she needed and is now thriving in school.',
      achievement: 'Academic Excellence Award',
      image: 'https://images.unsplash.com/photo-1588712133121-05bf81cf3e47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGhhcHB5JTIwYWZyaWNhJTIwb3JwaGFuYWdlfGVufDF8fHx8MTc1Njg3OTkxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'KES', symbol: 'KSh', name: 'Kenyan Shilling' }
  ];

  const predefinedAmounts = {
    USD: [25, 50, 100, 250, 500],
    EUR: [20, 40, 85, 200, 425],
    GBP: [20, 35, 75, 175, 375],
    KES: [2500, 5000, 10000, 25000, 50000]
  };

  const getCurrentSymbol = () => {
    return currencies.find(c => c.code === currency)?.symbol || '$';
  };

  const handleDonation = () => {
    // In a real application, this would integrate with payment processing
    alert('This would process the donation through a secure payment gateway.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl text-gray-900 mb-4">Make a Difference Today</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Your generosity provides hope, care, and opportunity for children in need. 
          Every donation, no matter the size, makes a meaningful impact.
        </p>
      </div>

      {/* Impact Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <Card className="text-center">
          <CardContent className="p-6">
            <div className="text-3xl text-blue-600 mb-2">42</div>
            <p className="text-sm text-gray-600">Children in Care</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-6">
            <div className="text-3xl text-green-600 mb-2">$89,450</div>
            <p className="text-sm text-gray-600">Raised This Year</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-6">
            <div className="text-3xl text-purple-600 mb-2">156</div>
            <p className="text-sm text-gray-600">Active Donors</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-6">
            <div className="text-3xl text-orange-600 mb-2">98%</div>
            <p className="text-sm text-gray-600">Goes to Children</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="donate" className="space-y-8">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="donate">Make a Donation</TabsTrigger>
          <TabsTrigger value="campaigns">Active Campaigns</TabsTrigger>
          <TabsTrigger value="impact">Impact Stories</TabsTrigger>
        </TabsList>

        <TabsContent value="donate">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Donation Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  <span>Your Donation</span>
                </CardTitle>
                <CardDescription>
                  Choose your donation amount and frequency
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Currency Selection */}
                <div>
                  <Label htmlFor="currency">Currency</Label>
                  <Select value={currency} onValueChange={setCurrency}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent>
                      {currencies.map((curr) => (
                        <SelectItem key={curr.code} value={curr.code}>
                          {curr.symbol} {curr.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Donation Type */}
                <div>
                  <Label>Donation Type</Label>
                  <RadioGroup 
                    value={donationType} 
                    onValueChange={(value: 'one-time' | 'monthly') => setDonationType(value)}
                    className="flex space-x-6 mt-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="one-time" id="one-time" />
                      <Label htmlFor="one-time">One-time</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="monthly" id="monthly" />
                      <Label htmlFor="monthly">Monthly</Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Predefined Amounts */}
                <div>
                  <Label>Quick Select Amount</Label>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {predefinedAmounts[currency as keyof typeof predefinedAmounts]?.map((preset) => (
                      <Button
                        key={preset}
                        variant={amount === preset.toString() ? "default" : "outline"}
                        onClick={() => setAmount(preset.toString())}
                        className="text-sm"
                      >
                        {getCurrentSymbol()}{preset.toLocaleString()}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Custom Amount */}
                <div>
                  <Label htmlFor="amount">Custom Amount</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                      {getCurrentSymbol()}
                    </span>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="Enter amount"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="pl-8"
                    />
                  </div>
                </div>

                {/* Purpose Selection */}
                <div>
                  <Label htmlFor="purpose">Donation Purpose (Optional)</Label>
                  <Select value={donationPurpose} onValueChange={setDonationPurpose}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose how to use your donation" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Fund - Where needed most</SelectItem>
                      <SelectItem value="education">Education & School Supplies</SelectItem>
                      <SelectItem value="healthcare">Healthcare & Medical</SelectItem>
                      <SelectItem value="nutrition">Food & Nutrition</SelectItem>
                      <SelectItem value="infrastructure">Facility Improvements</SelectItem>
                      <SelectItem value="emergency">Emergency Fund</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Donor Information */}
                <div className="space-y-4">
                  <Label>Donor Information</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Input placeholder="First Name" />
                    </div>
                    <div>
                      <Input placeholder="Last Name" />
                    </div>
                  </div>
                  <Input placeholder="Email Address" type="email" />
                  <Input placeholder="Phone (Optional)" type="tel" />
                  <Textarea placeholder="Special message or dedication (Optional)" rows={3} />
                </div>

                {/* Donation Button */}
                <Button 
                  onClick={handleDonation}
                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                  size="lg"
                  disabled={!amount}
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Donate {getCurrentSymbol()}{amount} {donationType === 'monthly' ? 'Monthly' : 'Now'}
                </Button>

                {/* Security Notice */}
                <div className="flex items-center space-x-2 text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
                  <Shield className="h-4 w-4" />
                  <span>Secure, encrypted donation processing. Tax receipt will be emailed.</span>
                </div>
              </CardContent>
            </Card>

            {/* Impact Information */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Target className="h-5 w-5 text-blue-500" />
                    <span>Your Impact</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">$25 provides</h4>
                      <p className="text-sm text-blue-700">School supplies for one child for a month</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h4 className="font-medium text-green-900 mb-2">$50 provides</h4>
                      <p className="text-sm text-green-700">Nutritious meals for one child for a week</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <h4 className="font-medium text-purple-900 mb-2">$100 provides</h4>
                      <p className="text-sm text-purple-700">Medical care and health checkups</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <h4 className="font-medium text-orange-900 mb-2">$250 provides</h4>
                      <p className="text-sm text-orange-700">Full monthly care for one child</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Donors</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Anonymous Donor</span>
                      <Badge>$500</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Sarah M.</span>
                      <Badge>$100</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Community Group</span>
                      <Badge>$750</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">John & Mary K.</span>
                      <Badge>$250</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="campaigns">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campaigns.map((campaign) => (
              <Card key={campaign.id} className="overflow-hidden">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{campaign.category}</Badge>
                    <span className="text-xs text-gray-500">{campaign.daysLeft} days left</span>
                  </div>
                  <CardTitle className="text-lg">{campaign.title}</CardTitle>
                  <CardDescription>{campaign.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium">
                          ${campaign.raised.toLocaleString()} / ${campaign.goal.toLocaleString()}
                        </span>
                      </div>
                      <Progress value={(campaign.raised / campaign.goal) * 100} className="h-2" />
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{campaign.donors} donors</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{campaign.daysLeft} days left</span>
                      </div>
                    </div>
                    
                    <Button className="w-full" variant="outline">
                      Support This Campaign
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="impact">
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl text-gray-900 mb-4">Stories of Hope</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                See how your donations are transforming lives and creating brighter futures
              </p>
            </div>

            {impactStories.map((story, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <ImageWithFallback
                      src={story.image}
                      alt={`${story.child}'s story`}
                      className="h-64 md:h-full w-full object-cover"
                    />
                  </div>
                  <div className="md:w-2/3 p-6">
                    <div className="flex items-center space-x-2 mb-4">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="font-medium">Success Story</span>
                    </div>
                    <h3 className="text-xl font-medium mb-3">{story.child}'s Journey</h3>
                    <p className="text-gray-600 mb-4">{story.story}</p>
                    <div className="flex items-center space-x-2">
                      <Award className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm font-medium text-yellow-700">{story.achievement}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
              <CardContent className="p-8 text-center">
                <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-medium mb-2">Your Impact This Year</h3>
                <p className="text-gray-600 mb-6">
                  Thanks to donors like you, we've achieved incredible milestones in 2024
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <div className="text-2xl text-blue-600 mb-1">42</div>
                    <p className="text-sm text-gray-600">Children served</p>
                  </div>
                  <div>
                    <div className="text-2xl text-green-600 mb-1">38</div>
                    <p className="text-sm text-gray-600">In school</p>
                  </div>
                  <div>
                    <div className="text-2xl text-purple-600 mb-1">100%</div>
                    <p className="text-sm text-gray-600">Health coverage</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}