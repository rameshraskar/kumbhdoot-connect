import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { 
  Train, ArrowRight, Calendar, Clock, MapPin, Search,
  CheckCircle2, Loader2, AlertCircle, Sparkles, Users
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Travel() {
  const [pilgrim, setPilgrim] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [searching, setSearching] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchForm, setSearchForm] = useState({
    origin: 'Patna Junction',
    destination: 'Nashik Road',
    date: '',
    berth_preference: 'lower'
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [pilgrims, bookingsData] = await Promise.all([
      base44.entities.Pilgrim.list(),
      base44.entities.TravelBooking.list()
    ]);
    if (pilgrims.length > 0) {
      setPilgrim(pilgrims[0]);
      setSearchForm(prev => ({
        ...prev,
        origin: pilgrims[0].origin_city ? `${pilgrims[0].origin_city} Junction` : 'Patna Junction'
      }));
    }
    setBookings(bookingsData);
  };

  const startAgentSearch = async () => {
    setSearching(true);
    
    // Simulate AI agent negotiation
    await new Promise(r => setTimeout(r, 3000));
    
    const booking = {
      pilgrim_id: pilgrim?.id,
      journey_type: 'outbound',
      mode: 'train',
      origin: searchForm.origin,
      destination: searchForm.destination,
      departure_date: searchForm.date,
      departure_time: '22:15',
      arrival_date: searchForm.date,
      arrival_time: '08:30',
      train_number: '12141',
      train_name: 'Patliputra Express',
      coach: 'S4',
      berth: 'Lower 27',
      berth_preference: searchForm.berth_preference,
      pnr: `PNR${Date.now().toString().slice(-10)}`,
      status: 'confirmed',
      fare: 1245,
      agent_notes: 'AI Agent secured lower berth as requested. Senior citizen discount applied.'
    };

    await base44.entities.TravelBooking.create(booking);
    await loadData();
    setSearching(false);
    setShowSearch(false);
  };

  const statusColors = {
    searching: 'bg-blue-100 text-blue-700',
    waitlisted: 'bg-amber-100 text-amber-700',
    confirmed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700'
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-6">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3">
            <Train className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">यात्रा बुकिंग</h1>
              <p className="text-sm text-blue-100">AI Agent आपके लिए बेस्ट टिकट खोजेगा</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* AI Agent Info */}
        <Card className="border-0 shadow-sm bg-gradient-to-r from-indigo-50 to-blue-50 mb-4">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-medium text-indigo-900">AI Travel Agent</h3>
                <p className="text-sm text-indigo-700 mt-1">
                  मैं आपके लिए सबसे अच्छी ट्रेन और बर्थ खोजूंगा। रेलवे को भी पता चलता है कि कितनी ट्रेनें चाहिए।
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search Button */}
        {!showSearch && bookings.length === 0 && (
          <Button 
            onClick={() => setShowSearch(true)}
            className="w-full bg-blue-600 hover:bg-blue-700 h-14 text-lg"
          >
            <Search className="w-5 h-5 mr-2" />
            नई यात्रा खोजें
          </Button>
        )}

        {/* Search Form */}
        {showSearch && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">यात्रा विवरण</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>कहां से</Label>
                  <Input 
                    value={searchForm.origin}
                    onChange={(e) => setSearchForm(p => ({...p, origin: e.target.value}))}
                    className="mt-1"
                  />
                </div>

                <div className="flex justify-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <ArrowRight className="w-5 h-5 text-blue-600 rotate-90" />
                  </div>
                </div>

                <div>
                  <Label>कहां तक</Label>
                  <Input 
                    value={searchForm.destination}
                    onChange={(e) => setSearchForm(p => ({...p, destination: e.target.value}))}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label>तारीख</Label>
                  <Input 
                    type="date"
                    value={searchForm.date}
                    onChange={(e) => setSearchForm(p => ({...p, date: e.target.value}))}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label>बर्थ प्राथमिकता</Label>
                  <Select 
                    value={searchForm.berth_preference}
                    onValueChange={(v) => setSearchForm(p => ({...p, berth_preference: v}))}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lower">Lower Berth (बुजुर्गों के लिए)</SelectItem>
                      <SelectItem value="middle">Middle Berth</SelectItem>
                      <SelectItem value="upper">Upper Berth</SelectItem>
                      <SelectItem value="side_lower">Side Lower</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  onClick={startAgentSearch}
                  disabled={searching || !searchForm.date}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {searching ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      AI Agent खोज रहा है...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      AI Agent से बुक करें
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Existing Bookings */}
        {bookings.length > 0 && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-3">आपकी बुकिंग</h2>
            <div className="space-y-3">
              {bookings.map((booking, idx) => (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className="border-0 shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Train className="w-5 h-5 text-blue-600" />
                          <span className="font-semibold">{booking.train_name}</span>
                        </div>
                        <Badge className={statusColors[booking.status]}>
                          {booking.status === 'confirmed' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                          {booking.status}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <span>{booking.origin}</span>
                        <ArrowRight className="w-4 h-4" />
                        <span>{booking.destination}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span>{booking.departure_date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span>{booking.departure_time}</span>
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t flex items-center justify-between">
                        <div>
                          <span className="text-xs text-gray-500">Coach {booking.coach}</span>
                          <span className="mx-2 text-gray-300">|</span>
                          <span className="text-xs text-gray-500">{booking.berth}</span>
                        </div>
                        <span className="font-bold text-green-600">₹{booking.fare}</span>
                      </div>

                      {booking.agent_notes && (
                        <div className="mt-3 bg-green-50 rounded-lg p-2">
                          <p className="text-xs text-green-700 flex items-start gap-1">
                            <Sparkles className="w-3 h-3 mt-0.5 flex-shrink-0" />
                            {booking.agent_notes}
                          </p>
                        </div>
                      )}

                      <div className="mt-3">
                        <span className="text-xs text-gray-400">PNR: {booking.pnr}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {!showSearch && (
              <Button 
                variant="outline"
                onClick={() => setShowSearch(true)}
                className="w-full mt-4"
              >
                + वापसी टिकट बुक करें
              </Button>
            )}
          </div>
        )}

        {/* Railway Capacity Info */}
        <Card className="border-0 shadow-sm bg-amber-50 mt-6">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-amber-600 mt-0.5" />
              <div>
                <h3 className="font-medium text-amber-900 text-sm">रेलवे क्षमता योजना</h3>
                <p className="text-xs text-amber-700 mt-1">
                  आपकी बुकिंग से पहले ही रेलवे को पता चल जाता है कि कितनी मांग है। 
                  इससे वे अतिरिक्त ट्रेनें और कोच जोड़ सकते हैं।
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}