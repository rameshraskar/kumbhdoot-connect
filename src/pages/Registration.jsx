import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Phone, MapPin, Heart, Calendar, Shield, 
  ChevronRight, ChevronLeft, Check, Droplets, Loader2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';

const STATES = ['Bihar', 'Uttar Pradesh', 'Madhya Pradesh', 'Maharashtra', 'Rajasthan', 'Gujarat', 'West Bengal', 'Other'];
const HEALTH_CONDITIONS = ['Diabetes', 'Pre-diabetic', 'Heart condition', 'Mobility issues', 'Asthma', 'None'];
const DIETARY = ['Vegetarian', 'Satvik only', 'No onion/garlic', 'Diabetic-friendly', 'No restrictions'];
const LANGUAGES = ['Hindi', 'Bhojpuri', 'Marathi', 'English'];

export default function Registration() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    full_name: '',
    age: '',
    gender: 'female',
    phone: '',
    origin_city: '',
    origin_state: 'Bihar',
    preferred_language: 'hindi',
    health_conditions: [],
    mobility_level: 'full',
    dietary_restrictions: [],
    travel_start: '',
    travel_end: '',
    emergency_contact_name: '',
    emergency_contact_phone: '',
    emergency_contact_relation: ''
  });

  const updateForm = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field, item) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(item)
        ? prev[field].filter(i => i !== item)
        : [...prev[field], item]
    }));
  };

  const handleSubmit = async () => {
    setSaving(true);
    
    const registrationId = `KM27-${formData.origin_state.substring(0, 2).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
    
    const pilgrimData = {
      full_name: formData.full_name,
      age: parseInt(formData.age),
      gender: formData.gender,
      phone: formData.phone,
      origin_city: formData.origin_city,
      origin_state: formData.origin_state,
      preferred_language: formData.preferred_language,
      kumbh_registration_id: registrationId,
      registration_status: 'approved',
      health_profile: {
        conditions: formData.health_conditions,
        mobility_level: formData.mobility_level,
        dietary_restrictions: formData.dietary_restrictions
      },
      travel_dates: {
        departure: formData.travel_start,
        return: formData.travel_end
      },
      emergency_contacts: formData.emergency_contact_name ? [{
        name: formData.emergency_contact_name,
        phone: formData.emergency_contact_phone,
        relation: formData.emergency_contact_relation
      }] : []
    };

    await base44.entities.Pilgrim.create(pilgrimData);
    setSaving(false);
    navigate(createPageUrl('Home'));
  };

  const steps = [
    { id: 1, title: 'व्यक्तिगत जानकारी', icon: User },
    { id: 2, title: 'स्वास्थ्य', icon: Heart },
    { id: 3, title: 'यात्रा तिथियां', icon: Calendar },
    { id: 4, title: 'आपातकालीन संपर्क', icon: Phone },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-500 text-white px-4 py-6">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Droplets className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">कुंभ पंजीकरण</h1>
              <p className="text-sm text-orange-100">Digital Visa Registration</p>
            </div>
          </div>
          
          {/* Progress Steps */}
          <div className="flex items-center justify-between">
            {steps.map((s, idx) => (
              <React.Fragment key={s.id}>
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    step > s.id ? 'bg-green-500' : step === s.id ? 'bg-white text-orange-600' : 'bg-white/20'
                  }`}>
                    {step > s.id ? <Check className="w-5 h-5 text-white" /> : <s.icon className="w-5 h-5" />}
                  </div>
                  <span className="text-xs mt-1 text-white/80 hidden sm:block">{s.title}</span>
                </div>
                {idx < steps.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 rounded ${step > s.id ? 'bg-green-500' : 'bg-white/20'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-lg mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <StepPersonal formData={formData} updateForm={updateForm} />
          )}
          {step === 2 && (
            <StepHealth formData={formData} updateForm={updateForm} toggleArrayItem={toggleArrayItem} />
          )}
          {step === 3 && (
            <StepTravel formData={formData} updateForm={updateForm} />
          )}
          {step === 4 && (
            <StepEmergency formData={formData} updateForm={updateForm} />
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex gap-3 mt-6">
          {step > 1 && (
            <Button variant="outline" onClick={() => setStep(step - 1)} className="flex-1">
              <ChevronLeft className="w-4 h-4 mr-1" /> पीछे
            </Button>
          )}
          {step < 4 ? (
            <Button onClick={() => setStep(step + 1)} className="flex-1 bg-orange-600 hover:bg-orange-700">
              आगे <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={saving} className="flex-1 bg-green-600 hover:bg-green-700">
              {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Shield className="w-4 h-4 mr-2" />}
              पंजीकरण पूर्ण करें
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function StepPersonal({ formData, updateForm }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <User className="w-5 h-5 text-orange-600" />
            व्यक्तिगत जानकारी
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>पूरा नाम *</Label>
            <Input 
              value={formData.full_name}
              onChange={(e) => updateForm('full_name', e.target.value)}
              placeholder="जैसे: सीताबाई देवी"
              className="mt-1"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>आयु *</Label>
              <Input 
                type="number"
                value={formData.age}
                onChange={(e) => updateForm('age', e.target.value)}
                placeholder="70"
                className="mt-1"
              />
            </div>
            <div>
              <Label>लिंग</Label>
              <Select value={formData.gender} onValueChange={(v) => updateForm('gender', v)}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="female">महिला</SelectItem>
                  <SelectItem value="male">पुरुष</SelectItem>
                  <SelectItem value="other">अन्य</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label>फोन नंबर *</Label>
            <Input 
              value={formData.phone}
              onChange={(e) => updateForm('phone', e.target.value)}
              placeholder="+91 98765 43210"
              className="mt-1"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>शहर *</Label>
              <Input 
                value={formData.origin_city}
                onChange={(e) => updateForm('origin_city', e.target.value)}
                placeholder="पटना"
                className="mt-1"
              />
            </div>
            <div>
              <Label>राज्य *</Label>
              <Select value={formData.origin_state} onValueChange={(v) => updateForm('origin_state', v)}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATES.map(state => (
                    <SelectItem key={state} value={state}>{state}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label>भाषा</Label>
            <Select value={formData.preferred_language} onValueChange={(v) => updateForm('preferred_language', v)}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LANGUAGES.map(lang => (
                  <SelectItem key={lang.toLowerCase()} value={lang.toLowerCase()}>{lang}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function StepHealth({ formData, updateForm, toggleArrayItem }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500" />
            स्वास्थ्य जानकारी
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="mb-2 block">स्वास्थ्य स्थितियां</Label>
            <div className="flex flex-wrap gap-2">
              {HEALTH_CONDITIONS.map(condition => (
                <Badge
                  key={condition}
                  variant={formData.health_conditions.includes(condition) ? 'default' : 'outline'}
                  className={`cursor-pointer ${formData.health_conditions.includes(condition) ? 'bg-red-500' : ''}`}
                  onClick={() => toggleArrayItem('health_conditions', condition)}
                >
                  {condition}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <Label>चलने-फिरने की क्षमता</Label>
            <Select value={formData.mobility_level} onValueChange={(v) => updateForm('mobility_level', v)}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="full">पूर्ण - लंबी दूरी चल सकते हैं</SelectItem>
                <SelectItem value="limited">सीमित - धीमी गति, आराम की जरूरत</SelectItem>
                <SelectItem value="wheelchair">व्हीलचेयर सहायता</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="mb-2 block">आहार प्रतिबंध</Label>
            <div className="flex flex-wrap gap-2">
              {DIETARY.map(diet => (
                <Badge
                  key={diet}
                  variant={formData.dietary_restrictions.includes(diet) ? 'default' : 'outline'}
                  className={`cursor-pointer ${formData.dietary_restrictions.includes(diet) ? 'bg-green-600' : ''}`}
                  onClick={() => toggleArrayItem('dietary_restrictions', diet)}
                >
                  {diet}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function StepTravel({ formData, updateForm }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-500" />
            यात्रा तिथियां
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm">
            <p className="text-amber-800">
              💡 अनुमानित तिथियां दें। यह रेलवे को अतिरिक्त ट्रेनों की योजना बनाने में मदद करता है।
            </p>
          </div>

          <div>
            <Label>जाने की तारीख (अनुमानित)</Label>
            <Input 
              type="date"
              value={formData.travel_start}
              onChange={(e) => updateForm('travel_start', e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <Label>वापसी की तारीख (अनुमानित)</Label>
            <Input 
              type="date"
              value={formData.travel_end}
              onChange={(e) => updateForm('travel_end', e.target.value)}
              className="mt-1"
            />
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-800 font-medium">पूर्व-पंजीकरण के फायदे:</p>
            <ul className="text-sm text-blue-700 mt-2 space-y-1">
              <li>✓ तेज़ प्रवेश</li>
              <li>✓ सुरक्षित मार्ग सुझाव</li>
              <li>✓ स्नान स्लॉट की गारंटी</li>
              <li>✓ राज्य शिविर और आवास पहुंच</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function StepEmergency({ formData, updateForm }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Phone className="w-5 h-5 text-purple-500" />
            आपातकालीन संपर्क
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 text-sm">
            <p className="text-purple-800">
              🛡️ आपातकाल में यह व्यक्ति आपके बारे में सूचित किया जाएगा।
            </p>
          </div>

          <div>
            <Label>नाम</Label>
            <Input 
              value={formData.emergency_contact_name}
              onChange={(e) => updateForm('emergency_contact_name', e.target.value)}
              placeholder="जैसे: राम कुमार (पोता)"
              className="mt-1"
            />
          </div>

          <div>
            <Label>फोन नंबर</Label>
            <Input 
              value={formData.emergency_contact_phone}
              onChange={(e) => updateForm('emergency_contact_phone', e.target.value)}
              placeholder="+91 98765 43210"
              className="mt-1"
            />
          </div>

          <div>
            <Label>रिश्ता</Label>
            <Input 
              value={formData.emergency_contact_relation}
              onChange={(e) => updateForm('emergency_contact_relation', e.target.value)}
              placeholder="जैसे: पोता, बेटा, बहू"
              className="mt-1"
            />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}