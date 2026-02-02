import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, MapPin, Utensils, Star, Phone, Calendar,
  CheckCircle2, Sparkles, Loader2, Building2, Users, Tent
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { format } from 'date-fns';

const HOMESTAYS = [
  {
    id: 1,
    host_name: 'Deshmukh परिवार',
    address: 'Near Ramkund, Panchavati',
    sector: 'Sector A',
    distance_to_ghat_km: 0.5,
    price_per_night: 800,
    amenities: ['AC', 'Attached Bath', 'WiFi'],
    food_included: true,
    dietary_options: ['Vegetarian', 'Satvik'],
    rating: 4.8,
    reviews: 24
  },
  {
    id: 2,
    host_name: 'Patil जी का घर',
    address: 'Tapovan Road',
    sector: 'Sector B',
    distance_to_ghat_km: 1.2,
    price_per_night: 500,
    amenities: ['Fan', 'Common Bath'],
    food_included: true,
    dietary_options: ['Vegetarian', 'Diabetic-friendly'],
    rating: 4.5,
    reviews: 18
  },
  {
    id: 3,
    host_name: 'Sharma निवास',
    address: 'Near Bus Stand',
    sector: 'Sector C',
    distance_to_ghat_km: 2.0,
    price_per_night: 350,
    amenities: ['Fan', 'Shared Room'],
    food_included: false,
    dietary_options: [],
    rating: 4.2,
    reviews: 31
  }
];

export default function Housing() {
  const [pilgrim, setPilgrim] = useState(null);
  const [housing, setHousing] = useState(null);
  const [booking, setBooking] = useState(false);
  const [selectedHomestay, setSelectedHomestay] = useState(null);
  const [tab, setTab] = useState('homestay');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [pilgrims, housingData] = await Promise.all([
      base44.entities.Pilgrim.list(),
      base44.entities.Housing.list()
    ]);
    if (pilgrims.length > 0) setPilgrim(pilgrims[0]);
    if (housingData.length > 0) setHousing(housingData[0]);
  };

  const bookHomestay = async (homestay) => {
    setBooking(true);
    setSelectedHomestay(homestay);
    
    await new Promise(r => setTimeout(r, 2000));
    
    const housingData = {
      pilgrim_id: pilgrim?.id,
      accommodation_type: 'homestay',
      host_name: homestay.host_name,
      address: homestay.address,
      sector: homestay.sector,
      distance_to_ghat_km: homestay.distance_to_ghat_km,
      check_in_date: pilgrim?.travel_dates?.departure,
      check_out_date: pilgrim?.travel_dates?.return,
      amenities: homestay.amenities,
      food_included: homestay.food_included,
      dietary_options: homestay.dietary_options,
      price_per_night: homestay.price_per_night,
      total_price: homestay.price_per_night * 3,
      booking_status: 'confirmed',
      pickup_point: 'Nashik Road Station'
    };

    await base44.entities.Housing.create(housingData);
    await loadData();
    setBooking(false);
    setSelectedHomestay(null);
  };

  const bookStateCamp = async () => {
    setBooking(true);
    
    await new Promise(r => setTimeout(r, 1500));
    
    const housingData = {
      pilgrim_id: pilgrim?.id,
      accommodation_type: 'state_camp',
      host_name: 'Bihar State Camp',
      address: 'Bihar Bhavan, Kumbh Zone',
      sector: 'Bihar Camp Area',
      distance_to_ghat_km: 1.5,
      check_in_date: pilgrim?.travel_dates?.departure,
      check_out_date: pilgrim?.travel_dates?.return,
      amenities: ['Tent', 'Common Facilities', 'Security', 'Medical Booth'],
      food_included: true,
      dietary_options: ['Vegetarian', 'Bihari Cuisine'],
      price_per_night: 0,
      total_price: 0,
      booking_status: 'confirmed',
      pickup_point: 'Bihar Camp Reception'
    };

    await base44.entities.Housing.create(housingData);
    await loadData();
    setBooking(false);
  };

  if (housing) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white pb-24">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-6">
          <div className="max-w-lg mx-auto flex items-center gap-3">
            <Home className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">आपका आवास</h1>
              <p className="text-sm text-emerald-100">Confirmed Booking</p>
            </div>
          </div>
        </div>

        <div className="max-w-lg mx-auto px-4 py-6">
          <Card className="border-0 shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-4 text-white flex items-center justify-between">
              <div>
                <Badge className="bg-white/20 text-white border-0 mb-2">
                  {housing.accommodation_type === 'state_camp' ? 'राज्य शिविर' : 'Homestay'}
                </Badge>
                <h2 className="font-bold text-lg">{housing.host_name}</h2>
              </div>
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <CardContent className="p-4">
              <div className="flex items-start gap-2 mb-4">
                <MapPin className="w-4 h-4 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm">{housing.address}</p>
                  <p className="text-xs text-gray-500">{housing.sector}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500">Check-in</p>
                  <p className="font-medium">{housing.check_in_date || 'TBD'}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500">Check-out</p>
                  <p className="font-medium">{housing.check_out_date || 'TBD'}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {housing.amenities?.map(a => (
                  <Badge key={a} variant="outline" className="text-xs">{a}</Badge>
                ))}
              </div>

              {housing.food_included && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                  <div className="flex items-center gap-2 text-green-700">
                    <Utensils className="w-4 h-4" />
                    <span className="text-sm font-medium">भोजन शामिल</span>
                  </div>
                  {housing.dietary_options?.length > 0 && (
                    <p className="text-xs text-green-600 mt-1">
                      {housing.dietary_options.join(', ')}
                    </p>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t">
                <div>
                  <p className="text-xs text-gray-500">कुल राशि</p>
                  <p className="text-2xl font-bold text-emerald-600">
                    {housing.total_price === 0 ? 'Free' : `₹${housing.total_price}`}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">Pickup Point</p>
                  <p className="text-sm font-medium">{housing.pickup_point}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white pb-24">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-6">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3">
            <Home className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">आवास खोजें</h1>
              <p className="text-sm text-emerald-100">AI Agent आपके लिए सबसे अच्छा विकल्प खोजेगा</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="w-full mb-4">
            <TabsTrigger value="homestay" className="flex-1">
              <Home className="w-4 h-4 mr-2" />
              Homestay
            </TabsTrigger>
            <TabsTrigger value="camp" className="flex-1">
              <Tent className="w-4 h-4 mr-2" />
              राज्य शिविर
            </TabsTrigger>
          </TabsList>

          <TabsContent value="homestay">
            <Card className="border-0 shadow-sm bg-emerald-50 mb-4">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-emerald-900">AI Housing Agent</h3>
                    <p className="text-sm text-emerald-700 mt-1">
                      नासिक के परिवार अपने घर listing करते हैं। भाषा और विश्वास की समस्या AI Agent हल करता है।
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-3">
              {HOMESTAYS.map(homestay => (
                <motion.div
                  key={homestay.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card className="border-0 shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold">{homestay.host_name}</h3>
                          <p className="text-sm text-gray-500">{homestay.address}</p>
                        </div>
                        <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded">
                          <Star className="w-3 h-3 text-yellow-600 fill-yellow-600" />
                          <span className="text-sm font-medium">{homestay.rating}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="outline" className="text-xs">
                          <MapPin className="w-3 h-3 mr-1" />
                          {homestay.distance_to_ghat_km} km से घाट
                        </Badge>
                        {homestay.food_included && (
                          <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                            <Utensils className="w-3 h-3 mr-1" />
                            भोजन शामिल
                          </Badge>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {homestay.amenities.map(a => (
                          <span key={a} className="text-xs bg-gray-100 px-2 py-1 rounded">{a}</span>
                        ))}
                      </div>

                      {homestay.dietary_options.some(d => pilgrim?.health_profile?.dietary_restrictions?.includes(d)) && (
                        <div className="bg-green-50 rounded-lg p-2 mb-3">
                          <p className="text-xs text-green-700 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            आपकी dietary needs से मेल खाता है
                          </p>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-3 border-t">
                        <div>
                          <span className="text-2xl font-bold text-emerald-600">₹{homestay.price_per_night}</span>
                          <span className="text-sm text-gray-500">/रात</span>
                        </div>
                        <Button 
                          onClick={() => bookHomestay(homestay)}
                          disabled={booking}
                          className="bg-emerald-600 hover:bg-emerald-700"
                        >
                          {booking && selectedHomestay?.id === homestay.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            'बुक करें'
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="camp">
            <Card className="border-0 shadow-sm">
              <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-4 text-white">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <Tent className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="font-bold text-lg">Bihar State Camp</h2>
                    <p className="text-sm text-orange-100">बिहार राज्य शिविर</p>
                  </div>
                </div>
              </div>
              
              <CardContent className="p-4">
                <p className="text-sm text-gray-600 mb-4">
                  बिहार सरकार द्वारा संचालित शिविर। बिहार के तीर्थयात्रियों के लिए विशेष सुविधाएं।
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span>निःशुल्क आवास</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span>भोजन सुविधा (बिहारी भोजन)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span>हिंदी/भोजपुरी में सहायता</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span>मेडिकल बूथ</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span>24x7 सुरक्षा</span>
                  </div>
                </div>

                {pilgrim?.origin_state === 'Bihar' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                    <p className="text-sm text-green-700 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      आप बिहार से हैं - पात्र हैं!
                    </p>
                  </div>
                )}

                <Button 
                  onClick={bookStateCamp}
                  disabled={booking}
                  className="w-full bg-orange-500 hover:bg-orange-600"
                >
                  {booking ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Camp Agent से बात हो रही है...
                    </>
                  ) : (
                    <>
                      <Tent className="w-4 h-4 mr-2" />
                      Bihar Camp में रजिस्टर करें
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}