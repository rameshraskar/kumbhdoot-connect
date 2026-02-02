import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { 
  Utensils, MapPin, Clock, Star, CheckCircle2, 
  Leaf, AlertCircle, Coffee, Cookie
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const FOOD_OPTIONS = [
  {
    id: 1,
    name: 'Bihar Camp Langar',
    type: 'langar',
    description: 'Free community kitchen with Bihari cuisine',
    distance: 300,
    timing: '6 AM - 9 PM',
    dietary: ['Vegetarian', 'Satvik', 'Diabetic-friendly'],
    rating: 4.8,
    price: 'Free',
    specialties: ['Dal-Chawal', 'Roti', 'Sabzi', 'Kheer']
  },
  {
    id: 2,
    name: 'Ramkund Bhojanshala',
    type: 'bhojanshala',
    description: 'Traditional Maharashtrian thali',
    distance: 450,
    timing: '7 AM - 8 PM',
    dietary: ['Vegetarian', 'No onion/garlic'],
    rating: 4.5,
    price: '₹50',
    specialties: ['Thali', 'Puri-Bhaji', 'Sabudana']
  },
  {
    id: 3,
    name: 'Satvik Bhojnalaya',
    type: 'restaurant',
    description: 'Pure satvik food for pilgrims',
    distance: 200,
    timing: '5 AM - 10 PM',
    dietary: ['Satvik', 'No onion/garlic', 'Diabetic options'],
    rating: 4.7,
    price: '₹80',
    specialties: ['Khichdi', 'Dalia', 'Fruit Salad']
  },
  {
    id: 4,
    name: 'Chai & Nashta Point',
    type: 'snacks',
    description: 'Quick refreshments and snacks',
    distance: 100,
    timing: '4 AM - 11 PM',
    dietary: ['Vegetarian'],
    rating: 4.3,
    price: '₹20-50',
    specialties: ['Chai', 'Poha', 'Samosa', 'Pakora']
  }
];

export default function Food() {
  const [pilgrim, setPilgrim] = useState(null);
  const [tab, setTab] = useState('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const pilgrims = await base44.entities.Pilgrim.list();
    if (pilgrims.length > 0) setPilgrim(pilgrims[0]);
  };

  const userDietaryRestrictions = pilgrim?.health_profile?.dietary_restrictions || [];

  const getTypeIcon = (type) => {
    switch (type) {
      case 'langar': return '🙏';
      case 'bhojanshala': return '🍛';
      case 'restaurant': return '🥗';
      case 'snacks': return '☕';
      default: return '🍽️';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'langar': return 'bg-amber-500';
      case 'bhojanshala': return 'bg-orange-500';
      case 'restaurant': return 'bg-green-500';
      case 'snacks': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const filteredOptions = FOOD_OPTIONS.filter(opt => {
    if (tab === 'all') return true;
    if (tab === 'free') return opt.price === 'Free';
    if (tab === 'diabetic') return opt.dietary.some(d => d.toLowerCase().includes('diabetic'));
    if (tab === 'satvik') return opt.dietary.includes('Satvik');
    return true;
  }).sort((a, b) => a.distance - b.distance);

  const matchesDiet = (option) => {
    return userDietaryRestrictions.some(diet => 
      option.dietary.some(d => d.toLowerCase().includes(diet.toLowerCase()))
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white pb-24">
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-4 py-6">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3">
            <Utensils className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">भोजन</h1>
              <p className="text-sm text-orange-100">Food & Dining</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Dietary Alert */}
        {userDietaryRestrictions.length > 0 && (
          <Card className="border-0 shadow-sm bg-green-50 mb-4">
            <CardContent className="p-3">
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-700">
                  आपकी dietary preferences: {userDietaryRestrictions.join(', ')}
                </span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Filters */}
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="w-full mb-4">
            <TabsTrigger value="all" className="flex-1">सभी</TabsTrigger>
            <TabsTrigger value="free" className="flex-1">लंगर</TabsTrigger>
            <TabsTrigger value="satvik" className="flex-1">सात्विक</TabsTrigger>
            <TabsTrigger value="diabetic" className="flex-1">Diabetic</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Food Options */}
        <div className="space-y-3">
          {filteredOptions.map((option, idx) => (
            <motion.div
              key={option.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className={`border-0 shadow-sm ${matchesDiet(option) ? 'ring-2 ring-green-400' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={`w-12 h-12 ${getTypeColor(option.type)} rounded-xl flex items-center justify-center text-2xl`}>
                      {getTypeIcon(option.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold">{option.name}</h3>
                          <p className="text-sm text-gray-500">{option.description}</p>
                        </div>
                        <div className="flex items-center gap-1 text-amber-500">
                          <Star className="w-4 h-4 fill-amber-500" />
                          <span className="text-sm font-medium">{option.rating}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 mt-2 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {option.distance}m
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {option.timing}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1 mt-2">
                        {option.dietary.map(diet => (
                          <Badge 
                            key={diet} 
                            variant="outline" 
                            className={`text-xs ${
                              userDietaryRestrictions.some(d => diet.toLowerCase().includes(d.toLowerCase()))
                                ? 'bg-green-100 text-green-700 border-green-200'
                                : ''
                            }`}
                          >
                            {diet}
                          </Badge>
                        ))}
                      </div>

                      {matchesDiet(option) && (
                        <div className="flex items-center gap-1 mt-2 text-green-600 text-xs">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>आपकी diet से मेल खाता है</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-3 pt-3 border-t">
                        <span className={`font-bold ${option.price === 'Free' ? 'text-green-600' : 'text-orange-600'}`}>
                          {option.price}
                        </span>
                        <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                          <MapPin className="w-4 h-4 mr-1" />
                          जाएं
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Meal Timing Tips */}
        <Card className="border-0 shadow-sm mt-6">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">भोजन टिप्स</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2 p-2 bg-amber-50 rounded-lg">
                <Coffee className="w-4 h-4 text-amber-600 mt-0.5" />
                <div>
                  <span className="font-medium">सुबह 4-6 बजे:</span>
                  <span className="text-gray-600"> हल्का नाश्ता लें, स्नान से पहले</span>
                </div>
              </div>
              <div className="flex items-start gap-2 p-2 bg-orange-50 rounded-lg">
                <Utensils className="w-4 h-4 text-orange-600 mt-0.5" />
                <div>
                  <span className="font-medium">दोपहर 11-1 बजे:</span>
                  <span className="text-gray-600"> मुख्य भोजन, भीड़ कम</span>
                </div>
              </div>
              <div className="flex items-start gap-2 p-2 bg-blue-50 rounded-lg">
                <Cookie className="w-4 h-4 text-blue-600 mt-0.5" />
                <div>
                  <span className="font-medium">शाम 4-5 बजे:</span>
                  <span className="text-gray-600"> चाय-नाश्ता, ऊर्जा के लिए</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}