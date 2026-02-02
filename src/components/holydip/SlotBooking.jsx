import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Droplets, Calendar, Clock, MapPin, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const GHATS = [
  { name: 'Ramkund Ghat', sector: 'Sector A' },
  { name: 'Tapovan Ghat', sector: 'Sector B' },
  { name: 'Kushavart Tirtha', sector: 'Sector C' },
  { name: 'Trimbakeshwar Ghat', sector: 'Sector D' }
];

const TIME_SLOTS = [
  '04:00 - 04:30', '04:30 - 05:00', '05:00 - 05:30', '05:30 - 06:00',
  '06:00 - 06:30', '06:30 - 07:00', '07:00 - 07:30', '07:30 - 08:00'
];

export default function SlotBooking({ pilgrim, onBook, onClose }) {
  const [booking, setBooking] = useState(false);
  const [form, setForm] = useState({
    date: '',
    ghat: '',
    time: ''
  });

  const handleBook = async () => {
    setBooking(true);
    
    // Simulate govt agent processing
    await new Promise(r => setTimeout(r, 2000));
    
    const selectedGhat = GHATS.find(g => g.name === form.ghat);
    const [start, end] = form.time.split(' - ');
    
    const slotData = {
      pilgrim_id: pilgrim?.id,
      slot_date: form.date,
      slot_time_start: start,
      slot_time_end: end,
      ghat_name: form.ghat,
      sector_gate: `${selectedGhat?.sector} Gate 3`,
      slot_code: `SL${Date.now().toString(36).toUpperCase()}`,
      status: 'scheduled',
      special_assistance: pilgrim?.health_profile?.mobility_level !== 'full'
    };
    
    onBook(slotData);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-lg"
      >
        <Card className="border-0 shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-amber-500" />
              स्नान स्लॉट बुक करें
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div>
              <Label className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                तारीख चुनें
              </Label>
              <Input 
                type="date"
                value={form.date}
                onChange={(e) => setForm(p => ({...p, date: e.target.value}))}
                className="mt-1"
              />
            </div>

            <div>
              <Label className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                घाट चुनें
              </Label>
              <Select value={form.ghat} onValueChange={(v) => setForm(p => ({...p, ghat: v}))}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="घाट चुनें" />
                </SelectTrigger>
                <SelectContent>
                  {GHATS.map(ghat => (
                    <SelectItem key={ghat.name} value={ghat.name}>
                      {ghat.name} ({ghat.sector})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-400" />
                समय स्लॉट
              </Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {TIME_SLOTS.map(slot => (
                  <Button
                    key={slot}
                    variant={form.time === slot ? 'default' : 'outline'}
                    className={form.time === slot ? 'bg-amber-500 hover:bg-amber-600' : ''}
                    onClick={() => setForm(p => ({...p, time: slot}))}
                  >
                    {slot}
                  </Button>
                ))}
              </div>
            </div>

            {pilgrim?.health_profile?.mobility_level !== 'full' && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
                🦽 आपकी mobility needs के अनुसार विशेष सहायता उपलब्ध होगी
              </div>
            )}

            <Button 
              onClick={handleBook}
              disabled={booking || !form.date || !form.ghat || !form.time}
              className="w-full bg-amber-500 hover:bg-amber-600"
            >
              {booking ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Govt Agent से स्लॉट मिल रहा है...
                </>
              ) : (
                'स्लॉट बुक करें'
              )}
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}