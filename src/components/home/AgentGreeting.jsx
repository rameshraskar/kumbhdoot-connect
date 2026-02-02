import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function AgentGreeting({ pilgrim }) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'सुप्रभात';
    if (hour < 17) return 'नमस्ते';
    return 'शुभ संध्या';
  };

  const firstName = pilgrim.full_name?.split(' ')[0] || 'यात्री';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/10 backdrop-blur-sm rounded-2xl p-4"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-2xl font-bold mb-1">{getGreeting()}, {firstName} जी</p>
          <p className="text-sm text-orange-100 flex items-center gap-1">
            <Shield className="w-4 h-4" />
            {pilgrim.origin_city}, {pilgrim.origin_state}
          </p>
        </div>
        {pilgrim.registration_status === 'approved' && (
          <Badge className="bg-green-500/20 text-green-100 border-green-400/30">
            <Sparkles className="w-3 h-3 mr-1" />
            पंजीकृत
          </Badge>
        )}
      </div>
      
      {pilgrim.kumbh_registration_id && (
        <div className="mt-3 pt-3 border-t border-white/20">
          <p className="text-xs text-orange-200">डिजिटल वीज़ा ID</p>
          <p className="font-mono text-sm">{pilgrim.kumbh_registration_id}</p>
        </div>
      )}
    </motion.div>
  );
}