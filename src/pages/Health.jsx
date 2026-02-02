import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { 
  Heart, AlertCircle, Pill, Droplet, Activity, 
  Phone, MapPin, Clock, CheckCircle2, Thermometer
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

export default function Health() {
  const [pilgrim, setPilgrim] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const pilgrims = await base44.entities.Pilgrim.list();
    if (pilgrims.length > 0) setPilgrim(pilgrims[0]);
  };

  const healthTips = [
    { icon: Droplet, tip: 'हर 30 मिनट में पानी पिएं', color: 'text-blue-500' },
    { icon: Thermometer, tip: 'धूप में टोपी/छाता रखें', color: 'text-amber-500' },
    { icon: Pill, tip: 'अपनी दवाइयां साथ रखें', color: 'text-red-500' },
    { icon: Activity, tip: 'थकान लगे तो आराम करें', color: 'text-green-500' },
  ];

  const emergencyContacts = [
    { name: 'Emergency Helpline', number: '112', type: 'emergency' },
    { name: 'Kumbh Medical', number: '1800-XXX-XXXX', type: 'medical' },
    { name: 'Bihar Camp Medical', number: '1800-XXX-YYYY', type: 'camp' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white pb-24">
      <div className="bg-gradient-to-r from-red-500 to-rose-500 text-white px-4 py-6">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3">
            <Heart className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">स्वास्थ्य</h1>
              <p className="text-sm text-red-100">Health & Wellness</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Health Profile */}
        {pilgrim && pilgrim.health_profile && (
          <Card className="border-0 shadow-sm mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="w-5 h-5 text-red-500" />
                आपकी स्वास्थ्य जानकारी
              </CardTitle>
            </CardHeader>
            <CardContent>
              {pilgrim.health_profile.conditions?.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm text-gray-500 mb-2">स्वास्थ्य स्थितियां</p>
                  <div className="flex flex-wrap gap-2">
                    {pilgrim.health_profile.conditions.map(condition => (
                      <Badge key={condition} className="bg-red-100 text-red-700 border-0">
                        {condition}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {pilgrim.health_profile.dietary_restrictions?.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm text-gray-500 mb-2">आहार प्रतिबंध</p>
                  <div className="flex flex-wrap gap-2">
                    {pilgrim.health_profile.dietary_restrictions.map(diet => (
                      <Badge key={diet} variant="outline" className="text-green-700 border-green-200">
                        {diet}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="text-sm text-gray-500 mb-2">चलने-फिरने की क्षमता</p>
                <Badge className={`${
                  pilgrim.health_profile.mobility_level === 'full' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-amber-100 text-amber-700'
                } border-0`}>
                  {pilgrim.health_profile.mobility_level === 'full' ? 'पूर्ण' : 
                   pilgrim.health_profile.mobility_level === 'limited' ? 'सीमित' : 'व्हीलचेयर'}
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Health Tips */}
        <Card className="border-0 shadow-sm mb-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">आज के स्वास्थ्य टिप्स</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {healthTips.map((tip, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                >
                  <tip.icon className={`w-5 h-5 ${tip.color}`} />
                  <span className="text-sm">{tip.tip}</span>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Hydration Reminder */}
        <Card className="border-0 shadow-sm bg-blue-50 mb-4">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Droplet className="w-5 h-5 text-blue-500" />
                <span className="font-medium text-blue-900">पानी याद रखें</span>
              </div>
              <Badge className="bg-blue-500 text-white">5/8 गिलास</Badge>
            </div>
            <Progress value={62} className="h-2" />
            <p className="text-xs text-blue-700 mt-2">अगला: 15 मिनट में पानी पिएं</p>
          </CardContent>
        </Card>

        {/* Pre-diabetic Alert */}
        {pilgrim?.health_profile?.conditions?.includes('Pre-diabetic') && (
          <Card className="border-0 shadow-sm bg-amber-50 border-amber-200 mb-4">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-amber-900">Pre-diabetic Advisory</h3>
                  <ul className="text-sm text-amber-800 mt-2 space-y-1">
                    <li>• मीठा कम खाएं</li>
                    <li>• नियमित भोजन करें</li>
                    <li>• ORS और पानी पीते रहें</li>
                    <li>• चक्कर आए तो तुरंत बैठें</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Nearby Medical */}
        <Card className="border-0 shadow-sm mb-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <MapPin className="w-5 h-5 text-red-500" />
              नज़दीकी मेडिकल
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Medical Booth - Sector A</p>
                  <p className="text-sm text-gray-500">200m • Open 24x7</p>
                </div>
                <Button size="sm" variant="outline">
                  <MapPin className="w-4 h-4 mr-1" />
                  रास्ता
                </Button>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Bihar Camp Medical</p>
                  <p className="text-sm text-gray-500">500m • 6 AM - 10 PM</p>
                </div>
                <Button size="sm" variant="outline">
                  <MapPin className="w-4 h-4 mr-1" />
                  रास्ता
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Contacts */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Phone className="w-5 h-5 text-red-500" />
              आपातकालीन नंबर
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {emergencyContacts.map((contact, idx) => (
                <a 
                  key={idx}
                  href={`tel:${contact.number}`}
                  className="flex items-center justify-between p-3 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                >
                  <div>
                    <p className="font-medium text-red-900">{contact.name}</p>
                    <p className="text-sm text-red-700">{contact.number}</p>
                  </div>
                  <Phone className="w-5 h-5 text-red-500" />
                </a>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}