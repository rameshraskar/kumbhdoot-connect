import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Droplets, Calendar, Clock, MapPin, QrCode, 
  CheckCircle2, Sparkles, Shield, AlertTriangle, RefreshCw
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import ColorSyncDisplay from '@/components/holydip/ColorSyncDisplay';
import SlotBooking from '@/components/holydip/SlotBooking';

export default function HolyDip() {
  const [pilgrim, setPilgrim] = useState(null);
  const [slot, setSlot] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [showColorSync, setShowColorSync] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [pilgrims, slots] = await Promise.all([
      base44.entities.Pilgrim.list(),
      base44.entities.HolyDipSlot.list()
    ]);
    if (pilgrims.length > 0) setPilgrim(pilgrims[0]);
    if (slots.length > 0) setSlot(slots[0]);
  };

  const handleSlotBooked = async (slotData) => {
    await base44.entities.HolyDipSlot.create(slotData);
    await loadData();
    setShowBooking(false);
  };

  const statusColors = {
    scheduled: 'bg-blue-100 text-blue-700 border-blue-200',
    checked_in: 'bg-green-100 text-green-700 border-green-200',
    completed: 'bg-gray-100 text-gray-700 border-gray-200',
    missed: 'bg-red-100 text-red-700 border-red-200'
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-6">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3">
            <Droplets className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">पवित्र स्नान</h1>
              <p className="text-sm text-amber-100">Holy Dip Scheduling</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Color Sync Modal */}
        <AnimatePresence>
          {showColorSync && slot && (
            <ColorSyncDisplay 
              slot={slot} 
              onClose={() => setShowColorSync(false)} 
            />
          )}
        </AnimatePresence>

        {/* Booking Modal */}
        <AnimatePresence>
          {showBooking && (
            <SlotBooking 
              pilgrim={pilgrim}
              onBook={handleSlotBooked}
              onClose={() => setShowBooking(false)}
            />
          )}
        </AnimatePresence>

        {/* Current Slot */}
        {slot ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-4 text-white">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-lg">आपका स्नान स्लॉट</h2>
                  <Badge className={`${statusColors[slot.status]} border`}>
                    {slot.status === 'scheduled' ? 'निर्धारित' : slot.status}
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-4">
                <div className="text-center mb-4">
                  <p className="text-3xl font-bold text-amber-600">{slot.ghat_name}</p>
                  <p className="text-gray-500">{slot.sector_gate}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-amber-50 rounded-xl p-3 text-center">
                    <Calendar className="w-5 h-5 mx-auto text-amber-600 mb-1" />
                    <p className="text-sm text-gray-600">तारीख</p>
                    <p className="font-semibold">{slot.slot_date ? format(new Date(slot.slot_date), 'dd MMM') : '-'}</p>
                  </div>
                  <div className="bg-amber-50 rounded-xl p-3 text-center">
                    <Clock className="w-5 h-5 mx-auto text-amber-600 mb-1" />
                    <p className="text-sm text-gray-600">समय</p>
                    <p className="font-semibold">{slot.slot_time_start} - {slot.slot_time_end}</p>
                  </div>
                </div>

                {/* Color Sync Button */}
                <Button 
                  onClick={() => setShowColorSync(true)}
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 h-14 text-lg"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-white/30 animate-pulse" />
                    <span>Color Sync Pass दिखाएं</span>
                  </div>
                </Button>

                <p className="text-xs text-center text-gray-500 mt-2">
                  चेकपॉइंट पर यह बटन दबाएं
                </p>
              </CardContent>
            </Card>

            {/* How it works */}
            <Card className="border-0 shadow-sm mt-4 bg-blue-50">
              <CardContent className="p-4">
                <h3 className="font-medium text-blue-900 mb-2 flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Color Sync कैसे काम करता है?
                </h3>
                <ul className="text-sm text-blue-800 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500">•</span>
                    चेकपॉइंट पर सभी यात्री अपना फोन ऊपर उठाते हैं
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500">•</span>
                    वैध स्लॉट वाले फोन एक साथ रंग बदलते हैं
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500">•</span>
                    पुलिस आसानी से देख सकती है कौन sync में है
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500">•</span>
                    हर फोन स्कैन करने की जरूरत नहीं!
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Droplets className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">स्नान स्लॉट बुक करें</h3>
                <p className="text-gray-600 text-sm mb-4">
                  सरकारी शेड्यूलिंग एजेंट लगातार स्लॉट अपडेट करता है। 
                  अभी अपना स्लॉट बुक करें।
                </p>
                <Button 
                  onClick={() => setShowBooking(true)}
                  className="bg-amber-500 hover:bg-amber-600"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  स्लॉट बुक करें
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Schedule Info */}
        <Card className="border-0 shadow-sm mt-4">
          <CardContent className="p-4">
            <h3 className="font-medium mb-3 flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-orange-500" />
              शेड्यूलिंग एजेंट
            </h3>
            <p className="text-sm text-gray-600">
              सरकारी AI एजेंट लगातार मॉनिटर करता है:
            </p>
            <div className="grid grid-cols-2 gap-2 mt-3">
              <div className="bg-gray-50 rounded-lg p-2 text-xs text-center">
                <span className="block font-medium">भीड़ घनत्व</span>
                <span className="text-gray-500">Crowd Density</span>
              </div>
              <div className="bg-gray-50 rounded-lg p-2 text-xs text-center">
                <span className="block font-medium">मौसम</span>
                <span className="text-gray-500">Weather</span>
              </div>
              <div className="bg-gray-50 rounded-lg p-2 text-xs text-center">
                <span className="block font-medium">नदी स्थिति</span>
                <span className="text-gray-500">River Conditions</span>
              </div>
              <div className="bg-gray-50 rounded-lg p-2 text-xs text-center">
                <span className="block font-medium">आपातकाल</span>
                <span className="text-gray-500">Emergencies</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}