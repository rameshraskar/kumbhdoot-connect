import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, Navigation, Droplets, Home, Utensils, 
  Heart, Users, ShoppingBag, AlertTriangle, Tent
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const LOCATIONS = [
  { id: 1, name: 'Ramkund Ghat', type: 'ghat', icon: Droplets, color: 'bg-amber-500', sector: 'A' },
  { id: 2, name: 'Tapovan Ghat', type: 'ghat', icon: Droplets, color: 'bg-amber-500', sector: 'B' },
  { id: 3, name: 'Bihar State Camp', type: 'camp', icon: Tent, color: 'bg-orange-500', sector: 'Camp' },
  { id: 4, name: 'Medical Booth A', type: 'medical', icon: Heart, color: 'bg-red-500', sector: 'A' },
  { id: 5, name: 'Medical Booth B', type: 'medical', icon: Heart, color: 'bg-red-500', sector: 'B' },
  { id: 6, name: 'Food Court', type: 'food', icon: Utensils, color: 'bg-green-500', sector: 'C' },
  { id: 7, name: 'Help Desk 1', type: 'help', icon: Users, color: 'bg-blue-500', sector: 'A' },
  { id: 8, name: 'Help Desk 2', type: 'help', icon: Users, color: 'bg-blue-500', sector: 'B' },
  { id: 9, name: 'Market Area', type: 'market', icon: ShoppingBag, color: 'bg-pink-500', sector: 'C' },
];

const SECTORS = ['All', 'A', 'B', 'C', 'Camp'];

export default function Map() {
  const [selectedSector, setSelectedSector] = useState('All');
  const [selectedType, setSelectedType] = useState('all');

  const filteredLocations = LOCATIONS.filter(loc => {
    const sectorMatch = selectedSector === 'All' || loc.sector === selectedSector;
    const typeMatch = selectedType === 'all' || loc.type === selectedType;
    return sectorMatch && typeMatch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white pb-24">
      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-4 py-6">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3">
            <MapPin className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">नक्शा</h1>
              <p className="text-sm text-teal-100">Kumbh Zone Map</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Sector Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
          {SECTORS.map(sector => (
            <Button
              key={sector}
              variant={selectedSector === sector ? 'default' : 'outline'}
              className={selectedSector === sector ? 'bg-teal-600' : ''}
              onClick={() => setSelectedSector(sector)}
            >
              {sector === 'All' ? 'सभी' : `Sector ${sector}`}
            </Button>
          ))}
        </div>

        {/* Type Filter */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
          <Badge 
            variant={selectedType === 'all' ? 'default' : 'outline'}
            className={`cursor-pointer ${selectedType === 'all' ? 'bg-teal-600' : ''}`}
            onClick={() => setSelectedType('all')}
          >
            सभी
          </Badge>
          <Badge 
            variant={selectedType === 'ghat' ? 'default' : 'outline'}
            className={`cursor-pointer ${selectedType === 'ghat' ? 'bg-amber-500' : ''}`}
            onClick={() => setSelectedType('ghat')}
          >
            घाट
          </Badge>
          <Badge 
            variant={selectedType === 'medical' ? 'default' : 'outline'}
            className={`cursor-pointer ${selectedType === 'medical' ? 'bg-red-500' : ''}`}
            onClick={() => setSelectedType('medical')}
          >
            मेडिकल
          </Badge>
          <Badge 
            variant={selectedType === 'food' ? 'default' : 'outline'}
            className={`cursor-pointer ${selectedType === 'food' ? 'bg-green-500' : ''}`}
            onClick={() => setSelectedType('food')}
          >
            भोजन
          </Badge>
          <Badge 
            variant={selectedType === 'help' ? 'default' : 'outline'}
            className={`cursor-pointer ${selectedType === 'help' ? 'bg-blue-500' : ''}`}
            onClick={() => setSelectedType('help')}
          >
            सहायता
          </Badge>
        </div>

        {/* Map Placeholder */}
        <Card className="border-0 shadow-sm mb-4 overflow-hidden">
          <div className="h-48 bg-gradient-to-br from-teal-100 to-cyan-100 flex items-center justify-center relative">
            <div className="absolute inset-0 opacity-20">
              {/* Grid pattern */}
              <div className="grid grid-cols-4 grid-rows-4 h-full w-full">
                {Array(16).fill(0).map((_, i) => (
                  <div key={i} className="border border-teal-300" />
                ))}
              </div>
            </div>
            <div className="text-center z-10">
              <MapPin className="w-12 h-12 text-teal-600 mx-auto mb-2" />
              <p className="text-teal-700 font-medium">Interactive Map Coming Soon</p>
              <p className="text-sm text-teal-600">GPS location active</p>
            </div>
          </div>
        </Card>

        {/* Current Location */}
        <Card className="border-0 shadow-sm bg-teal-50 mb-4">
          <CardContent className="p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-teal-600" />
                <span className="text-sm text-teal-700">आपकी लोकेशन: Sector A, Gate 2 के पास</span>
              </div>
              <Badge className="bg-green-500">Live</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Locations List */}
        <h3 className="font-medium mb-3">नज़दीकी स्थान</h3>
        <div className="space-y-2">
          {filteredLocations.map((location, idx) => (
            <motion.div
              key={location.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Card className="border-0 shadow-sm">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${location.color} rounded-xl flex items-center justify-center`}>
                        <location.icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{location.name}</p>
                        <p className="text-xs text-gray-500">Sector {location.sector}</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      <Navigation className="w-4 h-4 mr-1" />
                      जाएं
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Path Closure Alert */}
        <Card className="border-0 shadow-sm bg-amber-50 border-amber-200 mt-4">
          <CardContent className="p-3">
            <div className="flex items-center gap-2 text-amber-700">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-sm">Gate 2 से Ramkund रास्ता बंद। Gate 3 से जाएं।</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}