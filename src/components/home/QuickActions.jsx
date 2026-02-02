import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { 
  Train, Home as HomeIcon, Calendar, Users, 
  Droplets, ShoppingBag, Heart, MapPin, Search,
  Utensils, Music, HelpCircle
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const actions = [
  { icon: Train, label: 'यात्रा', sublabel: 'Train Booking', page: 'Travel', color: 'bg-blue-500' },
  { icon: HomeIcon, label: 'आवास', sublabel: 'Housing', page: 'Housing', color: 'bg-emerald-500' },
  { icon: Droplets, label: 'स्नान', sublabel: 'Holy Dip', page: 'HolyDip', color: 'bg-amber-500' },
  { icon: Users, label: 'समूह', sublabel: 'Co-travellers', page: 'CoTravellers', color: 'bg-purple-500' },
  { icon: ShoppingBag, label: 'दुकानें', sublabel: 'Vendors', page: 'Vendors', color: 'bg-pink-500' },
  { icon: Utensils, label: 'भोजन', sublabel: 'Food', page: 'Food', color: 'bg-orange-500' },
  { icon: Music, label: 'कार्यक्रम', sublabel: 'Events', page: 'Events', color: 'bg-indigo-500' },
  { icon: MapPin, label: 'नक्शा', sublabel: 'Map', page: 'Map', color: 'bg-teal-500' },
  { icon: Heart, label: 'स्वास्थ्य', sublabel: 'Health', page: 'Health', color: 'bg-red-500' },
  { icon: HelpCircle, label: 'मदद', sublabel: 'Help', page: 'Help', color: 'bg-slate-500' },
];

export default function QuickActions({ pilgrim }) {
  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-3 px-1">सेवाएं</h2>
      <div className="grid grid-cols-5 gap-3">
        {actions.map((action, idx) => (
          <motion.div
            key={action.page}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Link to={createPageUrl(action.page)}>
              <Card className="border-0 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 bg-white">
                <CardContent className="p-3 flex flex-col items-center text-center">
                  <div className={`w-10 h-10 rounded-xl ${action.color} flex items-center justify-center mb-2`}>
                    <action.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs font-medium text-gray-700">{action.label}</span>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}