import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { 
  ShoppingBag, Search, MapPin, Clock, Phone, 
  Pill, Utensils, Flower2, Smartphone, Droplet, Package,
  Navigation, Star, Shield
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const CATEGORIES = [
  { id: 'medicine', label: 'दवाई', icon: Pill, color: 'bg-red-500' },
  { id: 'puja_items', label: 'पूजा सामग्री', icon: Flower2, color: 'bg-amber-500' },
  { id: 'food', label: 'भोजन', icon: Utensils, color: 'bg-green-500' },
  { id: 'water', label: 'पानी/ORS', icon: Droplet, color: 'bg-blue-500' },
  { id: 'mobile_charging', label: 'चार्जिंग', icon: Smartphone, color: 'bg-purple-500' },
  { id: 'other', label: 'अन्य', icon: Package, color: 'bg-gray-500' },
];

const MOCK_VENDORS = [
  {
    id: 1,
    vendor_name: 'रामू मेडिकल',
    category: 'medicine',
    items_available: ['Headache balm', 'Crocin', 'ORS', 'Band-aids', 'Dettol'],
    sector: 'Sector A',
    location_description: 'Near Ramkund Gate 2',
    distance: 120,
    operating_hours: '6 AM - 10 PM',
    languages_spoken: ['Hindi', 'Marathi'],
    is_active: true,
    special_tags: ['24x7 Emergency']
  },
  {
    id: 2,
    vendor_name: 'माता की फूलवाली',
    category: 'puja_items',
    items_available: ['Flowers', 'Coconut', 'Diya', 'Incense', 'Kumkum'],
    sector: 'Sector A',
    location_description: 'Ramkund Steps',
    distance: 80,
    operating_hours: '4 AM - 8 PM',
    languages_spoken: ['Hindi', 'Bhojpuri'],
    is_active: true,
    special_tags: ['Fresh Flowers']
  },
  {
    id: 3,
    vendor_name: 'शुद्ध शाकाहारी भोजनालय',
    category: 'food',
    items_available: ['Poha', 'Idli', 'Tea', 'Lassi', 'Thali'],
    sector: 'Sector B',
    location_description: 'Tapovan Road Corner',
    distance: 350,
    operating_hours: '5 AM - 9 PM',
    languages_spoken: ['Hindi'],
    is_active: true,
    special_tags: ['Diabetic Options', 'Satvik']
  },
  {
    id: 4,
    vendor_name: 'पानी वाला',
    category: 'water',
    items_available: ['Mineral Water', 'ORS Packets', 'Coconut Water', 'Glucose'],
    sector: 'Sector A',
    location_description: 'Gate 3 Entrance',
    distance: 50,
    operating_hours: '24 Hours',
    languages_spoken: ['Hindi', 'English'],
    is_active: true,
    special_tags: ['Cold Water']
  },
  {
    id: 5,
    vendor_name: 'Mobile Point',
    category: 'mobile_charging',
    items_available: ['Fast Charging', 'Power Bank Rental', 'Data Cable'],
    sector: 'Sector B',
    location_description: 'Bihar Camp Entrance',
    distance: 200,
    operating_hours: '6 AM - 11 PM',
    languages_spoken: ['Hindi'],
    is_active: true,
    special_tags: ['Fast Charge']
  }
];

export default function Vendors() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [vendors, setVendors] = useState(MOCK_VENDORS);

  const filteredVendors = vendors.filter(v => {
    const matchesCategory = selectedCategory === 'all' || v.category === selectedCategory;
    const matchesSearch = !search || 
      v.vendor_name.toLowerCase().includes(search.toLowerCase()) ||
      v.items_available.some(item => item.toLowerCase().includes(search.toLowerCase()));
    return matchesCategory && matchesSearch && v.is_active;
  }).sort((a, b) => a.distance - b.distance);

  const getCategoryIcon = (category) => {
    const cat = CATEGORIES.find(c => c.id === category);
    return cat ? cat.icon : Package;
  };

  const getCategoryColor = (category) => {
    const cat = CATEGORIES.find(c => c.id === category);
    return cat ? cat.color : 'bg-gray-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white pb-24">
      <div className="bg-gradient-to-r from-pink-600 to-rose-600 text-white px-4 py-6">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <ShoppingBag className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">नज़दीकी दुकानें</h1>
              <p className="text-sm text-pink-100">BBS - Local Vendor Discovery</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input 
              placeholder="खोजें... जैसे 'सिरदर्द की दवाई'"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/60"
            />
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-4">
        {/* Privacy Notice */}
        <Card className="border-0 shadow-sm bg-green-50 mb-4">
          <CardContent className="p-3">
            <div className="flex items-center gap-2 text-green-700 text-sm">
              <Shield className="w-4 h-4" />
              <span>विक्रेताओं की privacy सुरक्षित। BBS स्टाइल listing।</span>
            </div>
          </CardContent>
        </Card>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 -mx-4 px-4">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            className={`flex-shrink-0 ${selectedCategory === 'all' ? 'bg-pink-600' : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            सभी
          </Button>
          {CATEGORIES.map(cat => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? 'default' : 'outline'}
              className={`flex-shrink-0 ${selectedCategory === cat.id ? cat.color : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              <cat.icon className="w-4 h-4 mr-1" />
              {cat.label}
            </Button>
          ))}
        </div>

        {/* Quick Search Tags */}
        {!search && (
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge 
              variant="outline" 
              className="cursor-pointer hover:bg-pink-50"
              onClick={() => setSearch('सिरदर्द')}
            >
              🤕 सिरदर्द
            </Badge>
            <Badge 
              variant="outline" 
              className="cursor-pointer hover:bg-pink-50"
              onClick={() => setSearch('पानी')}
            >
              💧 पानी
            </Badge>
            <Badge 
              variant="outline" 
              className="cursor-pointer hover:bg-pink-50"
              onClick={() => setSearch('फूल')}
            >
              🌸 पूजा के फूल
            </Badge>
            <Badge 
              variant="outline" 
              className="cursor-pointer hover:bg-pink-50"
              onClick={() => setSearch('चार्जिंग')}
            >
              🔋 मोबाइल चार्ज
            </Badge>
          </div>
        )}

        {/* Vendor List */}
        <div className="space-y-3">
          {filteredVendors.map((vendor, idx) => {
            const Icon = getCategoryIcon(vendor.category);
            return (
              <motion.div
                key={vendor.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-12 h-12 ${getCategoryColor(vendor.category)} rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <h3 className="font-semibold">{vendor.vendor_name}</h3>
                          <Badge variant="outline" className="text-xs flex-shrink-0">
                            <Navigation className="w-3 h-3 mr-1" />
                            {vendor.distance}m
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                          <MapPin className="w-3 h-3" />
                          <span>{vendor.location_description}</span>
                        </div>

                        <div className="flex flex-wrap gap-1 mt-2">
                          {vendor.items_available.slice(0, 4).map(item => (
                            <span key={item} className="text-xs bg-gray-100 px-2 py-0.5 rounded">
                              {item}
                            </span>
                          ))}
                          {vendor.items_available.length > 4 && (
                            <span className="text-xs text-gray-400">
                              +{vendor.items_available.length - 4}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {vendor.operating_hours}
                          </span>
                          {vendor.special_tags?.map(tag => (
                            <Badge key={tag} className="text-xs bg-green-100 text-green-700 border-0">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-3 pt-3 border-t">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Navigation className="w-4 h-4 mr-1" />
                        रास्ता दिखाएं
                      </Button>
                      <Button size="sm" className="flex-1 bg-pink-600 hover:bg-pink-700">
                        <Phone className="w-4 h-4 mr-1" />
                        संपर्क करें
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {filteredVendors.length === 0 && (
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <ShoppingBag className="w-12 h-12 mx-auto text-gray-300 mb-3" />
              <p className="text-gray-500">कोई विक्रेता नहीं मिला</p>
              <p className="text-sm text-gray-400 mt-1">अपनी खोज बदलें</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}