import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Shield, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const COLORS = [
  '#F59E0B', '#EF4444', '#10B981', '#3B82F6', 
  '#8B5CF6', '#EC4899', '#06B6D4', '#F97316'
];

export default function ColorSyncDisplay({ slot, onClose }) {
  const [colorIndex, setColorIndex] = useState(0);
  const [syncCode, setSyncCode] = useState('');

  useEffect(() => {
    // Generate sync pattern based on slot code and current time
    const generateSyncCode = () => {
      const now = new Date();
      const seed = `${slot.slot_code || 'default'}-${now.getHours()}-${now.getMinutes()}-${Math.floor(now.getSeconds() / 2)}`;
      return seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % COLORS.length;
    };

    const interval = setInterval(() => {
      const newIndex = generateSyncCode();
      setColorIndex(newIndex);
      setSyncCode(`${slot.slot_code?.slice(0, 4) || 'SYNC'}-${Math.floor(Date.now() / 1000) % 1000}`);
    }, 1000);

    return () => clearInterval(interval);
  }, [slot]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: COLORS[colorIndex] }}
    >
      <motion.div
        key={colorIndex}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="text-center text-white p-8"
      >
        <div className="mb-8">
          <CheckCircle2 className="w-24 h-24 mx-auto mb-4 opacity-80" />
          <h1 className="text-4xl font-bold mb-2">VALID PASS</h1>
          <p className="text-xl opacity-80">{slot.ghat_name}</p>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-8">
          <p className="text-sm opacity-80 mb-1">Slot Time</p>
          <p className="text-3xl font-bold">{slot.slot_time_start} - {slot.slot_time_end}</p>
          <p className="text-lg mt-2">{slot.sector_gate}</p>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-8">
          <p className="text-xs opacity-80">Sync Code</p>
          <p className="font-mono text-2xl tracking-widest">{syncCode}</p>
        </div>

        <div className="flex items-center justify-center gap-2 mb-8">
          <Shield className="w-5 h-5" />
          <span className="text-sm">Govt Verified • Auto Sync Active</span>
        </div>

        <Button
          onClick={onClose}
          variant="secondary"
          className="bg-white/20 hover:bg-white/30 text-white border-0"
        >
          <X className="w-4 h-4 mr-2" />
          बंद करें
        </Button>
      </motion.div>

      {/* Animated border */}
      <motion.div
        className="absolute inset-4 border-4 border-white/30 rounded-3xl pointer-events-none"
        animate={{ 
          borderColor: ['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.6)', 'rgba(255,255,255,0.3)']
        }}
        transition={{ duration: 1, repeat: Infinity }}
      />
    </motion.div>
  );
}