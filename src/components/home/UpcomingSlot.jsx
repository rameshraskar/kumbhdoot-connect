import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { Droplets, Clock, MapPin, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

export default function UpcomingSlot({ slot }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <Link to={createPageUrl('HolyDip')}>
        <Card className="border-0 shadow-sm bg-gradient-to-r from-amber-500 to-orange-500 text-white mb-4 overflow-hidden relative">
          <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <CardContent className="p-4 relative">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Droplets className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-white/80">आगामी स्नान स्लॉट</p>
                  <p className="font-bold text-lg">{slot.ghat_name}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 opacity-70" />
            </div>
            
            <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/20">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 opacity-70" />
                <span className="text-sm">{slot.slot_time_start} - {slot.slot_time_end}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 opacity-70" />
                <span className="text-sm">{slot.sector_gate}</span>
              </div>
            </div>
            
            {slot.slot_date && (
              <Badge className="mt-2 bg-white/20 text-white border-0">
                {format(new Date(slot.slot_date), 'dd MMM yyyy')}
              </Badge>
            )}
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}