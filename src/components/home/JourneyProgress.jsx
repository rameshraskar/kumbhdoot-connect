import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Train, Home, Droplets, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function JourneyProgress({ pilgrim }) {
  const stages = [
    { id: 'registered', label: 'पंजीकरण', icon: CheckCircle2 },
    { id: 'travel', label: 'यात्रा', icon: Train },
    { id: 'housing', label: 'आवास', icon: Home },
    { id: 'dip', label: 'स्नान', icon: Droplets },
  ];

  const getCurrentStage = () => {
    if (pilgrim.registration_status === 'completed') return 4;
    if (pilgrim.registration_status === 'active') return 3;
    if (pilgrim.registration_status === 'approved') return 1;
    return 0;
  };

  const currentStage = getCurrentStage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <Card className="border-0 shadow-sm bg-white mb-4">
        <CardContent className="p-4">
          <h3 className="text-sm font-medium text-gray-600 mb-3">यात्रा प्रगति</h3>
          <div className="flex items-center justify-between">
            {stages.map((stage, idx) => (
              <React.Fragment key={stage.id}>
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    idx < currentStage 
                      ? 'bg-green-500 text-white' 
                      : idx === currentStage 
                        ? 'bg-orange-500 text-white animate-pulse' 
                        : 'bg-gray-100 text-gray-400'
                  }`}>
                    <stage.icon className="w-5 h-5" />
                  </div>
                  <span className={`text-xs mt-1 ${idx <= currentStage ? 'text-gray-700' : 'text-gray-400'}`}>
                    {stage.label}
                  </span>
                </div>
                {idx < stages.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-1 ${idx < currentStage ? 'bg-green-500' : 'bg-gray-200'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}