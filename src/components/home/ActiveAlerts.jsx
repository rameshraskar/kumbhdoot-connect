import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { AlertTriangle, ChevronRight, Info, AlertCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ActiveAlerts({ alerts }) {
  const getSeverityStyle = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-50 border-red-200 text-red-800';
      case 'warning': return 'bg-amber-50 border-amber-200 text-amber-800';
      default: return 'bg-blue-50 border-blue-200 text-blue-800';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical': return AlertTriangle;
      case 'warning': return AlertCircle;
      default: return Info;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-4"
    >
      <Link to={createPageUrl('Alerts')}>
        <Card className={`border ${getSeverityStyle(alerts[0]?.severity)} overflow-hidden`}>
          <CardContent className="p-3">
            <div className="flex items-start gap-3">
              {React.createElement(getSeverityIcon(alerts[0]?.severity), { className: 'w-5 h-5 mt-0.5 flex-shrink-0' })}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{alerts[0]?.title}</p>
                <p className="text-xs opacity-80 truncate">{alerts[0]?.message_hindi || alerts[0]?.message}</p>
              </div>
              <ChevronRight className="w-5 h-5 opacity-50 flex-shrink-0" />
            </div>
            {alerts.length > 1 && (
              <p className="text-xs opacity-60 mt-2 text-right">+{alerts.length - 1} और सूचनाएं</p>
            )}
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}