import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { 
  Bell, AlertTriangle, Info, AlertCircle, MapPin, 
  Clock, Shield, Route, Droplet, Cloud, Users, Radio
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

const MOCK_ALERTS = [
  {
    id: 1,
    alert_type: 'path_closure',
    title: 'Ramkund Gate 2 बंद',
    message: 'Heavy crowd due to special aarti. Use Gate 3 instead.',
    message_hindi: 'विशेष आरती के कारण भीड़। कृपया Gate 3 का उपयोग करें।',
    severity: 'warning',
    affected_sectors: ['Sector A'],
    valid_from: new Date().toISOString(),
    valid_until: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    action_required: 'Use alternate route',
    alternative_route: 'Via Tapovan Road → Gate 3',
    source: 'crowd_management',
    is_active: true
  },
  {
    id: 2,
    alert_type: 'health_advisory',
    title: 'Heat Advisory',
    message: 'Temperature expected to reach 38°C. Stay hydrated.',
    message_hindi: 'तापमान 38°C तक पहुंचने की संभावना। पानी पीते रहें।',
    severity: 'warning',
    affected_sectors: ['All Sectors'],
    valid_from: new Date().toISOString(),
    valid_until: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(),
    action_required: 'Drink water, take ORS if needed',
    source: 'health_authority',
    is_active: true
  },
  {
    id: 3,
    alert_type: 'water_quality',
    title: 'Water Point Advisory',
    message: 'Avoid water point near Gate 5. Use official water stations.',
    message_hindi: 'Gate 5 के पास वाला पानी पीने से बचें। सरकारी पानी स्टेशन का उपयोग करें।',
    severity: 'critical',
    affected_sectors: ['Sector B'],
    valid_from: new Date().toISOString(),
    valid_until: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    action_required: 'Use official water stations only',
    source: 'health_authority',
    is_active: true
  },
  {
    id: 4,
    alert_type: 'event',
    title: 'भजन संध्या आज शाम',
    message: 'Special bhajan at Bihar Camp, 7 PM. All welcome.',
    message_hindi: 'बिहार शिविर में विशेष भजन संध्या, शाम 7 बजे।',
    severity: 'info',
    affected_sectors: ['Bihar Camp'],
    valid_from: new Date().toISOString(),
    source: 'kumbh_authority',
    is_active: true
  }
];

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    const data = await base44.entities.Alert.filter({ is_active: true });
    setAlerts(data.length > 0 ? data : MOCK_ALERTS);
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'path_closure': return Route;
      case 'health_advisory': return AlertCircle;
      case 'water_quality': return Droplet;
      case 'weather': return Cloud;
      case 'crowd_density': return Users;
      case 'emergency': return AlertTriangle;
      case 'event': return Radio;
      default: return Info;
    }
  };

  const getSeverityStyle = (severity) => {
    switch (severity) {
      case 'critical': return { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800', icon: 'text-red-500' };
      case 'warning': return { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800', icon: 'text-amber-500' };
      default: return { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', icon: 'text-blue-500' };
    }
  };

  const getSourceLabel = (source) => {
    switch (source) {
      case 'police': return 'पुलिस';
      case 'health_authority': return 'स्वास्थ्य विभाग';
      case 'kumbh_authority': return 'कुंभ प्राधिकरण';
      case 'weather_service': return 'मौसम विभाग';
      case 'crowd_management': return 'भीड़ प्रबंधन';
      default: return source;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white pb-24">
      <div className="bg-gradient-to-r from-red-600 to-rose-600 text-white px-4 py-6">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3">
            <Bell className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">सूचनाएं</h1>
              <p className="text-sm text-red-100">Real-time Govt Broadcasts</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Broadcast Info */}
        <Card className="border-0 shadow-sm bg-slate-50 mb-4">
          <CardContent className="p-3">
            <div className="flex items-center gap-2 text-slate-700 text-sm">
              <Shield className="w-4 h-4" />
              <span>केवल आपके sector की सूचनाएं। कोई spam नहीं।</span>
            </div>
          </CardContent>
        </Card>

        {/* Alerts List */}
        <div className="space-y-3">
          {alerts.map((alert, idx) => {
            const Icon = getAlertIcon(alert.alert_type);
            const style = getSeverityStyle(alert.severity);
            
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card className={`border ${style.border} ${style.bg}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0 ${style.icon}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-1">
                          <h3 className={`font-semibold ${style.text}`}>{alert.title}</h3>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${style.border} ${style.text}`}
                          >
                            {alert.severity === 'critical' ? 'गंभीर' : alert.severity === 'warning' ? 'चेतावनी' : 'सूचना'}
                          </Badge>
                        </div>
                        
                        <p className={`text-sm ${style.text} opacity-90`}>
                          {alert.message_hindi || alert.message}
                        </p>

                        {alert.affected_sectors && (
                          <div className="flex items-center gap-1 mt-2 text-xs text-gray-600">
                            <MapPin className="w-3 h-3" />
                            <span>{alert.affected_sectors.join(', ')}</span>
                          </div>
                        )}

                        {alert.action_required && (
                          <div className={`mt-2 p-2 rounded-lg bg-white/50 ${style.text}`}>
                            <p className="text-xs font-medium">कार्रवाई:</p>
                            <p className="text-sm">{alert.action_required}</p>
                            {alert.alternative_route && (
                              <p className="text-xs mt-1 flex items-center gap-1">
                                <Route className="w-3 h-3" />
                                {alert.alternative_route}
                              </p>
                            )}
                          </div>
                        )}

                        <div className="flex items-center justify-between mt-3 pt-2 border-t border-black/5">
                          <span className="text-xs text-gray-500">
                            {getSourceLabel(alert.source)}
                          </span>
                          {alert.valid_until && (
                            <span className="text-xs text-gray-500 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {format(new Date(alert.valid_until), 'h:mm a')} तक
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {alerts.length === 0 && (
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <Bell className="w-12 h-12 mx-auto text-gray-300 mb-3" />
              <p className="text-gray-500">कोई नई सूचना नहीं</p>
              <p className="text-sm text-gray-400 mt-1">सब कुछ ठीक है!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}