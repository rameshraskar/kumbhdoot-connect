import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mic, MicOff, Volume2, Loader2, ArrowLeft,
  Droplets, Train, Home, Users, ShoppingBag, Heart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const QUICK_COMMANDS = [
  { text: 'मुझे स्नान का समय बताओ', icon: Droplets, page: 'HolyDip' },
  { text: 'ट्रेन टिकट बुक करो', icon: Train, page: 'Travel' },
  { text: 'नज़दीकी दवाई की दुकान', icon: ShoppingBag, page: 'Vendors' },
  { text: 'Bihar Camp कैसे जाऊं', icon: Home, page: 'Map' },
  { text: 'मेरा समूह दिखाओ', icon: Users, page: 'CoTravellers' },
  { text: 'डॉक्टर चाहिए', icon: Heart, page: 'Health' },
];

export default function VoiceAssistant() {
  const navigate = useNavigate();
  const [isListening, setIsListening] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');

  const handleQuickCommand = async (command) => {
    setTranscript(command.text);
    setProcessing(true);
    
    await new Promise(r => setTimeout(r, 1500));
    
    setResponse(`"${command.text}" के लिए आपको यहां जाना होगा...`);
    setProcessing(false);
    
    setTimeout(() => {
      navigate(createPageUrl(command.page));
    }, 1500);
  };

  const toggleListening = () => {
    if (isListening) {
      setIsListening(false);
    } else {
      setIsListening(true);
      setTranscript('');
      setResponse('');
      
      // Simulate listening
      setTimeout(() => {
        setTranscript('मुझे पानी चाहिए...');
        setIsListening(false);
        setProcessing(true);
        
        setTimeout(() => {
          setResponse('नज़दीकी पानी का स्टेशन Gate 3 पर है, 50 मीटर दूर। मैं आपको रास्ता दिखाता हूं।');
          setProcessing(false);
        }, 2000);
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center justify-between">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => navigate(createPageUrl('Home'))}
          className="text-white hover:bg-white/10"
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-lg font-medium">AI सहायक</h1>
        <div className="w-10" />
      </div>

      <div className="max-w-lg mx-auto px-4 py-6 flex flex-col min-h-[calc(100vh-80px)]">
        {/* Response Area */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {transcript && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center mb-8"
              >
                <p className="text-sm text-slate-400 mb-2">आपने कहा:</p>
                <p className="text-xl font-medium">"{transcript}"</p>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {processing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 text-slate-300"
              >
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>समझ रहा हूं...</span>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {response && !processing && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-sm text-center"
              >
                <Volume2 className="w-8 h-8 mx-auto mb-3 text-orange-400" />
                <p className="text-lg">{response}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {!transcript && !processing && !response && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <p className="text-slate-400 mb-2">बोलकर पूछें या नीचे से चुनें</p>
              <p className="text-2xl font-medium">मैं आपकी कैसे मदद करूं?</p>
            </motion.div>
          )}
        </div>

        {/* Mic Button */}
        <div className="flex justify-center mb-8">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={toggleListening}
            className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
              isListening 
                ? 'bg-red-500 animate-pulse' 
                : 'bg-gradient-to-r from-orange-500 to-amber-500'
            }`}
          >
            {isListening ? (
              <MicOff className="w-10 h-10" />
            ) : (
              <Mic className="w-10 h-10" />
            )}
          </motion.button>
        </div>

        {/* Listening Animation */}
        {isListening && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center gap-1 mb-8"
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1 bg-orange-400 rounded-full"
                animate={{
                  height: [20, 40, 20],
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              />
            ))}
          </motion.div>
        )}

        {/* Quick Commands */}
        {!isListening && !processing && (
          <div>
            <p className="text-sm text-slate-400 mb-3 text-center">जल्दी पूछें:</p>
            <div className="grid grid-cols-2 gap-2">
              {QUICK_COMMANDS.map((cmd, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card 
                    className="bg-white/5 border-white/10 cursor-pointer hover:bg-white/10 transition-colors"
                    onClick={() => handleQuickCommand(cmd)}
                  >
                    <CardContent className="p-3 flex items-center gap-2">
                      <cmd.icon className="w-4 h-4 text-orange-400 flex-shrink-0" />
                      <span className="text-sm text-white/90 truncate">{cmd.text}</span>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}