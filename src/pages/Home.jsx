import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, Train, Home as HomeIcon, Calendar, Users, Bell, 
  Droplets, ShoppingBag, Heart, AlertTriangle, Mic, Phone,
  ChevronRight, Sparkles, Shield
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import AgentGreeting from '@/components/home/AgentGreeting';
import QuickActions from '@/components/home/QuickActions';
import ActiveAlerts from '@/components/home/ActiveAlerts';
import JourneyProgress from '@/components/home/JourneyProgress';
import UpcomingSlot from '@/components/home/UpcomingSlot';

export default function Home() {
  const [pilgrim, setPilgrim] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [dipSlot, setDipSlot] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [pilgrims, alertsData, slots] = await Promise.all([
        base44.entities.Pilgrim.list(),
        base44.entities.Alert.filter({ is_active: true }),
        base44.entities.HolyDipSlot.list()
      ]);
      
      if (pilgrims.length > 0) setPilgrim(pilgrims[0]);
      setAlerts(alertsData.filter(a => a.severity === 'critical' || a.severity === 'warning').slice(0, 3));
      if (slots.length > 0) setDipSlot(slots[0]);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-white">
      {/* Header with Kumbh branding */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 text-white px-4 py-6 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
        </div>
        
        <div className="relative z-10 max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Droplets className="w-8 h-8" />
              <div>
                <h1 className="text-xl font-bold">कुंभ मेला 2027</h1>
                <p className="text-xs text-orange-100">नासिक • AI सहायक</p>
              </div>
            </div>
            <Link to={createPageUrl('Alerts')}>
              <Button size="icon" variant="ghost" className="text-white hover:bg-white/20 relative">
                <Bell className="w-5 h-5" />
                {alerts.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center">
                    {alerts.length}
                  </span>
                )}
              </Button>
            </Link>
          </div>

          {pilgrim ? (
            <AgentGreeting pilgrim={pilgrim} />
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-4"
            >
              <p className="text-lg mb-2">🙏 नमस्ते! मैं आपका कुंभ सहायक हूं</p>
              <p className="text-sm text-orange-100">अपनी यात्रा शुरू करने के लिए पंजीकरण करें</p>
              <Link to={createPageUrl('Registration')}>
                <Button className="mt-3 bg-white text-orange-600 hover:bg-orange-50">
                  पंजीकरण करें <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </motion.div>
          )}
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-lg mx-auto px-4 -mt-12 relative z-20 pb-24">
        {/* Active Alerts */}
        {alerts.length > 0 && (
          <ActiveAlerts alerts={alerts} />
        )}

        {/* Journey Progress */}
        {pilgrim && (
          <JourneyProgress pilgrim={pilgrim} />
        )}

        {/* Upcoming Dip Slot */}
        {dipSlot && (
          <UpcomingSlot slot={dipSlot} />
        )}

        {/* Quick Actions Grid */}
        <QuickActions pilgrim={pilgrim} />

        {/* Voice Assistant Button */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          className="fixed bottom-24 right-4"
        >
          <Link to={createPageUrl('VoiceAssistant')}>
            <Button 
              size="lg" 
              className="h-16 w-16 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              <Mic className="w-7 h-7" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}