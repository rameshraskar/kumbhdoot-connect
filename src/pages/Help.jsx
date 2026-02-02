import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { 
  HelpCircle, Phone, Search, MapPin, Users, 
  AlertTriangle, MessageCircle, FileText, ChevronRight,
  Shield, Heart, Camera, Loader2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

export default function Help() {
  const [pilgrim, setPilgrim] = useState(null);
  const [showLostFound, setShowLostFound] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [lostFoundForm, setLostFoundForm] = useState({
    type: 'lost_person',
    name: '',
    description: '',
    location: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const pilgrims = await base44.entities.Pilgrim.list();
    if (pilgrims.length > 0) setPilgrim(pilgrims[0]);
  };

  const handleLostFoundSubmit = async () => {
    setSubmitting(true);
    
    await base44.entities.LostFound.create({
      report_type: lostFoundForm.type,
      reporter_pilgrim_id: pilgrim?.id,
      person_name: lostFoundForm.name,
      person_description: lostFoundForm.description,
      last_seen_location: lostFoundForm.location,
      last_seen_sector: 'Unknown',
      last_seen_time: new Date().toISOString(),
      contact_phone: pilgrim?.phone,
      status: 'active'
    });

    setSubmitting(false);
    setShowLostFound(false);
    alert('रिपोर्ट दर्ज हो गई। जल्द ही संपर्क किया जाएगा।');
  };

  const helpOptions = [
    { 
      icon: Search, 
      label: 'खोया-पाया', 
      sublabel: 'Lost & Found',
      color: 'bg-amber-500',
      action: () => setShowLostFound(true)
    },
    { 
      icon: Phone, 
      label: 'हेल्पलाइन', 
      sublabel: '112',
      color: 'bg-red-500',
      action: () => window.location.href = 'tel:112'
    },
    { 
      icon: MapPin, 
      label: 'नज़दीकी सहायता केंद्र', 
      sublabel: 'Help Desk',
      color: 'bg-blue-500',
      page: 'Map'
    },
    { 
      icon: Heart, 
      label: 'मेडिकल इमरजेंसी', 
      sublabel: 'Medical',
      color: 'bg-green-500',
      page: 'Health'
    },
  ];

  const faqs = [
    { q: 'स्नान का समय कैसे बदलें?', a: 'Holy Dip पेज पर जाकर reschedule करें' },
    { q: 'Bihar Camp कहां है?', a: 'Map पर Bihar Camp Area देखें, ~1.5km from main ghat' },
    { q: 'खाने में diabetic option कहां मिलेगा?', a: 'Food पेज पर Diabetic filter लगाएं' },
    { q: 'Care circle को कैसे alert करें?', a: 'Emergency button दबाएं या हेल्पलाइन call करें' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pb-24">
      <div className="bg-gradient-to-r from-slate-700 to-slate-800 text-white px-4 py-6">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3">
            <HelpCircle className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">सहायता</h1>
              <p className="text-sm text-slate-300">Help & Support</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Quick Help Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {helpOptions.map((option, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              {option.page ? (
                <Link to={createPageUrl(option.page)}>
                  <Card className="border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4 text-center">
                      <div className={`w-12 h-12 ${option.color} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                        <option.icon className="w-6 h-6 text-white" />
                      </div>
                      <p className="font-medium text-sm">{option.label}</p>
                      <p className="text-xs text-gray-500">{option.sublabel}</p>
                    </CardContent>
                  </Card>
                </Link>
              ) : (
                <Card 
                  className="border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                  onClick={option.action}
                >
                  <CardContent className="p-4 text-center">
                    <div className={`w-12 h-12 ${option.color} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                      <option.icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="font-medium text-sm">{option.label}</p>
                    <p className="text-xs text-gray-500">{option.sublabel}</p>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          ))}
        </div>

        {/* Lost & Found Modal */}
        {showLostFound && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4"
            onClick={() => setShowLostFound(false)}
          >
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-lg"
            >
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Search className="w-5 h-5 text-amber-500" />
                    खोया-पाया रिपोर्ट
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Button
                      variant={lostFoundForm.type === 'lost_person' ? 'default' : 'outline'}
                      className={lostFoundForm.type === 'lost_person' ? 'bg-red-500' : ''}
                      onClick={() => setLostFoundForm(p => ({...p, type: 'lost_person'}))}
                    >
                      व्यक्ति खोया
                    </Button>
                    <Button
                      variant={lostFoundForm.type === 'found_person' ? 'default' : 'outline'}
                      className={lostFoundForm.type === 'found_person' ? 'bg-green-500' : ''}
                      onClick={() => setLostFoundForm(p => ({...p, type: 'found_person'}))}
                    >
                      व्यक्ति मिला
                    </Button>
                    <Button
                      variant={lostFoundForm.type === 'lost_item' ? 'default' : 'outline'}
                      onClick={() => setLostFoundForm(p => ({...p, type: 'lost_item'}))}
                    >
                      सामान
                    </Button>
                  </div>

                  <Input
                    placeholder="नाम / पहचान"
                    value={lostFoundForm.name}
                    onChange={e => setLostFoundForm(p => ({...p, name: e.target.value}))}
                  />

                  <Textarea
                    placeholder="विवरण - कपड़े, उम्र, विशेष पहचान..."
                    value={lostFoundForm.description}
                    onChange={e => setLostFoundForm(p => ({...p, description: e.target.value}))}
                  />

                  <Input
                    placeholder="आखिरी बार कहां देखा?"
                    value={lostFoundForm.location}
                    onChange={e => setLostFoundForm(p => ({...p, location: e.target.value}))}
                  />

                  <Button 
                    className="w-full bg-amber-500 hover:bg-amber-600"
                    onClick={handleLostFoundSubmit}
                    disabled={submitting}
                  >
                    {submitting ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 mr-2" />
                    )}
                    रिपोर्ट दर्ज करें
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}

        {/* Emergency Contacts */}
        <Card className="border-0 shadow-sm mb-6">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Phone className="w-5 h-5 text-red-500" />
              आपातकालीन नंबर
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <a href="tel:112" className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <span className="font-medium">Emergency: 112</span>
                <Phone className="w-5 h-5 text-red-500" />
              </a>
              <a href="tel:108" className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="font-medium">Ambulance: 108</span>
                <Phone className="w-5 h-5 text-green-500" />
              </a>
              <a href="tel:1800123456" className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Kumbh Helpline: 1800-XXX-XXX</span>
                <Phone className="w-5 h-5 text-blue-500" />
              </a>
            </div>
          </CardContent>
        </Card>

        {/* Care Circle */}
        {pilgrim?.emergency_contacts?.length > 0 && (
          <Card className="border-0 shadow-sm mb-6">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-500" />
                आपका Care Circle
              </CardTitle>
            </CardHeader>
            <CardContent>
              {pilgrim.emergency_contacts.map((contact, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <div>
                    <p className="font-medium">{contact.name}</p>
                    <p className="text-sm text-gray-500">{contact.relation}</p>
                  </div>
                  <a href={`tel:${contact.phone}`}>
                    <Button size="sm" variant="outline">
                      <Phone className="w-4 h-4" />
                    </Button>
                  </a>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* FAQs */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">अक्सर पूछे जाने वाले प्रश्न</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                  <p className="font-medium text-sm">{faq.q}</p>
                  <p className="text-sm text-gray-600 mt-1">{faq.a}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}